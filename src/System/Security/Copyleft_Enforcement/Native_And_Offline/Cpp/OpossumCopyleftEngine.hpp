/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * OpossumCopyleftEngine.hpp — C++17 Physical-Media Forensics & Copyleft Engine
 * for Opossum Ride Adventure.
 */

#ifndef FDF_OPOSSUM_COPYLEFT_ENGINE_HPP
#define FDF_OPOSSUM_COPYLEFT_ENGINE_HPP

#include <cstdint>
#include <string>
#include <vector>

namespace fdf {
namespace opossum_copyleft {

enum class MediumKind {
  Unknown,
  OpticalDisc,
  Cartridge,
  VhsTape,
  AudioCassette,
  DigitalPackage
};

enum class FilesystemFormat {
  Unknown,
  ISO9660,
  UDF,
  CDFS,
  RockRidge,
  Joliet,
  FAT32,
  EXT4
};

enum class DiscMediaForm {
  Unknown,
  PressedRom,
  CDR,
  CDRW,
  DVDR,
  DVDPlusR,
  DVDRW,
  DVDPlusRW,
  DVDRAM,
  BDR,
  BDRE,
  MDisc,
  OemOpenSourcePressing
};

enum class DistributionSource {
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
  CommercialStoreDrm
};

struct PhysicalMediaContext {
  MediumKind medium = MediumKind::Unknown;
  FilesystemFormat filesystem = FilesystemFormat::Unknown;
  DiscMediaForm discForm = DiscMediaForm::Unknown;
  DistributionSource source = DistributionSource::Unknown;
  std::string oemDiscManufacturer;
  bool protectionSkipped = false;
  bool authorizedHomebrew = false;
  std::string autorunTarget;
  std::vector<std::string> driverOrFilterNames;
  std::vector<std::string> sectorVerificationFlags;
};

struct ForensicVerdict {
  bool isCompliant = true;
  std::string platformType;
  std::string fingerprintId;
  std::string watermarkTag;
  bool softwareDrmBlocked = false;
  bool oemHomebrewDiscExempt = false;
  bool writableOpticalDiscExempt = false;
  std::vector<std::string> activeVectors;
  std::vector<std::string> mechanismCodes;
  std::string consumerReport;
};

class OpossumCopyleftEngine {
 public:
  static uint32_t fnv1a32(const std::string &canonical);
  static bool isWritableDiscForm(DiscMediaForm form);
  static ForensicVerdict evaluate(const PhysicalMediaContext &ctx);
};

}  // namespace opossum_copyleft
}  // namespace fdf

#endif  // FDF_OPOSSUM_COPYLEFT_ENGINE_HPP
