/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Bella
 *
 * # Bella — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`fancy_doe`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Show Doe
 * - **Size Class**: `large` (`8.8 feet` length × `5.8 feet` height × `65 inches` chest × `40 inches` width)
 * - **Appearance**: Cream coat (`#FEF3C7`), Gold-tinted horns (`#F59E0B`), Blue eyes (`#3B82F6`)
 * - **Vocal Signature**: `330 Hz` sine + `2.0×` triangle octave, `0.45 s` duration, `18 Hz` FM vibrato (`0.03` depth).
 * - **Gait Cadence**: `450 ms` graceful show-goat cadence.
 * - **Role in Opossum Ride Adventure**: Friendly off-path pasture doe cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14), socializing gently near kids and paddock mates.
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const BELLA_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 450
};

export const BELLA_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 330,
  duration: 0.45,
  fmRate: 18,
  fmDepth: 0.03,
  oscType: "sine",
  secondOscType: "triangle",
  secondOscFreqRatio: 2.0,
  pitchSweepRatio: 0.8
};

export const BELLA_PALETTE: GoatCameoPalette = {
  coatPrimary: "#FEF3C7",
  coatSecondary: "#FDE68A",
  bellyColor: "#FFFBEB",
  earOuter: "#FEF3C7",
  earInner: "#FBCFE8",
  hornColorHex: "#F59E0B",
  hornStyle: "standard",
  eyeColorHex: "#3B82F6",
  hoofColor: "#78350F",
  muzzleColor: "#FDE68A",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const BELLA_DESCRIPTION: GoatCameoDescription = {
  id: "bella",
  name: "Bella",
  gender: "female",
  ageClass: "adult",
  color: "Cream",
  hornColor: "Gold-tinted",
  eyeColor: "Blue",
  text: [
    "Bella is a show-goat of unmatched elegance and artistic refinement. Her cream-colored coat is meticulously groomed for the highest levels of performance.",
    "She balances speed and jumping ability with a refined skeletal structure that allows for graceful, high-impact maneuvers. Every movement is a rhythmic dance through the environment."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const BELLA_DIMENSIONS: GoatCameoDimensions = {
  length: "8.8 feet",
  height: "5.8 feet",
  chest: "65 inches",
  width: "40 inches",
  size: "large",
  lengthMeters: 2.68,
  heightMeters: 1.77,
  widthMeters: 1.02,
  renderScale: 1.04
};

// --- Source: Movements.ts ---
export const BELLA_MOVEMENTS = {
  gait: BELLA_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.48,
  grazingDriftSpeedMps: 0.20,
  grazeFrequencyMultiplier: 1.0,
  socialChatterRate: 1.15,
  rampAgility: 1.15
};

// --- Source: index.ts ---
export const BELLA_CAMEO: GoatCameoProfile = {
  id: BELLA_DESCRIPTION.id,
  name: BELLA_DESCRIPTION.name,
  gender: BELLA_DESCRIPTION.gender,
  ageClass: BELLA_DESCRIPTION.ageClass,
  color: BELLA_DESCRIPTION.color,
  hornColor: BELLA_DESCRIPTION.hornColor,
  eyeColor: BELLA_DESCRIPTION.eyeColor,
  description: BELLA_DESCRIPTION.text,
  cameoOrigin: BELLA_DESCRIPTION.cameoOrigin,
  dimensions: BELLA_DIMENSIONS,
  audio: BELLA_AUDIO_PARAMS,
  gait: BELLA_GAIT_FREQUENCIES,
  palette: BELLA_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: BELLA_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: BELLA_MOVEMENTS.socialChatterRate,
    rampAgility: BELLA_MOVEMENTS.rampAgility
  }
};
