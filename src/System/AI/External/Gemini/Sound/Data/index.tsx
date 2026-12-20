/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { SoundEngineUtils } from "../Engine";
import { GeminiSynthesizer } from "../Synthesizer";
import { SoundSurround } from "../Surround_Sound";
import { SoundVolumeControl } from "../Volume_Control";

export const GeminiSoundData = {
  Engine: SoundEngineUtils,
  Synthesizer: GeminiSynthesizer,
  SurroundSound: SoundSurround,
  VolumeControl: SoundVolumeControl,
};
