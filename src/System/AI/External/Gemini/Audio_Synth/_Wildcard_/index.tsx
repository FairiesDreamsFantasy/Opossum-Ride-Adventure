/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiAudioSynthGeneral } from "../General";
import { GeminiAudioSynthData } from "../Data";

export const AudioSynthWildcard = {
  General: GeminiAudioSynthGeneral,
  Data: GeminiAudioSynthData,
  systemName: "Gemini AI Audio Synth Supermodule"
};

export * from "../Data";
