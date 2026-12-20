/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { SpeakersData } from "./Data";
import { GeminiSoundSpeakersGeneralEngine, GeminiSoundSpeakersGeneral } from "./General";

export const GeminiSoundSpeakers = {
  systemName: "Gemini Sound Speakers System",
  Engine: GeminiSoundSpeakersGeneralEngine,
  General: GeminiSoundSpeakersGeneral,
  Data: SpeakersData,
};

export * from "./Data";
export * from "./General";
export default GeminiSoundSpeakers;
