/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Supported Operating Systems Module.
 */

import { FREEDOS_OS_PROFILE, OpenOSProfile, isFreeDOSOrDOS } from "./FreeDOS";
import { LINUX_OS_PROFILES } from "./Linux";
import { ANDROID_OS_PROFILES } from "./Android";
import { IOS_OS_PROFILE } from "./iOS";

export * from "./FreeDOS";
export * from "./Linux";
export * from "./Android";
export * from "./iOS";

export const OPEN_OS_PROFILES: readonly OpenOSProfile[] = [
  FREEDOS_OS_PROFILE,
  ...ANDROID_OS_PROFILES,
  { id: "chromeos", label: "ChromeOS", openSourceKernel: true, tokens: ["cros"] },
  { id: "freebsd", label: "FreeBSD", openSourceKernel: true, tokens: ["freebsd"] },
  { id: "openbsd", label: "OpenBSD", openSourceKernel: true, tokens: ["openbsd"] },
  { id: "netbsd", label: "NetBSD", openSourceKernel: true, tokens: ["netbsd"] },
  { id: "dragonfly", label: "DragonFly BSD", openSourceKernel: true, tokens: ["dragonfly"] },
  { id: "haiku", label: "Haiku OS", openSourceKernel: true, tokens: ["haiku"] },
  { id: "reactos", label: "ReactOS", openSourceKernel: true, tokens: ["reactos"] },
  { id: "illumos", label: "Solaris / illumos", openSourceKernel: true, tokens: ["sunos", "solaris", "illumos"] },
  ...LINUX_OS_PROFILES,
  IOS_OS_PROFILE,
  { id: "macos", label: "macOS", openSourceKernel: false, tokens: ["mac os x", "macintosh", "macintel", "darwin"] },
  { id: "windows", label: "Windows", openSourceKernel: false, tokens: ["windows", "win32", "win64", "wow64"] }
] as const;

export type DetectedOSName =
  | "FreeDOS"
  | "Linux Mint"
  | "Android"
  | "iOS"
  | "Linux"
  | "BSD"
  | "Haiku"
  | "ReactOS"
  | "ChromeOS"
  | "macOS"
  | "Windows"
  | "Other";

export const detectOS = (explicitUA?: string, explicitPlatform?: string): DetectedOSName => {
  const userAgent =
    typeof explicitUA === "string"
      ? explicitUA.toLowerCase()
      : typeof navigator !== "undefined" && typeof navigator.userAgent === "string"
      ? navigator.userAgent.toLowerCase()
      : "";
  const platform =
    typeof explicitPlatform === "string"
      ? explicitPlatform.toLowerCase()
      : typeof navigator !== "undefined" && typeof navigator.platform === "string"
      ? navigator.platform.toLowerCase()
      : "";
  const signal = `${userAgent} ${platform}`.trim();

  if (isFreeDOSOrDOS(userAgent, platform)) return "FreeDOS";
  if (signal.includes("linuxmint") || signal.includes("linux mint") || signal.includes("mintbox")) return "Linux Mint";
  if (signal.includes("reactos")) return "ReactOS";
  if (signal.includes("android") || signal.includes("grapheneos") || signal.includes("lineageos")) return "Android";
  if (signal.includes("iphone") || signal.includes("ipad") || signal.includes("ipod")) return "iOS";
  if (signal.includes("freebsd") || signal.includes("openbsd") || signal.includes("netbsd") || signal.includes("dragonfly")) return "BSD";
  if (signal.includes("haiku")) return "Haiku";
  if (signal.includes("cros")) return "ChromeOS";
  if (signal.includes("linux") || signal.includes("steamos") || signal.includes("x11") || signal.includes("tuxedo") || signal.includes("trisquel") || signal.includes("pop!_os") || signal.includes("pop_os")) return "Linux";
  if (signal.includes("mac os x") || signal.includes("macintosh") || signal.includes("macintel")) return "macOS";
  if (signal.includes("windows") || signal.includes("win32") || signal.includes("win64")) return "Windows";
  return "Other";
};

export const isSupportedOS = (): boolean => true;
