/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { TTSGeneral, SpeechOptions } from "./General";

export * from "./General";

/**
 * Text-To-Speech Controller module for Accessible Screen Reader Announcements.
 */
export const TTSController = {
  speak: (text: string, options?: SpeechOptions) => {
    TTSGeneral.speakWords(text, options);
  },
  stop: () => {
    TTSGeneral.cancelSpeech();
  }
};
