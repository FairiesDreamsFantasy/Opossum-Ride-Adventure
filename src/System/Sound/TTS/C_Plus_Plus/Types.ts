/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure - Phoneme Timing & Vocal Formant Types
 */

export interface IPhonemeSegment {
  phoneme: string;
  durationMs: number;
  pitchHz: number;
  formantFrequencies: [number, number, number]; // F1, F2, F3 formants
}
