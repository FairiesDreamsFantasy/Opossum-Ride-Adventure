/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import {
  NEUTRAL_SPEECH_PITCH,
  NEUTRAL_SPEECH_RATE,
  isChromeOSRuntime,
  selectPreferredEnglishRPFemaleVoice
} from "../../../../../../Sound/TTS/WebSpeechEngine";

export interface SpeechOptions {
  interrupt?: boolean;
  rate?: number;
  pitch?: number;
  volume?: number;
}

/**
 * Low-level Web Speech Synthesis API abstraction for Accessible TTS output.
 */
export const TTSGeneral = {
  /**
   * Speak a string of words using Web Speech Synthesis with neutral pitch/rate
   * and browser-appropriate voice selection (preserving native Chrome OS voice).
   */
  speakWords: (text: string, options: SpeechOptions = {}) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    const synth = window.speechSynthesis;
    if (options.interrupt !== false) {
      synth.cancel();
    }

    if (!text.trim()) return;

    const utterance = new SpeechSynthesisUtterance(text);
    if (!isChromeOSRuntime()) {
      const preferredVoice = selectPreferredEnglishRPFemaleVoice(synth.getVoices());
      utterance.lang = preferredVoice?.lang || "en-GB";
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
    }
    utterance.rate = options.rate !== undefined ? options.rate : NEUTRAL_SPEECH_RATE;
    utterance.pitch = options.pitch !== undefined ? options.pitch : NEUTRAL_SPEECH_PITCH;
    if (options.volume !== undefined) utterance.volume = options.volume;

    if (synth.paused) {
      synth.resume();
    }
    synth.speak(utterance);
  },

  /**
   * Immediately halt any active speech synthesis.
   */
  cancelSpeech: () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }
};
