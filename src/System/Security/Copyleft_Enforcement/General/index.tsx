/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import {
  captureRuntimeSnapshot,
  CopyleftRuntimeSnapshot,
  PhysicalMediaDescriptor
} from "../Environment";
import {
  classifyOpenBrowserAndOS,
  OpenBrowserAndOSClassification
} from "../Browsers_And_OS";
import { assessOpenOEMInstall, OpenOEMAssessment } from "../Browsers_And_OS/OEM_Open_Systems";
import { assessFirmwareAndBIOS, FirmwareBiosAssessment } from "../Firmware_And_BIOS";
import {
  evaluateHomebrewOrModdedConsole,
  HomebrewEvaluationResult
} from "../Homebrew_And_Modded_Consoles";
import { assessForkCompatibility, ForkCompatibilityAssessment } from "../Open_Forks";
import {
  fingerprintUnauthorizedDRMMedia,
  DRMMediaFingerprintReport
} from "../DRM_Media_Fingerprint";
import {
  runAllUnauthorizedDRMDetectors,
  DRMDetectionMatch
} from "../DRM_Detectors";

export const OFFICIAL_DRM_FREE_URL =
  "https://arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/";

export interface CopyleftPlatformCheckResult {
  isCompliant: boolean;
  platformType:
    | "PC_OPEN_BROWSER"
    | "HOMEBREW_DEVICE"
    | "CLOSED_PROPRIETARY_DRM_CONSOLE"
    | "PHYSICAL_OPTICAL_DISC_DRM"
    | "DIGITAL_DOWNLOAD_DRM"
    | "NINTENDO_SWITCH_DRM_CARTRIDGE"
    | "SERVER_SIDE_DRM"
    | "VHS_TAPE_DRM"
    | "AUDIO_CASSETTE_DRM"
    | "DRM_ENABLING_MEDIA_FINGERPRINT"
    | "UNKNOWN";
  detectedSignature?: string;
  enforcementMessage?: string;
  canRideOpossum?: boolean;
  drmWatermarkTag?: string;
  snapshot?: CopyleftRuntimeSnapshot;
  browserAndOS?: OpenBrowserAndOSClassification;
  firmwareAndBIOS?: FirmwareBiosAssessment;
  oemInstall?: OpenOEMAssessment;
  homebrew?: HomebrewEvaluationResult;
  openFork?: ForkCompatibilityAssessment;
  fingerprintReport?: DRMMediaFingerprintReport;
  drmMatch?: DRMDetectionMatch;
  homebrewSpoofAttemptDetected?: boolean;
}

export const COPYLEFT_MESSAGES = {
  // Nintendo Switch Physical Cartridge with DRM
  NINTENDO_SWITCH_DRM_CARTRIDGE:
    "DRM-infected cart ahead! This game appears to be illegally distributed to this platform, and violated the GPL and software freedom. Core riders and the 24 crafted opossums have been replaced with Josh & Simone (generic gray opossums) and Joseph & Susan (Walk Alongside POV or Babylonian carriage), inside a 100x100 ft Christian home, Prayer & Hymn Hall, and 13 Christian paths with boosted moose & +30% feral pigs. Please use a homebrew device, DRM-Free cartridge, or visit https://arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/ to play our game for free. Thank you!!",

  // Physical Optical Disc with DRM
  PHYSICAL_OPTICAL_DISC_DRM:
    "Warning: This game appears to be compromized by DRM implemented by a disgruntled developer or company. If you somehow got this disc that violates copy left, you should always report a problem with proper professionals available in your area. This is an unauthorized DRM-Enabled copy of this material.",

  // Downloaded Digital Copy with DRM / unauthorized packaging
  DIGITAL_DOWNLOAD_DRM:
    "Unfortunately, you must've got the wrong copy of this game. Please visit https://arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/ to play our game that is 'DRM-Free', or find a home brew network where this game is available. You can always report a problem with this copy.",

  // Server-Side DRM & Remote Cloud License Wall
  SERVER_SIDE_DRM:
    "Warning: This game appears to be modified to rely on unauthorized server-side DRM or remote cloud license verification by a disgruntled website owner or third party. In accordance with the GNU GPL v3 and our core philosophy, Opossum Ride Adventure is strictly DRM-Free and operates entirely offline and locally without cloud telemetry, accounts, or remote auth walls. Please visit https://arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/ to play the authentic, DRM-Free version.",

  // VHS-Based Tape Media with DRM
  VHS_TAPE_DRM:
    "Unfortunately, this game can't be loaded, due to use of DRM. Most likely you got an illegal copy of this material. If you somehow purchased this material with no intention, you should always contact your local professionals for help, such as law enforcement in your local area.",

  // Audio-Based Cassette Media with DRM
  AUDIO_CASSETTE_DRM:
    "Unfortunately, you got a non-legitimate copy of this game. If you believed you bought this copy that is not right, and you believed a seller is to blame, contact your local law enforcement for help.",

  // Closed Proprietary Console Wrapper
  CLOSED_CONSOLE_DRM:
    "To play this game, please use a PC, or a home brew device. Thank you!!"
};

/**
 * Fact-checked Rastafari "Babylon" context + Level 1 Babylon-Free Fairy Sign:
 * In Rastafari philosophy, "Babylon" refers to systemic spiritual, colonial,
 * economic, and political oppression/captivity, standing in direct contrast to "Zion".
 */
export const LEVEL_1_FAIRY_SIGN_CONTENT = {
  fairyHeightInches: 84, // 6 ft 12 in
  fairyWingStyle: "Rainbow-Winged Babylon-Free Fairy",
  title: "STOP! DRM & BABYLON OPPRESSION NOTICE",
  babylonFactCheckedDefinition:
    "In Rastafari philosophy, Babylon signifies systemic materialism, captivity, and oppressive control in opposition to Zion and freedom.",
  body:
    "You are playing an unauthorized pirated Nintendo Switch DRM cartridge. All 24 crafted opossums, Manor, Tea Room, and Garden have been swapped with Josh, Simone, Joseph & Susan in a Christian/Babylonian themed 13-level world. Play the authentic DRM-Free edition for free at:",
  officialUrl: OFFICIAL_DRM_FREE_URL
} as const;

export interface DegradedCharacterSpec {
  readonly name: "Josh" | "Simone" | "Joseph" | "Susan";
  readonly canRideOpossum: boolean;
  readonly walkAlongsideSupported: boolean;
  readonly babylonianCarriageSupported: boolean;
  readonly attireTheme: "Christian";
  readonly forcedViewMode: "RIDER_OR_THIRD_PERSON" | "POV_OR_CARRIAGE";
}

export const DEGRADED_REPLACEMENT_CHARACTERS: readonly DegradedCharacterSpec[] = [
  {
    name: "Josh",
    canRideOpossum: true,
    walkAlongsideSupported: false,
    babylonianCarriageSupported: false,
    attireTheme: "Christian",
    forcedViewMode: "RIDER_OR_THIRD_PERSON"
  },
  {
    name: "Simone",
    canRideOpossum: true,
    walkAlongsideSupported: false,
    babylonianCarriageSupported: false,
    attireTheme: "Christian",
    forcedViewMode: "RIDER_OR_THIRD_PERSON"
  },
  {
    name: "Joseph",
    canRideOpossum: false,
    walkAlongsideSupported: true,
    babylonianCarriageSupported: true,
    attireTheme: "Christian",
    forcedViewMode: "POV_OR_CARRIAGE"
  },
  {
    name: "Susan",
    canRideOpossum: false,
    walkAlongsideSupported: true,
    babylonianCarriageSupported: true,
    attireTheme: "Christian",
    forcedViewMode: "POV_OR_CARRIAGE"
  }
] as const;

export function getDegradedCharacterSpec(
  name: string
): DegradedCharacterSpec | undefined {
  const normalized = name.trim().toLowerCase();
  return DEGRADED_REPLACEMENT_CHARACTERS.find(
    (c) => c.name.toLowerCase() === normalized
  );
}

/**
 * Modular, two-factor GNU GPL v3 Copyleft & Anti-DRM verification engine.
 * Supports browser-free physical media, writable CD-R/DVD-R/BD-R/M-DISC,
 * FreeDOS, Open-Source BIOS/UEFI, Privacy Browsers, and Modded Homebrew Consoles.
 */
export function evaluateCopyleftCompliance(
  mediaContext?: PhysicalMediaDescriptor
): CopyleftPlatformCheckResult {
  const snapshot = captureRuntimeSnapshot(mediaContext);
  const browserAndOS = classifyOpenBrowserAndOS(snapshot);
  const firmwareAndBIOS = assessFirmwareAndBIOS(snapshot);
  const oemInstall = assessOpenOEMInstall(snapshot);
  const homebrew = evaluateHomebrewOrModdedConsole(snapshot);
  const openFork = assessForkCompatibility(snapshot);
  const fingerprintReport = fingerprintUnauthorizedDRMMedia(snapshot);

  // Evaluate active DRM detectors FIRST so a hostile DRM wrapper cannot stall
  // enforcement by spoofing `window.__FDF_HOMEBREW_AUTHENTICATED__` or CFW UA tokens.
  // Note: `MediaFingerprintAI` already exempts stock `CLOSED_CONSOLE_SDK_LOCK`
  // heuristics on genuine DRM-free homebrew / modded consoles.
  const drmMatch = runAllUnauthorizedDRMDetectors(snapshot);
  if (drmMatch) {
    const homebrewSpoofAttemptDetected = homebrew.isHomebrew;
    let enforcementMessage = COPYLEFT_MESSAGES.CLOSED_CONSOLE_DRM;
    let canRideOpossum = false;

    switch (drmMatch.platformType) {
      case "PHYSICAL_OPTICAL_DISC_DRM":
        enforcementMessage = COPYLEFT_MESSAGES.PHYSICAL_OPTICAL_DISC_DRM;
        break;
      case "DIGITAL_DOWNLOAD_DRM":
        enforcementMessage = COPYLEFT_MESSAGES.DIGITAL_DOWNLOAD_DRM;
        break;
      case "SERVER_SIDE_DRM":
        enforcementMessage = COPYLEFT_MESSAGES.SERVER_SIDE_DRM;
        break;
      case "VHS_TAPE_DRM":
        enforcementMessage = COPYLEFT_MESSAGES.VHS_TAPE_DRM;
        break;
      case "AUDIO_CASSETTE_DRM":
        enforcementMessage = COPYLEFT_MESSAGES.AUDIO_CASSETTE_DRM;
        break;
      case "NINTENDO_SWITCH_DRM_CARTRIDGE":
        enforcementMessage = COPYLEFT_MESSAGES.NINTENDO_SWITCH_DRM_CARTRIDGE;
        canRideOpossum = false;
        break;
      case "CLOSED_PROPRIETARY_DRM_CONSOLE":
        enforcementMessage = COPYLEFT_MESSAGES.CLOSED_CONSOLE_DRM;
        break;
      case "DRM_ENABLING_MEDIA_FINGERPRINT":
      default:
        enforcementMessage = COPYLEFT_MESSAGES.DIGITAL_DOWNLOAD_DRM;
        break;
    }

    const detectedSignature = homebrewSpoofAttemptDetected
      ? `${drmMatch.detectedSignature} [HOMEBREW-SPOOF-REJECTED]`
      : drmMatch.detectedSignature;

    return {
      isCompliant: false,
      platformType: drmMatch.platformType,
      detectedSignature,
      enforcementMessage,
      canRideOpossum,
      drmWatermarkTag: fingerprintReport.watermarkFingerprintTag,
      snapshot,
      browserAndOS,
      firmwareAndBIOS,
      oemInstall,
      homebrew,
      openFork,
      fingerprintReport,
      drmMatch,
      homebrewSpoofAttemptDetected
    };
  }

  // Legitimate open-source homebrew / modded consoles with ZERO active DRM locks
  if (homebrew.isHomebrew) {
    return {
      isCompliant: true,
      platformType: "HOMEBREW_DEVICE",
      detectedSignature: homebrew.matchedLabel,
      canRideOpossum: true,
      drmWatermarkTag: "DRM-FREE",
      snapshot,
      browserAndOS,
      firmwareAndBIOS,
      oemInstall,
      homebrew,
      openFork,
      fingerprintReport,
      homebrewSpoofAttemptDetected: false
    };
  }

  return {
    isCompliant: true,
    platformType: "PC_OPEN_BROWSER",
    canRideOpossum: true,
    drmWatermarkTag: "DRM-FREE",
    snapshot,
    browserAndOS,
    firmwareAndBIOS,
    oemInstall,
    homebrew,
    openFork,
    fingerprintReport
  };
}

export const PIRATED_SWITCH_CARTRIDGE_CONFIG = {
  // 1. Shrunk Generic Gray Opossum Dimensions
  largeJillShoulderHeightInches: 24,
  jackShoulderHeightInches: 12,
  genericGrayOpossumOnly: true,

  // 2. 4 Replacement Characters & Dual Modes
  lockedCharacter: "Josh",
  replacementCharacters: ["Josh", "Simone", "Joseph", "Susan"] as const,
  opossumRiders: ["Josh", "Simone"] as const,
  walkAlongsideOrCarriageCharacters: ["Joseph", "Susan"] as const,
  babylonianCarriageEnabled: true,
  forcedViewMode: "POV",
  canRideOpossums: false,
  walkAlongsideOnly: true,

  // 3. Christian / "Babylon" World & 13-Level Path Replacement
  mountType: "Generic Gray Opossum & Babylonian Wooden Carriage",
  arenaType: "Christian Paths (13 Levels Replacing Garden)",
  maxArenaLevels: 13,
  gardenReplacedByChristianPaths: true,

  // 4. Shrunk 100x100 ft Christian Home (Replaces Manor) & Hymn Hall (Replaces Tea Room)
  manorScale: "100 ft x 100 ft Christian Home (Shrunk Layout)",
  manorSizeFeet: { width: 100, height: 100 },
  manorTheme: "CHRISTIAN_HOME_BABYLON",
  flooringType: "Khaki and gray striped household carpet",
  wallColor: "#EFE6D5",
  hasTeaRoom: false,
  teaRoomReplacement: "CHRISTIAN_PRAYER_HYMN_HALL",
  diningArea: "Christian Prayer & Hymn Hall",
  doors: "Swinging gray household doors",
  porchScale: "Shrunk 100x100 ft home porch",
  porchFigures: "Non-rideable generic gray opossums 5 feet west of door",
  skyStyle: "DAYTIME",

  // 5. Boosted Wildlife & Opponents
  feralPigBoostMultiplier: 1.3, // +30% feral pigs
  mooseOpponentBoostMultiplier: 1.35, // Greater monkeys riding malicious moose & unmounted moose

  // 6. Fullscreen, Top Menu in HUD Slot, Visual HUD & Bottom-Left Watermark
  fullscreenByDefault: true,
  dedicatedHudBarEnabled: false,
  showDedicatedHUD: false,
  menuBarInHudSlot: true,
  visualHudInCanvas: true,
  showBottomLeftWatermark: true,
  watermarkCorner: "bottom-left" as const,
  watermarkPiratedMediaOnly: true,
  allowScreenshots: false,
  allowScreenshotsAfterAnyKey: true,
  priorityUnlockKey: "A",
  templeCourtyardGoatParade: true,
  teaAreaDynamicPictureFrame: false,
  showAccessibilityMenu: false,
  showViewMenu: false,
  menuAdjustedToSize: true
};

export function isPiratedSwitchCartridge(): boolean {
  const result = evaluateCopyleftCompliance();
  return result.platformType === "NINTENDO_SWITCH_DRM_CARTRIDGE";
}

export const CopyleftEnforcementGeneral = {
  version: "2.0.0-opossum",
  standard: "GNU GPL v3 Section 6 Anti-Tivoization Hard Enforcement (Opossum Edition)",
  officialDrmFreeUrl: OFFICIAL_DRM_FREE_URL,
  level1FairySign: LEVEL_1_FAIRY_SIGN_CONTENT,
  replacementCharacters: DEGRADED_REPLACEMENT_CHARACTERS,
  getDegradedCharacterSpec,
  evaluate: evaluateCopyleftCompliance,
  isPiratedSwitchCartridge,
  piratedSwitchConfig: PIRATED_SWITCH_CARTRIDGE_CONFIG,
  messages: COPYLEFT_MESSAGES,
  defaultEnforcementMessage: COPYLEFT_MESSAGES.CLOSED_CONSOLE_DRM
};
