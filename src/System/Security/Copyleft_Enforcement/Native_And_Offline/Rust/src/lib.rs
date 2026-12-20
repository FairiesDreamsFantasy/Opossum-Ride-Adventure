//! SPDX-License-Identifier: Apache-2.0
//!
//! `fdf_opossum_copyleft_core` — Memory-safe Rust Physical-Media & Digital-Copy Copyleft Engine
//! for Opossum Ride Adventure.

extern crate alloc;

use alloc::format;
use alloc::string::{String, ToString};
use alloc::vec::Vec;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum MediumKind {
    Unknown,
    OpticalDisc,
    Cartridge,
    VhsTape,
    AudioCassette,
    DigitalPackage,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum FilesystemFormat {
    Unknown,
    Iso9660,
    Udf,
    Cdfs,
    RockRidge,
    Joliet,
    Fat32,
    Ext4,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum DiscMediaForm {
    Unknown,
    PressedRom,
    CdR,
    CdRw,
    DvdR,
    DvdPlusR,
    DvdRw,
    DvdPlusRw,
    DvdRam,
    BdR,
    BdRe,
    MDisc,
    OemOpenSourcePressing,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum DistributionSource {
    Unknown,
    OfficialWeb,
    ItchIo,
    ArchiveOrg,
    GitRepo,
    LocalArchive,
    DrmFreeDiscBackup,
    OemHomebrewDisc,
    WritableOpticalDisc,
    AppImage,
    Flatpak,
    Snap,
    Dmg,
    Zip,
    CommercialStoreDrm,
}

pub struct PhysicalMediaContext<'a> {
    pub medium: MediumKind,
    pub filesystem: FilesystemFormat,
    pub disc_form: DiscMediaForm,
    pub source: DistributionSource,
    pub oem_disc_manufacturer: &'a str,
    pub protection_skipped: bool,
    pub authorized_homebrew: bool,
    pub autorun_target: &'a str,
    pub driver_or_filter_names: &'a [&'a str],
    pub sector_verification_flags: &'a [&'a str],
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ForensicVerdict {
    pub is_compliant: bool,
    pub platform_type: &'static str,
    pub fingerprint_id: String,
    pub watermark_tag: String,
    pub software_drm_blocked: bool,
    pub oem_homebrew_disc_exempt: bool,
    pub writable_optical_disc_exempt: bool,
}

pub fn fnv1a_32(canonical: &[u8]) -> u32 {
    let mut hash: u32 = 0x811c_9dc5;
    for &b in canonical {
        hash ^= b as u32;
        hash = hash.wrapping_mul(0x0100_0193);
    }
    hash
}

pub fn is_writable_disc_form(form: DiscMediaForm) -> bool {
    matches!(
        form,
        DiscMediaForm::CdR
            | DiscMediaForm::CdRw
            | DiscMediaForm::DvdR
            | DiscMediaForm::DvdPlusR
            | DiscMediaForm::DvdRw
            | DiscMediaForm::DvdPlusRw
            | DiscMediaForm::DvdRam
            | DiscMediaForm::BdR
            | DiscMediaForm::BdRe
            | DiscMediaForm::MDisc
    )
}

pub fn verify_spdx_header(header_text: &str) -> bool {
    header_text.lines().take(24).any(|line| {
        let low = line.to_ascii_lowercase();
        low.contains("spdx-license-identifier:")
            && (low.contains("gpl-3.0") || low.contains("apache-2.0"))
    })
}

pub fn evaluate_copyleft(ctx: &PhysicalMediaContext<'_>) -> ForensicVerdict {
    let writable_exempt = is_writable_disc_form(ctx.disc_form)
        || matches!(
            ctx.source,
            DistributionSource::WritableOpticalDisc | DistributionSource::DrmFreeDiscBackup
        );
    let oem_exempt = matches!(ctx.source, DistributionSource::OemHomebrewDisc)
        || matches!(ctx.disc_form, DiscMediaForm::OemOpenSourcePressing)
        || (ctx.protection_skipped && !ctx.oem_disc_manufacturer.trim().is_empty());

    if ctx.authorized_homebrew {
        return ForensicVerdict {
            is_compliant: true,
            platform_type: "HOMEBREW_DEVICE",
            fingerprint_id: "NONE".to_string(),
            watermark_tag: "DRM-FREE".to_string(),
            software_drm_blocked: false,
            oem_homebrew_disc_exempt: oem_exempt,
            writable_optical_disc_exempt: writable_exempt,
        };
    }

    let has_driver = |needle: &str| -> bool {
        let n = needle.to_ascii_lowercase();
        ctx.autorun_target.to_ascii_lowercase().contains(&n)
            || ctx
                .driver_or_filter_names
                .iter()
                .any(|d| d.to_ascii_lowercase().contains(&n))
    };

    let has_flag = |flag: &str| -> bool {
        ctx.sector_verification_flags
            .iter()
            .any(|f| f.eq_ignore_ascii_case(flag))
    };

    let mut vectors: Vec<&'static str> = Vec::new();
    let mut mechs: Vec<&'static str> = Vec::new();
    let mut add_vec = |v: &'static str| {
        if !vectors.contains(&v) {
            vectors.push(v);
        }
    };
    let mut add_mech = |m: &'static str| {
        if !mechs.contains(&m) {
            mechs.push(m);
        }
    };

    let xcp = has_driver("$sys$") || has_driver("aries.sys") || has_driver("xcp");
    let mediamax = has_driver("mediamax") || has_driver("sbcself");
    let rootkit = has_driver("rootkit") || has_driver("hidesys");
    if xcp || mediamax || rootkit {
        add_vec("SOFTWARE_ROOTKIT_DRM_SHIM");
        if xcp { add_mech("XCP"); }
        if mediamax { add_mech("MEDIAMAX"); }
        if rootkit { add_mech("ROOTKIT"); }
    }

    let is_optical = matches!(ctx.medium, MediumKind::OpticalDisc)
        || matches!(
            ctx.filesystem,
            FilesystemFormat::Iso9660
                | FilesystemFormat::Udf
                | FilesystemFormat::Cdfs
                | FilesystemFormat::RockRidge
                | FilesystemFormat::Joliet
        );
    let securom = has_driver("securom") || has_driver("ua80.sys");
    let safedisc = has_driver("safedisc") || has_driver("secdrv");
    let starforce = has_driver("starforce") || has_driver("sfdrv") || has_driver("sfsync");
    let atip = has_flag("ATIP_CHECK");
    let subch = has_flag("SUBCHANNEL_Q_LOCK");
    let dpm = has_flag("BAD_SECTOR_TRAP") || has_flag("DPM_TIMING_CHECK");
    let css = has_flag("CSS_SCRAMBLE");
    let aacs = has_flag("AACS_BUS_ENCRYPTION");

    if securom
        || safedisc
        || starforce
        || (is_optical && (atip || subch || dpm || css || aacs || xcp || mediamax || rootkit))
    {
        add_vec("OPTICAL_DISC_SOFTWARE_DRM");
        if securom { add_mech("SECUROM"); }
        if safedisc { add_mech("SAFEDISC"); }
        if starforce { add_mech("STARFORCE"); }
        if atip { add_mech("ATIP"); }
        if subch { add_mech("SUBCH"); }
        if dpm { add_mech("DPMTRAP"); }
        if css { add_mech("CSS"); }
        if aacs { add_mech("AACS"); }
    }

    if matches!(ctx.medium, MediumKind::Cartridge)
        && (has_flag("CART_LOTCHECK_SIG") || has_flag("NX_XCI_CERT"))
    {
        add_vec("SWITCH_CARTRIDGE_DRM_LOCK");
        if has_flag("CART_LOTCHECK_SIG") { add_mech("LOTCHECK"); }
        if has_flag("NX_XCI_CERT") { add_mech("NXROM"); }
    }

    let denuvo = has_driver("denuvo");
    let store = matches!(ctx.source, DistributionSource::CommercialStoreDrm);
    if denuvo || store {
        add_vec("DIGITAL_WRAPPER_DRM_LOCK");
        if denuvo { add_mech("DENUVO"); }
        if store { add_mech("DIGILOCK"); }
    }

    if vectors.is_empty() {
        return ForensicVerdict {
            is_compliant: true,
            platform_type: if matches!(ctx.medium, MediumKind::OpticalDisc | MediumKind::DigitalPackage)
                || writable_exempt
                || oem_exempt
            {
                "LEGITIMATE_DIGITAL_COPY"
            } else {
                "PC_OPEN_BROWSER"
            },
            fingerprint_id: "NONE".to_string(),
            watermark_tag: "DRM-FREE".to_string(),
            software_drm_blocked: false,
            oem_homebrew_disc_exempt: oem_exempt,
            writable_optical_disc_exempt: writable_exempt,
        };
    }

    let (media_class, class_code, platform_type) = if vectors.contains(&"SWITCH_CARTRIDGE_DRM_LOCK") {
        ("SWITCH_CARTRIDGE", "CART-NX", "NINTENDO_SWITCH_DRM_CARTRIDGE")
    } else if vectors.contains(&"OPTICAL_DISC_SOFTWARE_DRM") {
        ("OPTICAL_DISC", "DISC", "PHYSICAL_OPTICAL_DISC_DRM")
    } else if vectors.contains(&"DIGITAL_WRAPPER_DRM_LOCK") {
        ("DIGITAL_BINARY_WRAPPER", "DIGI", "DIGITAL_DOWNLOAD_DRM")
    } else {
        ("ACTIVE_DRM_MEDIA", "CDM", "DRM_ENABLING_MEDIA_FINGERPRINT")
    };

    let primary_subtype = mechs.first().copied().unwrap_or("DRM");
    vectors.sort_unstable();
    mechs.sort_unstable();
    let canonical = format!("{}::{}::{}", media_class, vectors.join("|"), mechs.join("+"));
    let digest = fnv1a_32(canonical.as_bytes());
    let fp_id = format!("DRM-{}-{}-{:08X}", class_code, primary_subtype, digest);

    ForensicVerdict {
        is_compliant: false,
        platform_type,
        watermark_tag: format!("WM:{}", fp_id),
        fingerprint_id: fp_id,
        software_drm_blocked: vectors.contains(&"SOFTWARE_ROOTKIT_DRM_SHIM")
            || vectors.contains(&"OPTICAL_DISC_SOFTWARE_DRM")
            || vectors.contains(&"DIGITAL_WRAPPER_DRM_LOCK"),
        oem_homebrew_disc_exempt: oem_exempt,
        writable_optical_disc_exempt: writable_exempt,
    }
}
