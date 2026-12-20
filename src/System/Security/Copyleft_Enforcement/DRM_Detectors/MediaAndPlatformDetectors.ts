/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Calibrated Two-Factor Unauthorized DRM Detectors.
 */

import { CopyleftRuntimeSnapshot } from "../Environment";
import { hasClosedBinaryDRMLock } from "../Open_Forks";
import { fingerprintUnauthorizedDRMMedia } from "../DRM_Media_Fingerprint";

export type DetectedDRMPlatformType =
  | "PHYSICAL_OPTICAL_DISC_DRM"
  | "DIGITAL_DOWNLOAD_DRM"
  | "SERVER_SIDE_DRM"
  | "VHS_TAPE_DRM"
  | "AUDIO_CASSETTE_DRM"
  | "NINTENDO_SWITCH_DRM_CARTRIDGE"
  | "CLOSED_PROPRIETARY_DRM_CONSOLE"
  | "DRM_ENABLING_MEDIA_FINGERPRINT";

export interface DRMDetectionMatch {
  readonly platformType: DetectedDRMPlatformType;
  readonly detectedSignature: string;
  readonly fingerprintId: string;
  readonly canRideOpossum?: boolean;
}

export function detectOpticalDiscDRM(
  snapshot: CopyleftRuntimeSnapshot
): DRMDetectionMatch | null {
  const fp = fingerprintUnauthorizedDRMMedia(snapshot);
  if (!fp.activeDRMVectors.includes("OPTICAL_DISC_SOFTWARE_DRM")) {
    return null;
  }
  const label = fp.physicalMediaTrace.lockMechanisms[0] ?? "Physical Optical Disc DRM Infection";
  return {
    platformType: "PHYSICAL_OPTICAL_DISC_DRM",
    detectedSignature: `${label} [${fp.fingerprintId}]`,
    fingerprintId: fp.fingerprintId
  };
}

export function detectClosedBinaryWrapperDRM(
  snapshot: CopyleftRuntimeSnapshot
): DRMDetectionMatch | null {
  if (!hasClosedBinaryDRMLock(snapshot)) return null;
  const fp = fingerprintUnauthorizedDRMMedia(snapshot);
  const label = fp.physicalMediaTrace.lockMechanisms[0] ?? "Digital Download Unauthorized DRM Wrapper";
  return {
    platformType: "DIGITAL_DOWNLOAD_DRM",
    detectedSignature: `${label} [${fp.fingerprintId}]`,
    fingerprintId: fp.fingerprintId
  };
}

export function detectServerSideDRM(
  snapshot: CopyleftRuntimeSnapshot
): DRMDetectionMatch | null {
  const { win, href } = snapshot;
  const hasServerSideDRM =
    Boolean(win.__SERVER_DRM__) ||
    Boolean(win.__CLOUD_LICENSE_SERVER__) ||
    Boolean(win.__REMOTE_AUTH_WALL__) ||
    Boolean(win.__LICENSE_GATE__) ||
    href.includes("license_check=true") ||
    href.includes("cloud_drm=active");

  if (!hasServerSideDRM) return null;
  const fp = fingerprintUnauthorizedDRMMedia(snapshot);
  return {
    platformType: "SERVER_SIDE_DRM",
    detectedSignature: `Unauthorized Server-Side DRM / Remote License Wall [${fp.fingerprintId}]`,
    fingerprintId: fp.fingerprintId
  };
}

export function detectVHSTapeDRM(
  snapshot: CopyleftRuntimeSnapshot
): DRMDetectionMatch | null {
  const fp = fingerprintUnauthorizedDRMMedia(snapshot);
  if (!fp.activeDRMVectors.includes("VHS_ANALOG_SIGNAL_DRM")) {
    return null;
  }
  const label = fp.physicalMediaTrace.lockMechanisms[0] ?? "VHS Tape Analog Signal DRM Scrambling";
  return {
    platformType: "VHS_TAPE_DRM",
    detectedSignature: `${label} [${fp.fingerprintId}]`,
    fingerprintId: fp.fingerprintId
  };
}

export function detectAudioCassetteDRM(
  snapshot: CopyleftRuntimeSnapshot
): DRMDetectionMatch | null {
  const fp = fingerprintUnauthorizedDRMMedia(snapshot);
  if (!fp.activeDRMVectors.includes("CASSETTE_TONE_SCRAMBLER_DRM")) {
    return null;
  }
  const label = fp.physicalMediaTrace.lockMechanisms[0] ?? "Audio Cassette Data Scrambled Tone DRM";
  return {
    platformType: "AUDIO_CASSETTE_DRM",
    detectedSignature: `${label} [${fp.fingerprintId}]`,
    fingerprintId: fp.fingerprintId
  };
}

export function detectNintendoSwitchDRMCartridge(
  snapshot: CopyleftRuntimeSnapshot
): DRMDetectionMatch | null {
  const fp = fingerprintUnauthorizedDRMMedia(snapshot);
  if (!fp.activeDRMVectors.includes("SWITCH_CARTRIDGE_DRM_LOCK")) {
    return null;
  }
  const label = fp.physicalMediaTrace.lockMechanisms[0] ?? "Nintendo Switch Physical DRM Cartridge";
  return {
    platformType: "NINTENDO_SWITCH_DRM_CARTRIDGE",
    detectedSignature: `${label} [${fp.fingerprintId}]`,
    fingerprintId: fp.fingerprintId,
    canRideOpossum: false
  };
}

export function detectClosedProprietaryConsoleDRM(
  snapshot: CopyleftRuntimeSnapshot
): DRMDetectionMatch | null {
  const fp = fingerprintUnauthorizedDRMMedia(snapshot);
  if (!fp.activeDRMVectors.includes("CLOSED_CONSOLE_SDK_LOCK")) {
    return null;
  }
  const baseSignature = fp.physicalMediaTrace.mechanismCodes.includes("PSN")
    ? "PlayStation Native DRM Wrapper"
    : fp.physicalMediaTrace.mechanismCodes.includes("XBOX")
    ? "Xbox Native DRM Container"
    : "Nintendo Native DRM Wrapper";
  return {
    platformType: "CLOSED_PROPRIETARY_DRM_CONSOLE",
    detectedSignature: `${baseSignature} [${fp.fingerprintId}]`,
    fingerprintId: fp.fingerprintId
  };
}

export function detectUnauthorizedDRMEnablingMedia(
  snapshot: CopyleftRuntimeSnapshot
): DRMDetectionMatch | null {
  const report = fingerprintUnauthorizedDRMMedia(snapshot);
  if (!report.isUnauthorizedDRMMedia) return null;
  return {
    platformType: "DRM_ENABLING_MEDIA_FINGERPRINT",
    detectedSignature:
      report.detectedSignature ?? `Unauthorized DRM-Enabling Media [${report.fingerprintId}]`,
    fingerprintId: report.fingerprintId
  };
}

export function runAllUnauthorizedDRMDetectors(
  snapshot: CopyleftRuntimeSnapshot
): DRMDetectionMatch | null {
  return (
    detectOpticalDiscDRM(snapshot) ??
    detectClosedBinaryWrapperDRM(snapshot) ??
    detectServerSideDRM(snapshot) ??
    detectVHSTapeDRM(snapshot) ??
    detectAudioCassetteDRM(snapshot) ??
    detectNintendoSwitchDRMCartridge(snapshot) ??
    detectClosedProprietaryConsoleDRM(snapshot) ??
    detectUnauthorizedDRMEnablingMedia(snapshot)
  );
}
