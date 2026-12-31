/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Chrome & Chrome OS Browser AI Voice Selector
 * Separated from System/AI/In-Game/Category/TTS/Firefox/ so Chrome OS and
 * Desktop Google Chrome / Chromium never collide with Firefox's speech-dispatcher
 * variant rules and never suffer arbitrary pitch shifts or wmids language shifts.
 */

import { classifyEnglishLanguage } from "../English";

const CHROME_NATIVE_VOICE_RE = /\b(google|chrome\s*os)\b/i;

const CHROME_FEMALE_HINT_RE =
  /(?:^|[^a-z])female(?=[0-9]|[^a-z]|$)|\b(woman|serena|martha|kate|stephanie|amy|libby|sonia|emma|hazel|susan|fiona|victoria|samantha|karen|moira|aria|jenny|zira|sara|mia|maisie|bella|chloe)\b|(?:^|[^a-z])f[1-5](?:$|[^0-9a-z])/i;

const CHROME_MALE_HINT_RE =
  /(?<!fe)(?:^|[^a-z])(?:male[\s_-]*[1-7]?|m[1-7])(?:$|[^0-9a-z])|\b(man|daniel|george|arthur|oliver|ryan|brian|david|mark|alex|fred|thomas|graham|alan|jamie|peter)\b/i;

export interface ChromeVoiceEvaluation {
  readonly voice: SpeechSynthesisVoice | null;
  readonly dialectId: string | null;
  readonly preservedNativeDefault: boolean;
  readonly score: number;
  readonly rejectedRegionalShiftCount: number;
}

/**
 * Chrome OS always returns null so the OS speaks cleanly on its unmodified
 * native single-channel system voice (zero language switching, zero ChromeVox overlap).
 */
export function createChromeOSNativeDecision(): ChromeVoiceEvaluation {
  return {
    voice: null,
    dialectId: "chromeos-native-default",
    preservedNativeDefault: true,
    score: 0,
    rejectedRegionalShiftCount: 0
  };
}

/**
 * Desktop Google Chrome / Chromium (non-ChromeOS):
 * - Uses English RP / English UK female voices when installed (never wmids / regional shifts).
 * - Otherwise cleanly preserves Chrome's built-in native default female voice.
 * - Zero hardcoded pitch or rate shifts.
 */
export function evaluateChromeDesktopVoiceCandidates(
  voices: readonly SpeechSynthesisVoice[]
): ChromeVoiceEvaluation {
  if (!voices || voices.length === 0) {
    return {
      voice: null,
      dialectId: null,
      preservedNativeDefault: false,
      score: -Infinity,
      rejectedRegionalShiftCount: 0
    };
  }

  let bestVoice: SpeechSynthesisVoice | null = null;
  let bestDialectId: string | null = null;
  let bestIsNativeDefault = false;
  let bestScore = -Infinity;
  let rejectedRegionalShiftCount = 0;

  for (const voice of voices) {
    const descriptor = `${voice.name || ""} ${voice.voiceURI || ""}`;
    const langInfo = classifyEnglishLanguage(voice.lang, descriptor);

    if (!langInfo.isEnglish || !langInfo.profile) {
      continue;
    }

    if (langInfo.isExcludedRegional) {
      rejectedRegionalShiftCount += 1;
    }

    const isFemale = CHROME_FEMALE_HINT_RE.test(descriptor);
    const isMale = !isFemale && CHROME_MALE_HINT_RE.test(descriptor);
    const isChromeNative = CHROME_NATIVE_VOICE_RE.test(descriptor);

    let score = langInfo.profile.chromeDesktopScore;
    let isNativeDefaultChoice = false;

    if (langInfo.isExcludedRegional) {
      // Strictly suppress regional sub-dialects (wmids / Lancaster / Scotland)
      score -= 100;
    } else if (langInfo.isPrimaryUKOrRP && isFemale) {
      score += 120;
    } else if (voice.default && !isMale) {
      score += 195;
      isNativeDefaultChoice = true;
    } else if (isChromeNative && isFemale) {
      score += 155;
    } else if (isFemale) {
      score += 90;
    }

    if (isMale) {
      score -= 85;
    }

    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
      bestDialectId = langInfo.profile.id;
      bestIsNativeDefault = isNativeDefaultChoice;
    }
  }

  if (bestVoice && bestScore > -200) {
    return {
      voice: bestVoice,
      dialectId: bestDialectId,
      preservedNativeDefault: bestIsNativeDefault,
      score: bestScore,
      rejectedRegionalShiftCount
    };
  }

  return {
    voice: voices[0] ?? null,
    dialectId: null,
    preservedNativeDefault: false,
    score: bestScore,
    rejectedRegionalShiftCount
  };
}
