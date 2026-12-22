/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * OpossumCopyleftEngine.cpp — C++17 Physical-Media Forensics & Copyleft Engine
 * for Opossum Ride Adventure.
 */

#include "OpossumCopyleftEngine.hpp"
#include <algorithm>
#include <cctype>
#include <iomanip>
#include <set>
#include <sstream>

namespace fdf {
namespace opossum_copyleft {

namespace {
std::string toLowerAscii(const std::string &in) {
  std::string out = in;
  std::transform(out.begin(), out.end(), out.begin(),
                 [](unsigned char c) { return static_cast<char>(std::tolower(c)); });
  return out;
}

std::string toUpperAscii(const std::string &in) {
  std::string out = in;
  std::transform(out.begin(), out.end(), out.begin(),
                 [](unsigned char c) { return static_cast<char>(std::toupper(c)); });
  return out;
}

bool containsIcase(const std::string &haystack, const std::string &needle) {
  return toLowerAscii(haystack).find(toLowerAscii(needle)) != std::string::npos;
}
}  // namespace

uint32_t OpossumCopyleftEngine::fnv1a32(const std::string &canonical) {
  uint32_t hash = 0x811c9dc5u;
  for (unsigned char c : canonical) {
    hash ^= static_cast<uint32_t>(c);
    hash *= 0x01000193u;
  }
  return hash;
}

bool OpossumCopyleftEngine::isWritableDiscForm(DiscMediaForm form) {
  switch (form) {
    case DiscMediaForm::CDR:
    case DiscMediaForm::CDRW:
    case DiscMediaForm::DVDR:
    case DiscMediaForm::DVDPlusR:
    case DiscMediaForm::DVDRW:
    case DiscMediaForm::DVDPlusRW:
    case DiscMediaForm::DVDRAM:
    case DiscMediaForm::BDR:
    case DiscMediaForm::BDRE:
    case DiscMediaForm::MDisc:
      return true;
    default:
      return false;
  }
}

ForensicVerdict OpossumCopyleftEngine::evaluate(const PhysicalMediaContext &ctx) {
  ForensicVerdict v;
  v.writableOpticalDiscExempt =
      isWritableDiscForm(ctx.discForm) ||
      ctx.source == DistributionSource::WritableOpticalDisc ||
      ctx.source == DistributionSource::DrmFreeDiscBackup;
  v.oemHomebrewDiscExempt =
      ctx.source == DistributionSource::OemHomebrewDisc ||
      ctx.discForm == DiscMediaForm::OemOpenSourcePressing ||
      (ctx.protectionSkipped && !ctx.oemDiscManufacturer.empty());

  // Never bypass active DRM vector scans on `authorizedHomebrew` alone.

  auto hasDriver = [&](const std::string &needle) {
    if (containsIcase(ctx.autorunTarget, needle)) return true;
    for (const auto &d : ctx.driverOrFilterNames) {
      if (containsIcase(d, needle)) return true;
    }
    return false;
  };

  auto hasSector = [&](const std::string &exactFlag) {
    std::string target = toUpperAscii(exactFlag);
    for (const auto &f : ctx.sectorVerificationFlags) {
      if (toUpperAscii(f) == target) return true;
    }
    return false;
  };

  std::set<std::string> vecSet;
  std::set<std::string> mechSet;
  std::vector<std::string> mechOrder;
  auto addMech = [&](const std::string &code) {
    if (mechSet.insert(code).second) mechOrder.push_back(code);
  };

  bool xcp = hasDriver("$sys$") || hasDriver("aries.sys") || hasDriver("xcp");
  bool mediamax = hasDriver("mediamax") || hasDriver("sbcself");
  bool rootkit = hasDriver("rootkit") || hasDriver("hidesys");
  if (xcp || mediamax || rootkit) {
    vecSet.insert("SOFTWARE_ROOTKIT_DRM_SHIM");
    if (xcp) addMech("XCP");
    if (mediamax) addMech("MEDIAMAX");
    if (rootkit) addMech("ROOTKIT");
  }

  bool isOptical =
      ctx.medium == MediumKind::OpticalDisc ||
      ctx.filesystem == FilesystemFormat::ISO9660 ||
      ctx.filesystem == FilesystemFormat::UDF ||
      ctx.filesystem == FilesystemFormat::CDFS ||
      ctx.filesystem == FilesystemFormat::RockRidge ||
      ctx.filesystem == FilesystemFormat::Joliet;
  bool securom = hasDriver("securom") || hasDriver("ua80.sys");
  bool safedisc = hasDriver("safedisc") || hasDriver("secdrv");
  bool starforce = hasDriver("starforce") || hasDriver("sfdrv") || hasDriver("sfsync");
  bool tages = hasDriver("tages") || hasDriver("atksgt");
  bool atipCheck = hasSector("ATIP_CHECK");
  bool subchLock = hasSector("SUBCHANNEL_Q_LOCK");
  bool dpmTrap = hasSector("BAD_SECTOR_TRAP") || hasSector("DPM_TIMING_CHECK");
  bool cssLock = hasSector("CSS_SCRAMBLE");
  bool aacsLock = hasSector("AACS_BUS_ENCRYPTION");
  bool anyTrap = atipCheck || subchLock || dpmTrap || cssLock || aacsLock;

  if (securom || safedisc || starforce || tages ||
      (isOptical && (anyTrap || xcp || mediamax || rootkit))) {
    vecSet.insert("OPTICAL_DISC_SOFTWARE_DRM");
    if (securom) addMech("SECUROM");
    if (safedisc) addMech("SAFEDISC");
    if (starforce) addMech("STARFORCE");
    if (tages) addMech("TAGES");
    if (atipCheck) addMech("ATIP");
    if (subchLock) addMech("SUBCH");
    if (dpmTrap) addMech("DPMTRAP");
    if (cssLock) addMech("CSS");
    if (aacsLock) addMech("AACS");
  }

  if (ctx.medium == MediumKind::Cartridge &&
      (hasSector("CART_LOTCHECK_SIG") || hasSector("NX_XCI_CERT"))) {
    vecSet.insert("SWITCH_CARTRIDGE_DRM_LOCK");
    if (hasSector("CART_LOTCHECK_SIG")) addMech("LOTCHECK");
    if (hasSector("NX_XCI_CERT")) addMech("NXROM");
  }

  bool denuvo = hasDriver("denuvo");
  bool storeDrm = ctx.source == DistributionSource::CommercialStoreDrm;
  if (denuvo || storeDrm) {
    vecSet.insert("DIGITAL_WRAPPER_DRM_LOCK");
    if (denuvo) addMech("DENUVO");
    if (storeDrm) addMech("DIGILOCK");
  }

  if (vecSet.empty()) {
    v.isCompliant = true;
    if (ctx.authorizedHomebrew) {
      v.platformType = "HOMEBREW_DEVICE";
      v.fingerprintId = "NONE";
      v.watermarkTag = "DRM-FREE";
      v.consumerReport = "Authorized Homebrew / Modded Console Permitted.";
      return v;
    }
    bool localOrDisc =
        ctx.medium == MediumKind::OpticalDisc ||
        ctx.medium == MediumKind::DigitalPackage ||
        v.writableOpticalDiscExempt ||
        v.oemHomebrewDiscExempt;
    v.platformType = localOrDisc ? "LEGITIMATE_DIGITAL_COPY" : "PC_OPEN_BROWSER";
    v.fingerprintId = "NONE";
    v.watermarkTag = "DRM-FREE";
    if (v.oemHomebrewDiscExempt) {
      v.consumerReport = "Permitted Legitimate OEM Open-Source / Homebrew Disc (Protection Skipped).";
    } else if (v.writableOpticalDiscExempt) {
      v.consumerReport = "Permitted User-Writable Optical Disc (CD-R/DVD-R/BD-R/M-DISC).";
    } else {
      v.consumerReport = "Clean DRM-Free Distribution Permitted.";
    }
    return v;
  }

  v.isCompliant = false;
  v.softwareDrmBlocked =
      vecSet.count("SOFTWARE_ROOTKIT_DRM_SHIM") > 0 ||
      vecSet.count("OPTICAL_DISC_SOFTWARE_DRM") > 0 ||
      vecSet.count("DIGITAL_WRAPPER_DRM_LOCK") > 0;

  std::string mediaClass = "ACTIVE_DRM_MEDIA";
  std::string classCode = "CDM";
  if (vecSet.count("SWITCH_CARTRIDGE_DRM_LOCK")) {
    mediaClass = "SWITCH_CARTRIDGE";
    classCode = "CART-NX";
    v.platformType = "NINTENDO_SWITCH_DRM_CARTRIDGE";
  } else if (vecSet.count("OPTICAL_DISC_SOFTWARE_DRM")) {
    mediaClass = "OPTICAL_DISC";
    classCode = "DISC";
    v.platformType = "PHYSICAL_OPTICAL_DISC_DRM";
  } else if (vecSet.count("DIGITAL_WRAPPER_DRM_LOCK")) {
    mediaClass = "DIGITAL_BINARY_WRAPPER";
    classCode = "DIGI";
    v.platformType = "DIGITAL_DOWNLOAD_DRM";
  } else {
    v.platformType = "DRM_ENABLING_MEDIA_FINGERPRINT";
  }

  std::string joinedVecs;
  for (const auto &s : vecSet) {
    if (!joinedVecs.empty()) joinedVecs += "|";
    joinedVecs += s;
    v.activeVectors.push_back(s);
  }
  std::string joinedMechs;
  for (const auto &m : mechSet) {
    if (!joinedMechs.empty()) joinedMechs += "+";
    joinedMechs += m;
    v.mechanismCodes.push_back(m);
  }

  const std::string canonical = mediaClass + "::" + joinedVecs + "::" + joinedMechs;
  const uint32_t digest = fnv1a32(canonical);
  const std::string subtype = mechOrder.empty() ? "DRM" : mechOrder.front();
  std::ostringstream fp;
  fp << "DRM-" << classCode << "-" << subtype << "-"
     << std::uppercase << std::hex << std::setw(8) << std::setfill('0') << digest;

  v.fingerprintId = fp.str();
  v.watermarkTag = "WM:" + v.fingerprintId;
  v.consumerReport =
      std::string(ctx.authorizedHomebrew ? "[HOMEBREW-SPOOF-REJECTED] " : "") +
      "Trace ID: " + v.fingerprintId + " | Blocked DRM: " + joinedMechs;
  return v;
}

}  // namespace opossum_copyleft
}  // namespace fdf
