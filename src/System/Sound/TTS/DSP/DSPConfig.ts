/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface TTSDspConfiguration {
  readonly filterType: BiquadFilterType;
  readonly frequencyHz: number;
  readonly gainDb: number;
}

export const TTS_DSP_CONFIG: TTSDspConfiguration = Object.freeze({
  filterType: "highshelf",
  frequencyHz: 4000,
  gainDb: 0.85 // Precision +0.85dB amplification boost
});
