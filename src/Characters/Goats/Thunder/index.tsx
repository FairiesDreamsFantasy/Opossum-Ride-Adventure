/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Thunder
 *
 * # Thunder — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`mountain_ram`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Male | **Age Class**: Adult Mountain Ram
 * - **Size Class**: `large` (`9.2 feet` length × `6.5 feet` height × `72 inches` chest × `45 inches` width)
 * - **Appearance**: Grey coat (`#94A3B8`), Black curved ram horns (`#1E293B`), Brown eyes (`#78350F`)
 * - **Vocal Signature**: `125 Hz` sawtooth + `1.5×` triangle fifth, `0.95 s` duration, `8 Hz` FM vibrato (`0.12` depth), `350 Hz` lowpass filter — scaled softly for pasture serenity.
 * - **Gait Cadence**: `450 ms` deliberate ram step interval.
 * - **Role in Opossum Ride Adventure**: Friendly off-path herd protector cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14), keeping watch over pasture herds and rocky knolls.
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const THUNDER_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 450
};

export const THUNDER_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 125,
  duration: 0.95,
  fmRate: 8,
  fmDepth: 0.12,
  oscType: "sawtooth",
  secondOscType: "triangle",
  secondOscFreqRatio: 1.5,
  filterFreq: 350,
  filterType: "lowpass",
  pitchSweepRatio: 0.8
};

export const THUNDER_PALETTE: GoatCameoPalette = {
  coatPrimary: "#94A3B8",
  coatSecondary: "#64748B",
  bellyColor: "#CBD5E1",
  earOuter: "#64748B",
  earInner: "#CBD5E1",
  hornColorHex: "#1E293B",
  hornStyle: "curved_ram",
  eyeColorHex: "#78350F",
  hoofColor: "#0F172A",
  muzzleColor: "#475569",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const THUNDER_DESCRIPTION: GoatCameoDescription = {
  id: "thunder",
  name: "Thunder",
  gender: "male",
  ageClass: "adult",
  color: "Grey",
  hornColor: "Black",
  eyeColor: "Brown",
  text: [
    "Thunder is a powerful Mountain Ram with a dominant, regal presence. He handles steep inclines and rocky terrain with the grace of a seasoned alpinist.",
    "His large chest and sturdy frame provide an incredibly stable ride. While his gallop is slower and more deliberate, each thump is a testament to his immense power and craftsmanship. His horns are scientifically reinforced for high-impact durability."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const THUNDER_DIMENSIONS: GoatCameoDimensions = {
  length: "9.2 feet",
  height: "6.5 feet",
  chest: "72 inches",
  width: "45 inches",
  size: "large",
  lengthMeters: 2.80,
  heightMeters: 1.98,
  widthMeters: 1.14,
  renderScale: 1.12
};

// --- Source: Movements.ts ---
export const THUNDER_MOVEMENTS = {
  gait: THUNDER_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.35,
  grazingDriftSpeedMps: 0.18,
  grazeFrequencyMultiplier: 0.9,
  socialChatterRate: 0.85,
  rampAgility: 1.35
};

// --- Source: index.ts ---
export const THUNDER_CAMEO: GoatCameoProfile = {
  id: THUNDER_DESCRIPTION.id,
  name: THUNDER_DESCRIPTION.name,
  gender: THUNDER_DESCRIPTION.gender,
  ageClass: THUNDER_DESCRIPTION.ageClass,
  color: THUNDER_DESCRIPTION.color,
  hornColor: THUNDER_DESCRIPTION.hornColor,
  eyeColor: THUNDER_DESCRIPTION.eyeColor,
  description: THUNDER_DESCRIPTION.text,
  cameoOrigin: THUNDER_DESCRIPTION.cameoOrigin,
  dimensions: THUNDER_DIMENSIONS,
  audio: THUNDER_AUDIO_PARAMS,
  gait: THUNDER_GAIT_FREQUENCIES,
  palette: THUNDER_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: THUNDER_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: THUNDER_MOVEMENTS.socialChatterRate,
    rampAgility: THUNDER_MOVEMENTS.rampAgility
  }
};
