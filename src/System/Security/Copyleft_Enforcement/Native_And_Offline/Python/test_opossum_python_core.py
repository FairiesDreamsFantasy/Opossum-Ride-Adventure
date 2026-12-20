#!/usr/bin/env python3
# SPDX-License-Identifier: GPL-3.0-or-later
"""Automated Python 3 Verification Suite for Opossum Ride Adventure Offline Copyleft Enforcement."""

import os
import tempfile
from opossum_copyleft_enforcement import (
    PhysicalMediaDescriptor,
    evaluate_copyleft,
    scan_directory_for_drm_artifacts,
    verify_spdx_header,
)


def main() -> None:
    v_oem = evaluate_copyleft(
        PhysicalMediaDescriptor(
            medium_type="OPTICAL_DISC",
            filesystem_type="ISO9660",
            disc_media_form="OEM_OPEN_SOURCE_PRESSING",
            distribution_source="OEM_HOMEBREW_DISC",
            oem_disc_manufacturer="OpenDisc Libre Pressing Ltd.",
            protection_skipped=True,
        )
    )
    assert v_oem.is_compliant and v_oem.oem_homebrew_disc_exempt and v_oem.fingerprint_id == "NONE"

    for form in ("CD_R", "CD_RW", "DVD_R", "DVD_PLUS_R", "BD_R", "M_DISC"):
        v_wr = evaluate_copyleft(
            PhysicalMediaDescriptor(
                medium_type="OPTICAL_DISC",
                filesystem_type="UDF",
                disc_media_form=form,
                distribution_source="WRITABLE_OPTICAL_DISC",
                sector_verification_flags=("ATIP_WRITABLE_MEDIA_INFO",),
            )
        )
        assert v_wr.is_compliant and v_wr.writable_optical_disc_exempt and v_wr.fingerprint_id == "NONE"

    v_xcp = evaluate_copyleft(
        PhysicalMediaDescriptor(
            medium_type="OPTICAL_DISC",
            filesystem_type="ISO9660",
            autorun_target="autorun.exe",
            driver_or_filter_names=("$sys$aries.sys",),
        )
    )
    assert not v_xcp.is_compliant
    assert v_xcp.platform_type == "PHYSICAL_OPTICAL_DISC_DRM"
    assert v_xcp.fingerprint_id.startswith("DRM-DISC-XCP-")
    assert v_xcp.watermark_tag == f"WM:{v_xcp.fingerprint_id}"

    v_nx = evaluate_copyleft(
        PhysicalMediaDescriptor(
            medium_type="CARTRIDGE",
            sector_verification_flags=("CART_LOTCHECK_SIG",),
        )
    )
    assert not v_nx.is_compliant and v_nx.fingerprint_id.startswith("DRM-CART-NX-LOTCHECK-")

    with tempfile.TemporaryDirectory() as tmpdir:
        clean_res = scan_directory_for_drm_artifacts(tmpdir, oem_open_source=True)
        assert clean_res.is_compliant and clean_res.fingerprint_id == "NONE"
        with open(os.path.join(tmpdir, "secdrv.sys"), "wb") as f:
            f.write(b"MZ_FAKE_DRM_DRIVER")
        dirty_res = scan_directory_for_drm_artifacts(tmpdir)
        assert not dirty_res.is_compliant and dirty_res.fingerprint_id.startswith("DRM-DISC-SAFEDISC-")

    v_spoof = evaluate_copyleft(
        PhysicalMediaDescriptor(
            medium_type="CARTRIDGE",
            authorized_homebrew=True,
            sector_verification_flags=("CART_LOTCHECK_SIG",),
        )
    )
    assert not v_spoof.is_compliant and "HOMEBREW-SPOOF-REJECTED" in v_spoof.consumer_report

    v_hb = evaluate_copyleft(PhysicalMediaDescriptor(authorized_homebrew=True))
    assert v_hb.is_compliant and v_hb.platform_type == "HOMEBREW_DEVICE"

    assert verify_spdx_header("# SPDX-License-Identifier: GPL-3.0-or-later\n")
    assert not verify_spdx_header("# SPDX-License-Identifier: Apache-2.0\n")
    print(f"Opossum Python XCP Trace: {v_xcp.fingerprint_id}")
    print(f"Opossum Python Switch Trace: {v_nx.fingerprint_id}")
    print("ALL OPOSSUM PYTHON 3 COPYLEFT TESTS PASSED")


if __name__ == "__main__":
    main()
