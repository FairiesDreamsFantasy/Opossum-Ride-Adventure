/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface SoundCardSpecification {
  sampleRateHz: number;
  channels: number;
  synthesisEngine: string;
}

export const SoundCardRegistry: SoundCardSpecification = {
  sampleRateHz: 44100,
  channels: 2,
  synthesisEngine: "Web Audio API Frequency Sweep & Procedural Oscillator Engine"
};
