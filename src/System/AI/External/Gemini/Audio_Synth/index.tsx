/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { AudioSynthWildcard } from "./_Wildcard_";

export const GeminiAudioSynth = {
  ...AudioSynthWildcard,
  triggerSyntheticAmbientScape: AudioSynthWildcard.General.triggerSyntheticAmbientScape,
  stopSyntheticAmbientScape: AudioSynthWildcard.General.stopSyntheticAmbientScape
};

export * from "./_Wildcard_";
export default GeminiAudioSynth;
