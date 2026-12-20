/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * opossum_copyleft_core.c — Standalone C99 GNU GPL v3 Copyleft & Physical-Media Forensics Engine
 * for Opossum Ride Adventure.
 */

#include "opossum_copyleft_core.h"
#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

uint32_t fdf_fnv1a_32(const char *data, size_t len) {
  uint32_t hash = 0x811c9dc5u;
  size_t i;
  if (!data) return hash;
  for (i = 0; i < len; ++i) {
    hash ^= (uint8_t)data[i];
    hash *= 0x01000193u;
  }
  return hash;
}

int fdf_contains_icase(const char *haystack, const char *needle) {
  size_t nlen, i;
  if (!haystack || !needle || !*needle) return 0;
  nlen = strlen(needle);
  for (; *haystack; ++haystack) {
    for (i = 0; i < nlen; ++i) {
      if (!haystack[i]) return 0;
      if (tolower((unsigned char)haystack[i]) != tolower((unsigned char)needle[i])) {
        break;
      }
    }
    if (i == nlen) return 1;
  }
  return 0;
}

static int fdf_equals_icase(const char *a, const char *b) {
  if (!a || !b) return 0;
  while (*a && *b) {
    if (tolower((unsigned char)*a) != tolower((unsigned char)*b)) return 0;
    ++a;
    ++b;
  }
  return *a == '\0' && *b == '\0';
}

int fdf_is_writable_disc_form(FdfDiscMediaForm form) {
  switch (form) {
    case FDF_DISC_CD_R:
    case FDF_DISC_CD_RW:
    case FDF_DISC_DVD_R:
    case FDF_DISC_DVD_PLUS_R:
    case FDF_DISC_DVD_RW:
    case FDF_DISC_DVD_PLUS_RW:
    case FDF_DISC_DVD_RAM:
    case FDF_DISC_BD_R:
    case FDF_DISC_BD_RE:
    case FDF_DISC_M_DISC:
      return 1;
    default:
      return 0;
  }
}

int fdf_verify_spdx_header(const char *header_text) {
  const char *p = header_text;
  int line = 0;
  if (!header_text) return 0;
  while (*p && line < 24) {
    const char *eol = strchr(p, '\n');
    size_t len = eol ? (size_t)(eol - p) : strlen(p);
    char buf[256];
    size_t copy_len = len < sizeof(buf) - 1 ? len : sizeof(buf) - 1;
    memcpy(buf, p, copy_len);
    buf[copy_len] = '\0';
    if (fdf_contains_icase(buf, "SPDX-License-Identifier:") &&
        fdf_contains_icase(buf, "GPL-3.0")) {
      return 1;
    }
    if (!eol) break;
    p = eol + 1;
    ++line;
  }
  return 0;
}

static void append_unique(const char **arr, size_t *count, size_t cap, const char *val) {
  size_t i;
  for (i = 0; i < *count; ++i) {
    if (strcmp(arr[i], val) == 0) return;
  }
  if (*count < cap) {
    arr[*count] = val;
    (*count)++;
  }
}

static int cmp_str_ptr(const void *a, const void *b) {
  const char *sa = *(const char *const *)a;
  const char *sb = *(const char *const *)b;
  return strcmp(sa, sb);
}

static int has_driver_or_autorun(const FdfPhysicalMediaInput *in, const char *needle) {
  size_t i;
  if (in->autorun_target && fdf_contains_icase(in->autorun_target, needle)) return 1;
  if (in->driver_names) {
    for (i = 0; i < in->driver_count; ++i) {
      if (in->driver_names[i] && fdf_contains_icase(in->driver_names[i], needle)) return 1;
    }
  }
  return 0;
}

static int has_sector_flag(const FdfPhysicalMediaInput *in, const char *flag) {
  size_t i;
  if (!in->sector_flags) return 0;
  for (i = 0; i < in->sector_flag_count; ++i) {
    if (in->sector_flags[i] && fdf_equals_icase(in->sector_flags[i], flag)) return 1;
  }
  return 0;
}

FdfCopyleftVerdict fdf_evaluate_copyleft(const FdfPhysicalMediaInput *input) {
  FdfCopyleftVerdict out;
  const char *vector_names[16];
  const char *mech_codes[24];
  size_t vector_count = 0;
  size_t mech_count = 0;
  const char *primary_subtype = NULL;
  char canonical[512];
  size_t pos = 0;
  size_t i;
  uint32_t digest;

  memset(&out, 0, sizeof(out));
  if (!input) {
    out.is_compliant = 1;
    out.platform = FDF_PLATFORM_PC_OPEN_BROWSER;
    snprintf(out.fingerprint_id, sizeof(out.fingerprint_id), "NONE");
    snprintf(out.watermark_tag, sizeof(out.watermark_tag), "DRM-FREE");
    return out;
  }

  out.is_writable_disc_exempt =
      fdf_is_writable_disc_form(input->disc_media_form) ||
      input->distribution_source == FDF_DIST_WRITABLE_OPTICAL_DISC ||
      input->distribution_source == FDF_DIST_DRM_FREE_DISC_BACKUP;

  out.is_oem_homebrew_disc_exempt =
      input->distribution_source == FDF_DIST_OEM_HOMEBREW_DISC ||
      input->disc_media_form == FDF_DISC_OEM_OPEN_SOURCE ||
      (input->protection_skipped && input->oem_disc_manufacturer && input->oem_disc_manufacturer[0] != '\0');

  /* Do NOT short-circuit on `is_authorized_homebrew` before active DRM checks:
   * hostile DRM wrappers must never be able to stall enforcement by spoofing homebrew. */

  /* Rootkit / Stealth Software DRM Drivers */
  {
    int xcp = has_driver_or_autorun(input, "$sys$") || has_driver_or_autorun(input, "aries.sys") || has_driver_or_autorun(input, "xcp");
    int mediamax = has_driver_or_autorun(input, "mediamax") || has_driver_or_autorun(input, "sbcself");
    int rootkit = has_driver_or_autorun(input, "rootkit") || has_driver_or_autorun(input, "hidesys");
    if (xcp || mediamax || rootkit) {
      out.active_vector_mask |= FDF_VEC_SOFTWARE_ROOTKIT_SHIM;
      append_unique(vector_names, &vector_count, 16, "SOFTWARE_ROOTKIT_DRM_SHIM");
      if (xcp) { append_unique(mech_codes, &mech_count, 24, "XCP"); if (!primary_subtype) primary_subtype = "XCP"; }
      if (mediamax) { append_unique(mech_codes, &mech_count, 24, "MEDIAMAX"); if (!primary_subtype) primary_subtype = "MEDIAMAX"; }
      if (rootkit) { append_unique(mech_codes, &mech_count, 24, "ROOTKIT"); if (!primary_subtype) primary_subtype = "ROOTKIT"; }
    }
  }

  /* Optical Disc DRM & Topology Traps */
  {
    int is_optical_fs =
        input->medium_type == FDF_MEDIUM_OPTICAL_DISC ||
        input->filesystem == FDF_FS_ISO9660 ||
        input->filesystem == FDF_FS_UDF ||
        input->filesystem == FDF_FS_CDFS ||
        input->filesystem == FDF_FS_ROCKRIDGE ||
        input->filesystem == FDF_FS_JOLIET;
    int securom = has_driver_or_autorun(input, "securom") || has_driver_or_autorun(input, "ua80.sys");
    int safedisc = has_driver_or_autorun(input, "safedisc") || has_driver_or_autorun(input, "secdrv");
    int starforce = has_driver_or_autorun(input, "starforce") || has_driver_or_autorun(input, "sfdrv") || has_driver_or_autorun(input, "sfsync");
    int tages = has_driver_or_autorun(input, "tages") || has_driver_or_autorun(input, "atksgt");
    int atip_reject = has_sector_flag(input, "ATIP_CHECK");
    int subch_lock = has_sector_flag(input, "SUBCHANNEL_Q_LOCK");
    int dpm_trap = has_sector_flag(input, "BAD_SECTOR_TRAP") || has_sector_flag(input, "DPM_TIMING_CHECK");
    int css_lock = has_sector_flag(input, "CSS_SCRAMBLE");
    int aacs_lock = has_sector_flag(input, "AACS_BUS_ENCRYPTION");
    int sector_traps = atip_reject || subch_lock || dpm_trap || css_lock || aacs_lock;

    if (securom || safedisc || starforce || tages ||
        (is_optical_fs && (sector_traps || (out.active_vector_mask & FDF_VEC_SOFTWARE_ROOTKIT_SHIM)))) {
      out.active_vector_mask |= FDF_VEC_OPTICAL_DISC_DRM;
      append_unique(vector_names, &vector_count, 16, "OPTICAL_DISC_SOFTWARE_DRM");
      if (securom) { append_unique(mech_codes, &mech_count, 24, "SECUROM"); if (!primary_subtype) primary_subtype = "SECUROM"; }
      if (safedisc) { append_unique(mech_codes, &mech_count, 24, "SAFEDISC"); if (!primary_subtype) primary_subtype = "SAFEDISC"; }
      if (starforce) { append_unique(mech_codes, &mech_count, 24, "STARFORCE"); if (!primary_subtype) primary_subtype = "STARFORCE"; }
      if (tages) { append_unique(mech_codes, &mech_count, 24, "TAGES"); if (!primary_subtype) primary_subtype = "TAGES"; }
      if (atip_reject) { append_unique(mech_codes, &mech_count, 24, "ATIP"); if (!primary_subtype) primary_subtype = "ATIP"; }
      if (subch_lock) { append_unique(mech_codes, &mech_count, 24, "SUBCH"); if (!primary_subtype) primary_subtype = "SUBCH"; }
      if (dpm_trap) { append_unique(mech_codes, &mech_count, 24, "DPMTRAP"); if (!primary_subtype) primary_subtype = "DPMTRAP"; }
      if (css_lock) { append_unique(mech_codes, &mech_count, 24, "CSS"); if (!primary_subtype) primary_subtype = "CSS"; }
      if (aacs_lock) { append_unique(mech_codes, &mech_count, 24, "AACS"); if (!primary_subtype) primary_subtype = "AACS"; }
    }
  }

  /* Switch Physical DRM Cartridge */
  if (input->medium_type == FDF_MEDIUM_CARTRIDGE &&
      (has_sector_flag(input, "CART_LOTCHECK_SIG") || has_sector_flag(input, "NX_XCI_CERT"))) {
    out.active_vector_mask |= FDF_VEC_SWITCH_CARTRIDGE_DRM;
    append_unique(vector_names, &vector_count, 16, "SWITCH_CARTRIDGE_DRM_LOCK");
    if (has_sector_flag(input, "CART_LOTCHECK_SIG")) {
      append_unique(mech_codes, &mech_count, 24, "LOTCHECK");
      if (!primary_subtype) primary_subtype = "LOTCHECK";
    }
    if (has_sector_flag(input, "NX_XCI_CERT")) {
      append_unique(mech_codes, &mech_count, 24, "NXROM");
      if (!primary_subtype) primary_subtype = "NXROM";
    }
  }

  /* VHS Analog Signal DRM */
  if (input->medium_type == FDF_MEDIUM_VHS_TAPE &&
      (has_sector_flag(input, "MACROVISION_AGC") || has_sector_flag(input, "CGMS_A"))) {
    out.active_vector_mask |= FDF_VEC_VHS_ANALOG_DRM;
    append_unique(vector_names, &vector_count, 16, "VHS_ANALOG_SIGNAL_DRM");
    if (has_sector_flag(input, "MACROVISION_AGC")) {
      append_unique(mech_codes, &mech_count, 24, "MACROVISION");
      if (!primary_subtype) primary_subtype = "MACROVISION";
    } else {
      append_unique(mech_codes, &mech_count, 24, "CGMSA");
      if (!primary_subtype) primary_subtype = "CGMSA";
    }
  }

  /* Audio Cassette FSK Tone DRM */
  if (input->medium_type == FDF_MEDIUM_AUDIO_CASSETTE && has_sector_flag(input, "FSK_SCRAMBLE")) {
    out.active_vector_mask |= FDF_VEC_CASSETTE_TONE_DRM;
    append_unique(vector_names, &vector_count, 16, "CASSETTE_TONE_SCRAMBLER_DRM");
    append_unique(mech_codes, &mech_count, 24, "FSK");
    if (!primary_subtype) primary_subtype = "FSK";
  }

  /* Digital Commercial DRM Wrappers */
  {
    int denuvo = has_driver_or_autorun(input, "denuvo");
    int irdeto = has_driver_or_autorun(input, "irdeto");
    int store_drm = (input->distribution_source == FDF_DIST_COMMERCIAL_STORE_DRM);
    if (denuvo || irdeto || store_drm) {
      out.active_vector_mask |= FDF_VEC_DIGITAL_WRAPPER_DRM;
      append_unique(vector_names, &vector_count, 16, "DIGITAL_WRAPPER_DRM_LOCK");
      if (denuvo) { append_unique(mech_codes, &mech_count, 24, "DENUVO"); if (!primary_subtype) primary_subtype = "DENUVO"; }
      if (irdeto) { append_unique(mech_codes, &mech_count, 24, "IRDETO"); if (!primary_subtype) primary_subtype = "IRDETO"; }
      if (store_drm) { append_unique(mech_codes, &mech_count, 24, "DIGILOCK"); if (!primary_subtype) primary_subtype = "DIGILOCK"; }
    }
  }

  if (vector_count == 0) {
    out.is_compliant = 1;
    if (input->is_authorized_homebrew) {
      out.platform = FDF_PLATFORM_HOMEBREW_DEVICE;
      snprintf(out.media_class_code, sizeof(out.media_class_code), "NONE");
      snprintf(out.subtype_code, sizeof(out.subtype_code), "CLEAN");
      snprintf(out.fingerprint_id, sizeof(out.fingerprint_id), "NONE");
      snprintf(out.watermark_tag, sizeof(out.watermark_tag), "DRM-FREE");
      snprintf(out.summary, sizeof(out.summary), "Authorized Homebrew / Modded Console Permitted");
      return out;
    }
    out.platform = (input->medium_type == FDF_MEDIUM_OPTICAL_DISC ||
                    input->medium_type == FDF_MEDIUM_DIGITAL_PACKAGE ||
                    out.is_writable_disc_exempt ||
                    out.is_oem_homebrew_disc_exempt)
                       ? FDF_PLATFORM_LEGITIMATE_DIGITAL_COPY
                       : FDF_PLATFORM_PC_OPEN_BROWSER;
    snprintf(out.media_class_code, sizeof(out.media_class_code), "NONE");
    snprintf(out.subtype_code, sizeof(out.subtype_code), "CLEAN");
    snprintf(out.fingerprint_id, sizeof(out.fingerprint_id), "NONE");
    snprintf(out.watermark_tag, sizeof(out.watermark_tag), "DRM-FREE");
    if (out.is_oem_homebrew_disc_exempt) {
      snprintf(out.summary, sizeof(out.summary), "Permitted OEM Homebrew Open-Source Disc (Protection Skipped)");
    } else if (out.is_writable_disc_exempt) {
      snprintf(out.summary, sizeof(out.summary), "Permitted User-Writable Optical Disc (DRM-Free)");
    } else {
      snprintf(out.summary, sizeof(out.summary), "Clean DRM-Free Distribution Permitted");
    }
    return out;
  }

  out.is_compliant = 0;
  out.software_drm_blocked =
      (out.active_vector_mask &
       (FDF_VEC_SOFTWARE_ROOTKIT_SHIM | FDF_VEC_OPTICAL_DISC_DRM |
        FDF_VEC_DIGITAL_WRAPPER_DRM | FDF_VEC_EME_FORCED_KEY)) != 0;

  if (out.active_vector_mask & FDF_VEC_SWITCH_CARTRIDGE_DRM) {
    out.platform = FDF_PLATFORM_NINTENDO_SWITCH_DRM_CARTRIDGE;
    snprintf(out.media_class_code, sizeof(out.media_class_code), "CART-NX");
    pos = (size_t)snprintf(canonical, sizeof(canonical), "SWITCH_CARTRIDGE::");
  } else if (out.active_vector_mask & FDF_VEC_OPTICAL_DISC_DRM) {
    out.platform = FDF_PLATFORM_PHYSICAL_OPTICAL_DISC_DRM;
    snprintf(out.media_class_code, sizeof(out.media_class_code), "DISC");
    pos = (size_t)snprintf(canonical, sizeof(canonical), "OPTICAL_DISC::");
  } else if (out.active_vector_mask & FDF_VEC_VHS_ANALOG_DRM) {
    out.platform = FDF_PLATFORM_VHS_TAPE_DRM;
    snprintf(out.media_class_code, sizeof(out.media_class_code), "VHS");
    pos = (size_t)snprintf(canonical, sizeof(canonical), "VHS_TAPE::");
  } else if (out.active_vector_mask & FDF_VEC_CASSETTE_TONE_DRM) {
    out.platform = FDF_PLATFORM_AUDIO_CASSETTE_DRM;
    snprintf(out.media_class_code, sizeof(out.media_class_code), "TAPE");
    pos = (size_t)snprintf(canonical, sizeof(canonical), "AUDIO_CASSETTE::");
  } else if (out.active_vector_mask & FDF_VEC_DIGITAL_WRAPPER_DRM) {
    out.platform = FDF_PLATFORM_DIGITAL_DOWNLOAD_DRM;
    snprintf(out.media_class_code, sizeof(out.media_class_code), "DIGI");
    pos = (size_t)snprintf(canonical, sizeof(canonical), "DIGITAL_BINARY_WRAPPER::");
  } else {
    out.platform = FDF_PLATFORM_DRM_ENABLING_MEDIA_FINGERPRINT;
    snprintf(out.media_class_code, sizeof(out.media_class_code), "CDM");
    pos = (size_t)snprintf(canonical, sizeof(canonical), "ACTIVE_DRM_MEDIA::");
  }

  qsort(vector_names, vector_count, sizeof(vector_names[0]), cmp_str_ptr);
  qsort(mech_codes, mech_count, sizeof(mech_codes[0]), cmp_str_ptr);

  for (i = 0; i < vector_count && pos < sizeof(canonical) - 2; ++i) {
    pos += (size_t)snprintf(canonical + pos, sizeof(canonical) - pos, "%s%s",
                            i == 0 ? "" : "|", vector_names[i]);
  }
  pos += (size_t)snprintf(canonical + pos, sizeof(canonical) - pos, "::");
  for (i = 0; i < mech_count && pos < sizeof(canonical) - 2; ++i) {
    pos += (size_t)snprintf(canonical + pos, sizeof(canonical) - pos, "%s%s",
                            i == 0 ? "" : "+", mech_codes[i]);
  }

  digest = fdf_fnv1a_32(canonical, pos);
  snprintf(out.subtype_code, sizeof(out.subtype_code), "%s", primary_subtype ? primary_subtype : "DRM");
  snprintf(out.fingerprint_id, sizeof(out.fingerprint_id), "DRM-%s-%s-%08X",
           out.media_class_code, out.subtype_code, digest);
  snprintf(out.watermark_tag, sizeof(out.watermark_tag), "WM:%s", out.fingerprint_id);
  snprintf(out.summary, sizeof(out.summary), "%sBlocked Unauthorized DRM [%s] (%s)",
           input->is_authorized_homebrew ? "[HOMEBREW-SPOOF-REJECTED] " : "",
           out.fingerprint_id, out.subtype_code);
  return out;
}
