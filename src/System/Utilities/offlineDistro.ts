/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Offline & Physical Media Distribution Runtime Detector
 * Governs controlled reverse-osmosis behavior across:
 *   - Offline HTML/JS/CSS (.zip / local folder / file://)
 *   - Linux AppImage, Debian (.deb), Debian Live ISO, Linux Mint (MATE / LMDE) Live ISO
 *   - FreeDOS Live ISO / Floppy / Installed HDD (ORA.EXE / Opossum_Ride_Adventure.exe)
 *   - EverDrive & Open Homebrew Flash Cartridges
 *
 * Online web builds remain 100% unchanged when VITE_OFFLINE_DISTRO is not enabled.
 */

export type DistroTargetKind =
  | "web-online"
  | "offline-html"
  | "chromeos"
  | "linux-appimage"
  | "linux-deb"
  | "linux-debian-iso"
  | "linux-mint-mate-iso"
  | "freedos"
  | "everdrive";

declare global {
  interface Window {
    __OPOSSUM_OFFLINE_DISTRO__?: boolean;
    __OPOSSUM_DISTRO_TARGET__?: DistroTargetKind;
    __OPOSSUM_NATIVE_EXIT__?: () => void;
  }
}

function readOfflineDistroEnvFlag(): string {
  try {
    // Static property access ensures Vite define replaces import.meta.env.VITE_OFFLINE_DISTRO reliably
    const staticVal = (import.meta as unknown as { env?: { VITE_OFFLINE_DISTRO?: string } })?.env?.VITE_OFFLINE_DISTRO;
    if (typeof staticVal === "string" && staticVal.length > 0) {
      return staticVal;
    }
  } catch {
    // Non-Vite runtime
  }
  if (typeof process !== "undefined" && process.env && typeof process.env.VITE_OFFLINE_DISTRO === "string") {
    return process.env.VITE_OFFLINE_DISTRO;
  }
  return "";
}

function readDistroTargetEnvFlag(): string {
  try {
    const staticVal = (import.meta as unknown as { env?: { VITE_DISTRO_TARGET?: string } })?.env?.VITE_DISTRO_TARGET;
    if (typeof staticVal === "string" && staticVal.length > 0) {
      return staticVal;
    }
  } catch {
    // Non-Vite runtime
  }
  if (typeof process !== "undefined" && process.env && typeof process.env.VITE_DISTRO_TARGET === "string") {
    return process.env.VITE_DISTRO_TARGET;
  }
  return "";
}

/**
 * Returns true when running in an offline distribution build (discs, disks, local HTML/JS/CSS,
 * Chrome OS, AppImage, .deb, FreeDOS, EverDrive) or opened directly via file:// protocol.
 */
export function isOfflineDistroMode(): boolean {
  if (readOfflineDistroEnvFlag().toLowerCase() === "true") {
    return true;
  }
  if (typeof window !== "undefined") {
    if (window.__OPOSSUM_OFFLINE_DISTRO__ === true) {
      return true;
    }
    if (window.location && window.location.protocol === "file:") {
      return true;
    }
  }
  return false;
}

/**
 * Resolves the active distribution target identifier.
 */
export function getDistroTarget(): DistroTargetKind {
  const envTarget = readDistroTargetEnvFlag() as DistroTargetKind;
  if (envTarget) {
    return envTarget;
  }
  if (typeof window !== "undefined" && window.__OPOSSUM_DISTRO_TARGET__) {
    return window.__OPOSSUM_DISTRO_TARGET__;
  }
  return isOfflineDistroMode() ? "offline-html" : "web-online";
}

/**
 * Safe check for browser internet availability (for optional Insert AI on offline distros).
 */
export function isOnlineConnectivityAvailable(): boolean {
  if (typeof navigator === "undefined") return true;
  return navigator.onLine !== false;
}

/**
 * Cleanly stops active speech synthesis and requests an OS-native window close (Ctrl+W)
 * on Linux desktop / Live ISO / FreeDOS desktop wrappers.
 */
export function triggerCleanOsExit(stopSpeechFn?: () => void): boolean {
  try {
    stopSpeechFn?.();
  } catch {
    // Keep shutdown resilient
  }
  try {
    if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore speech driver teardown errors on exit
  }

  if (typeof window !== "undefined") {
    if (typeof window.__OPOSSUM_NATIVE_EXIT__ === "function") {
      window.__OPOSSUM_NATIVE_EXIT__();
      return true;
    }
    if (isOfflineDistroMode() && typeof window.close === "function") {
      window.close();
      return true;
    }
  }
  return false;
}

export const OFFLINE_DISTRO_DEFAULTS = {
  /** Menu bar hidden by default in offline builds; toggled strictly via Alt+Shift+F */
  menuBarHiddenByDefault: true,
  /** Visual HUD enabled by default on discs, disks, and offline builds */
  visualHudEnabledByDefault: true,
  /** Status feed and feed toggle omitted in offline distros */
  includeStatusFeed: false,
  /** Interstitial ads completely disabled in offline distros */
  includeAds: false,
  /** Website navigation bar & external footer links omitted in offline distros */
  includeExternalNavLinks: false,
  /** Optional Insert AI modal remains available whenever internet is connected */
  allowOptionalInsertAI: true,
  /** SNAP packaging is strictly prohibited (AppImage / .deb / Live ISO only) */
  forbidSnapPackaging: true
} as const;
