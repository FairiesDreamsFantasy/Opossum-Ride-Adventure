/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Dusty
 *
 * # Dusty — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`dusty_trail`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Male | **Age Class**: Adult Buck
 * - **Size Class**: `large` (`9.1 feet` length × `6.0 feet` height × `71 inches` chest × `42 inches` width)
 * - **Appearance**: Tan coat (`#D2B48C`), Grey horns (`#9CA3AF`), Hazel eyes (`#A16207`)
 * - **Vocal Signature**: `175 Hz` sawtooth, `0.85 s` duration, `13 Hz` FM vibrato (`0.07` depth), `550 Hz` bandpass (`Q = 4`).
 * - **Gait Cadence**: `450 ms` rugged-terrain cadence.
 * - **Role in Opossum Ride Adventure**: Sturdy rocky-hillside pasture cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const DUSTY_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 450
};

export const DUSTY_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 175,
  duration: 0.85,
  fmRate: 13,
  fmDepth: 0.07,
  oscType: "sawtooth",
  filterFreq: 550,
  filterType: "bandpass",
  filterQ: 4,
  pitchSweepRatio: 0.8
};

export const DUSTY_PALETTE: GoatCameoPalette = {
  coatPrimary: "#D2B48C",
  coatSecondary: "#A88B63",
  bellyColor: "#E5D3B3",
  earOuter: "#A88B63",
  earInner: "#E5D3B3",
  hornColorHex: "#9CA3AF",
  hornStyle: "standard",
  eyeColorHex: "#A16207",
  hoofColor: "#374151",
  muzzleColor: "#C4A484",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const DUSTY_DESCRIPTION: GoatCameoDescription = {
  id: "dusty",
  name: "Dusty",
  gender: "male",
  ageClass: "adult",
  color: "Tan",
  hornColor: "Grey",
  eyeColor: "Hazel",
  text: [
    "Dusty thrives in desert and mountain environments, his tan coat providing natural camouflage even in daylight.",
    "He is a sturdy male with a rhythmic gallop that remains steady even on the most uneven ground, aided by reinforced hooves for rugged terrain."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const DUSTY_DIMENSIONS: GoatCameoDimensions = {
  length: "9.1 feet",
  height: "6.0 feet",
  chest: "71 inches",
  width: "42 inches",
  size: "large",
  lengthMeters: 2.77,
  heightMeters: 1.83,
  widthMeters: 1.07,
  renderScale: 1.08
};

// --- Source: Movements.ts ---
export const DUSTY_MOVEMENTS = {
  gait: DUSTY_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.44,
  grazingDriftSpeedMps: 0.19,
  grazeFrequencyMultiplier: 1.0,
  socialChatterRate: 0.9,
  rampAgility: 1.3
};

// --- Source: index.ts ---
export const DUSTY_CAMEO: GoatCameoProfile = {
  id: DUSTY_DESCRIPTION.id,
  name: DUSTY_DESCRIPTION.name,
  gender: DUSTY_DESCRIPTION.gender,
  ageClass: DUSTY_DESCRIPTION.ageClass,
  color: DUSTY_DESCRIPTION.color,
  hornColor: DUSTY_DESCRIPTION.hornColor,
  eyeColor: DUSTY_DESCRIPTION.eyeColor,
  description: DUSTY_DESCRIPTION.text,
  cameoOrigin: DUSTY_DESCRIPTION.cameoOrigin,
  dimensions: DUSTY_DIMENSIONS,
  audio: DUSTY_AUDIO_PARAMS,
  gait: DUSTY_GAIT_FREQUENCIES,
  palette: DUSTY_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: DUSTY_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: DUSTY_MOVEMENTS.socialChatterRate,
    rampAgility: DUSTY_MOVEMENTS.rampAgility
  }
};
