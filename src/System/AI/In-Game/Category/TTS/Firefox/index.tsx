/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Firefox Browser AI Voice Selector
 * Isolated under System/AI/In-Game/Category/TTS/Firefox/ so Firefox,
 * Firefox Developer Edition, Linux AppImage, Linux .deb, and Linux Live ISOs
 * resolve English RP & English UK female voices (Female 5 -> Female 4 -> Female 3
 * -> Female 2 -> Female 1) cleanly without colliding with Chrome / Chrome OS
 * or shifting into regional dialects such as English West Midlands (wmids).
 */

import { classifyEnglishLanguage } from "../English";
import {
  FIREFOX_FEMALE_VOICE_VARIANTS,
  FIREFOX_MALE_VARIANT_PATTERN,
  isFirefoxMaleVariant,
  matchFirefoxFemaleVariant
} from "./Variants";
import type { FirefoxVoiceVariantRule } from "./Variants";

export {
  FIREFOX_FEMALE_VOICE_VARIANTS,
  FIREFOX_MALE_VARIANT_PATTERN,
  isFirefoxMaleVariant,
  matchFirefoxFemaleVariant
};
export type { FirefoxVoiceVariantRule };

export interface FirefoxVoiceEvaluation {
  readonly voice: SpeechSynthesisVoice | null;
  readonly dialectId: string | null;
  readonly variantId: string | null;
  readonly score: number;
  readonly rejectedRegionalShiftCount: number;
}

/**
 * Multi-factor utility function for Firefox & Linux speech-dispatcher voice selection.
 * Mathematical invariant:
 *   Primary English RP / UK score (245..260) + Female 5..1 bonus (96..150)
 *   STRICTLY dominates excluded regional dialects (wmids: -420 + 150 = -270)
 *   and international fallbacks (US/AU/CA: 28..30 + 150 = 178..180).
 * Therefore English West Midlands (wmids / en-gb-x-gbcwmd) can NEVER beat
 * genuine English RP or English UK, even if wmids carries a Female 5 tag.
 */
export function evaluateFirefoxVoiceCandidates(
  voices: readonly SpeechSynthesisVoice[]
): FirefoxVoiceEvaluation {
  if (!voices || voices.length === 0) {
    return {
      voice: null,
      dialectId: null,
      variantId: null,
      score: -Infinity,
      rejectedRegionalShiftCount: 0
    };
  }

  let bestVoice: SpeechSynthesisVoice | null = null;
  let bestDialectId: string | null = null;
  let bestVariantId: string | null = null;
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

    const femaleVariant = matchFirefoxFemaleVariant(descriptor);
    const isMale = !femaleVariant && isFirefoxMaleVariant(descriptor);

    let score = langInfo.profile.strictRPScore;

    // Only grant full female variant priority to non-excluded English voices
    if (femaleVariant) {
      score += langInfo.isExcludedRegional ? Math.round(femaleVariant.bonus * 0.25) : femaleVariant.bonus;
    } else if (isMale) {
      score -= 80;
    }

    if (voice.localService && !langInfo.isExcludedRegional) {
      score += 15;
    }

    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
      bestDialectId = langInfo.profile.id;
      bestVariantId = femaleVariant?.id ?? null;
    }
  }

  if (bestVoice && bestScore > -200) {
    return {
      voice: bestVoice,
      dialectId: bestDialectId,
      variantId: bestVariantId,
      score: bestScore,
      rejectedRegionalShiftCount
    };
  }

  return {
    voice: voices[0] ?? null,
    dialectId: null,
    variantId: null,
    score: bestScore,
    rejectedRegionalShiftCount
  };
}
