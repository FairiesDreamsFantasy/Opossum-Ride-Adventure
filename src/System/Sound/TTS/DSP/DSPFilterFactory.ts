/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { TTS_DSP_CONFIG } from "./DSPConfig";

export function createTTSDspFilterNode(ctx: AudioContext): BiquadFilterNode {
  const filter = ctx.createBiquadFilter();
  filter.type = TTS_DSP_CONFIG.filterType;
  filter.frequency.setValueAtTime(TTS_DSP_CONFIG.frequencyHz, ctx.currentTime);
  filter.gain.setValueAtTime(TTS_DSP_CONFIG.gainDb, ctx.currentTime);
  return filter;
}
