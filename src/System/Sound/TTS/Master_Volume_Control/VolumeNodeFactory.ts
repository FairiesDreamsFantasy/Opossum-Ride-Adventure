/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { TTS_VOLUME_CONFIG } from "./VolumeConfig";

export function createTTSMasterVolumeNode(ctx: AudioContext): GainNode {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(TTS_VOLUME_CONFIG.defaultMasterGain, ctx.currentTime);
  return gain;
}
