/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — In-Game AI Voice Director
 * AI-driven browser-differentiated voice selection coordinator uniting:
 *   - System/AI/In-Game/Category/TTS/English/           (English RP, UK, US, AU, CA, etc. + wmids guard)
 *   - System/AI/In-Game/Category/TTS/Firefox/Variants/  (Female 5 -> Female 4 -> Female 3 -> Female 2 -> Female 1)
 *   - System/AI/In-Game/Category/TTS/Chrome/            (Chrome OS native single-channel + Desktop Chrome selector)
 *
 * Enforces strictly neutral speech parameters (pitch = 1.0, rate = 1.0, volume = 1.0)
 * and O(1) memoized decision caching per browser & voice-list fingerprint.
 */

import { getDistroTarget } from "../../../../../Utilities/offlineDistro";
import {
  createChromeOSNativeDecision,
  evaluateChromeDesktopVoiceCandidates
} from "../Chrome";
import { evaluateFirefoxVoiceCandidates } from "../Firefox";

export const NEUTRAL_SPEECH_PITCH = 1.0;
export const NEUTRAL_SPEECH_RATE = 1.0;
export const NEUTRAL_SPEECH_VOLUME = 1.0;

export type BrowserSpeechEngine = "chromeos" | "firefox" | "chrome" | "other";

export interface AIVoiceSelectionContext {
  userAgent?: string;
  distroTarget?: string;
}

export interface AIVoiceDecision {
  readonly browserEngine: BrowserSpeechEngine;
  readonly voice: SpeechSynthesisVoice | null;
  readonly dialectId: string | null;
  readonly variantId: string | null;
  readonly pitch: number;
  readonly rate: number;
  readonly volume: number;
  readonly rejectedRegionalShiftCount: number;
}

const LINUX_STRICT_RP_TARGETS = new Set([
  "linux-appimage",
  "linux-deb",
  "linux-debian-iso",
  "linux-mint-mate-iso"
]);

export function detectBrowserSpeechEngine(ctx?: AIVoiceSelectionContext): BrowserSpeechEngine {
  const ua = (
    ctx?.userAgent ??
    (typeof navigator !== "undefined" ? navigator.userAgent : "")
  ).toLowerCase();
  const target = (ctx?.distroTarget ?? getDistroTarget()).toLowerCase();

  if (ua.includes("cros") || target === "chromeos") {
    return "chromeos";
  }
  if (ua.includes("firefox") || LINUX_STRICT_RP_TARGETS.has(target)) {
    return "firefox";
  }
  if (ua.includes("chrome") || ua.includes("chromium") || ua.includes("edg/")) {
    return "chrome";
  }
  return "other";
}

export function isChromeOSVoiceRuntime(ctx?: AIVoiceSelectionContext): boolean {
  return detectBrowserSpeechEngine(ctx) === "chromeos";
}

export function shouldUseFirefoxRPVoicePipeline(ctx?: AIVoiceSelectionContext): boolean {
  return detectBrowserSpeechEngine(ctx) === "firefox";
}

function buildVoiceListFingerprint(
  engine: BrowserSpeechEngine,
  voices: readonly SpeechSynthesisVoice[]
): string {
  let hash = engine.length;
  for (let i = 0; i < voices.length; i += 1) {
    const entry = `${voices[i].voiceURI || ""}|${voices[i].lang || ""}|${voices[i].default ? "1" : "0"}`;
    for (let j = 0; j < entry.length; j += 1) {
      hash = (Math.imul(hash, 31) + entry.charCodeAt(j)) | 0;
    }
  }
  return `${engine}:${voices.length}:${hash >>> 0}`;
}

export class InGameAIVoiceDirector {
  private static lastFingerprint = "";
  private static lastDecision: AIVoiceDecision | null = null;

  public static resolveDecision(
    voices?: readonly SpeechSynthesisVoice[],
    ctx?: AIVoiceSelectionContext
  ): AIVoiceDecision {
    const browserEngine = detectBrowserSpeechEngine(ctx);

    if (browserEngine === "chromeos") {
      const nativeDecision = createChromeOSNativeDecision();
      return {
        browserEngine,
        voice: nativeDecision.voice,
        dialectId: nativeDecision.dialectId,
        variantId: null,
        pitch: NEUTRAL_SPEECH_PITCH,
        rate: NEUTRAL_SPEECH_RATE,
        volume: NEUTRAL_SPEECH_VOLUME,
        rejectedRegionalShiftCount: 0
      };
    }

    const list =
      voices ??
      (typeof window !== "undefined" && window.speechSynthesis
        ? window.speechSynthesis.getVoices()
        : []);

    if (!list || list.length === 0) {
      return {
        browserEngine,
        voice: null,
        dialectId: null,
        variantId: null,
        pitch: NEUTRAL_SPEECH_PITCH,
        rate: NEUTRAL_SPEECH_RATE,
        volume: NEUTRAL_SPEECH_VOLUME,
        rejectedRegionalShiftCount: 0
      };
    }

    // O(1) cache hit when browser engine & voice list fingerprint are unchanged
    const fingerprint = buildVoiceListFingerprint(browserEngine, list);
    if (fingerprint === this.lastFingerprint && this.lastDecision) {
      return this.lastDecision;
    }

    let decision: AIVoiceDecision;
    if (browserEngine === "firefox") {
      const ff = evaluateFirefoxVoiceCandidates(list);
      decision = {
        browserEngine,
        voice: ff.voice,
        dialectId: ff.dialectId,
        variantId: ff.variantId,
        pitch: NEUTRAL_SPEECH_PITCH,
        rate: NEUTRAL_SPEECH_RATE,
        volume: NEUTRAL_SPEECH_VOLUME,
        rejectedRegionalShiftCount: ff.rejectedRegionalShiftCount
      };
    } else {
      const chrome = evaluateChromeDesktopVoiceCandidates(list);
      decision = {
        browserEngine,
        voice: chrome.voice,
        dialectId: chrome.dialectId,
        variantId: null,
        pitch: NEUTRAL_SPEECH_PITCH,
        rate: NEUTRAL_SPEECH_RATE,
        volume: NEUTRAL_SPEECH_VOLUME,
        rejectedRegionalShiftCount: chrome.rejectedRegionalShiftCount
      };
    }

    this.lastFingerprint = fingerprint;
    this.lastDecision = decision;
    return decision;
  }

  public static clearCache(): void {
    this.lastFingerprint = "";
    this.lastDecision = null;
  }
}
