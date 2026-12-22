/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * test_opossum_cpp_engine.cpp — Automated C++17 Verification Harness
 */

#include "OpossumCopyleftEngine.hpp"
#include <iostream>
#include <stdexcept>

using namespace fdf::opossum_copyleft;

static void check(bool cond, const char *msg) {
  if (!cond) throw std::runtime_error(msg);
}

int main() {
  PhysicalMediaContext oemDisc;
  oemDisc.medium = MediumKind::OpticalDisc;
  oemDisc.filesystem = FilesystemFormat::ISO9660;
  oemDisc.discForm = DiscMediaForm::OemOpenSourcePressing;
  oemDisc.source = DistributionSource::OemHomebrewDisc;
  oemDisc.oemDiscManufacturer = "Debian/Linux Mint Community Pressing House";
  oemDisc.protectionSkipped = true;
  auto vOem = OpossumCopyleftEngine::evaluate(oemDisc);
  check(vOem.isCompliant, "OEM homebrew disc must be permitted");
  check(vOem.oemHomebrewDiscExempt, "OEM exempt flag must be true");
  check(vOem.fingerprintId == "NONE", "OEM disc FP must be NONE");

  PhysicalMediaContext writable;
  writable.medium = MediumKind::OpticalDisc;
  writable.filesystem = FilesystemFormat::UDF;
  writable.discForm = DiscMediaForm::BDR;
  writable.source = DistributionSource::WritableOpticalDisc;
  writable.sectorVerificationFlags = {"ATIP_WRITABLE_MEDIA_INFO"};
  auto vWrite = OpossumCopyleftEngine::evaluate(writable);
  check(vWrite.isCompliant, "User writable BD-R must be permitted");
  check(vWrite.writableOpticalDiscExempt, "Writable flag must be true");
  check(vWrite.fingerprintId == "NONE", "Writable disc FP must be NONE");

  PhysicalMediaContext xcpDisc;
  xcpDisc.medium = MediumKind::OpticalDisc;
  xcpDisc.filesystem = FilesystemFormat::ISO9660;
  xcpDisc.driverOrFilterNames = {"$sys$aries.sys"};
  auto vXcp = OpossumCopyleftEngine::evaluate(xcpDisc);
  check(!vXcp.isCompliant, "Sony XCP disc must be blocked");
  check(vXcp.fingerprintId.rfind("DRM-DISC-XCP-", 0) == 0, "XCP prefix match");
  check(vXcp.softwareDrmBlocked, "Software DRM blocked flag must be true");

  PhysicalMediaContext nxCart;
  nxCart.medium = MediumKind::Cartridge;
  nxCart.sectorVerificationFlags = {"CART_LOTCHECK_SIG"};
  auto vCart = OpossumCopyleftEngine::evaluate(nxCart);
  check(!vCart.isCompliant, "Switch cartridge must be blocked");
  check(vCart.fingerprintId.rfind("DRM-CART-NX-LOTCHECK-", 0) == 0, "Switch prefix match");

  PhysicalMediaContext spoofCart = nxCart;
  spoofCart.authorizedHomebrew = true;
  auto vSpoof = OpossumCopyleftEngine::evaluate(spoofCart);
  check(!vSpoof.isCompliant, "Spoofed homebrew with Switch DRM must remain blocked");
  check(vSpoof.consumerReport.find("HOMEBREW-SPOOF-REJECTED") != std::string::npos, "Spoof rejected tag");

  PhysicalMediaContext cleanHb;
  cleanHb.authorizedHomebrew = true;
  auto vHb = OpossumCopyleftEngine::evaluate(cleanHb);
  check(vHb.isCompliant && vHb.platformType == "HOMEBREW_DEVICE", "Clean homebrew permitted");

  std::cout << "Opossum C++ XCP Trace: " << vXcp.fingerprintId << "\n";
  std::cout << "Opossum C++ Switch Trace: " << vCart.fingerprintId << "\n";
  std::cout << "ALL OPOSSUM C++17 COPYLEFT TESTS PASSED\n";
  return 0;
}
