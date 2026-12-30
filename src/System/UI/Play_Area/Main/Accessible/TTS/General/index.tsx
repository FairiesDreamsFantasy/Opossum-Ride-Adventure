/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { selectPreferredEnglishRPFemaleVoice } from "../../../../../../Sound/TTS/WebSpeechEngine";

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
   * Speak a string of words using Web Speech Synthesis with English RP Female default.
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

    const preferredVoice = selectPreferredEnglishRPFemaleVoice(synth.getVoices());
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = preferredVoice?.lang || "en-GB";
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    utterance.rate = options.rate !== undefined ? options.rate : 1.04;
    utterance.pitch = options.pitch !== undefined ? options.pitch : 1.05;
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
