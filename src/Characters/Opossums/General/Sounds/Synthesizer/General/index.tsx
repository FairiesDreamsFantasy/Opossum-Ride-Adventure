/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralSoundsSynthesizerGeneral Acoustic DSP & Synthesis Math Module
 * Equal-power panning, ADSR envelope shaping, dB-to-linear conversion, and MIDI pitch math.
 */
export function dbToLinearGain(decibels: number): number {
  const clamped = Math.max(-96, Math.min(24, Number.isFinite(decibels) ? decibels : -96));
  return Math.pow(10, clamped / 20);
}

export function midiNoteToHz(midiNote: number, a4Hz: number = 440): number {
  return a4Hz * Math.pow(2, (midiNote - 69) / 12);
}

export function evaluateAdsrEnvelope(
  timeSec: number,
  attackSec: number,
  decaySec: number,
  sustainLevel: number,
  releaseSec: number,
  noteOffSec: number
): number {
  const t = Math.max(0, timeSec);
  const s = Math.max(0, Math.min(1, sustainLevel));
  if (t >= noteOffSec) {
    const rel = Math.max(1e-4, releaseSec);
    return Math.max(0, s * (1 - (t - noteOffSec) / rel));
  }
  if (t < attackSec) return attackSec > 1e-4 ? t / attackSec : 1;
  if (t < attackSec + decaySec) {
    const frac = decaySec > 1e-4 ? (t - attackSec) / decaySec : 1;
    return 1 - frac * (1 - s);
  }
  return s;
}

export function equalPowerStereoPan(pan: number): { left: number; right: number } {
  const p = Math.max(-1, Math.min(1, Number.isFinite(pan) ? pan : 0));
  const angle = (p + 1) * (Math.PI * 0.25);
  return { left: Math.cos(angle), right: Math.sin(angle) };
}

export const CharactersOpossumsGeneralSoundsSynthesizerGeneralModule = { dbToLinearGain, midiNoteToHz, evaluateAdsrEnvelope, equalPowerStereoPan };
