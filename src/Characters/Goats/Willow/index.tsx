/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Willow
 *
 * # Willow — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`forest_fawn`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Compact Doe
 * - **Size Class**: `small` (`8.1 feet` length × `5.3 feet` height × `59 inches` chest × `35 inches` width)
 * - **Appearance**: Dappled Brown coat (`#A16207` with `#FEF3C7` dapples), Budding horns (`#E7E5E4`), Green eyes (`#16A34A`)
 * - **Vocal Signature**: `310 Hz` gentle triangle bleat, `0.52 s` duration, `20 Hz` FM vibrato (`0.04` depth).
 * - **Gait Cadence**: `200 ms` compact flexible stride.
 * - **Role in Opossum Ride Adventure**: Compact dappled doe cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14), warmly watching over the pasture kids.
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const WILLOW_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 200
};

export const WILLOW_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 310,
  duration: 0.52,
  fmRate: 20,
  fmDepth: 0.04,
  oscType: "triangle",
  pitchSweepRatio: 0.8
};

export const WILLOW_PALETTE: GoatCameoPalette = {
  coatPrimary: "#A16207",
  coatSecondary: "#713F12",
  coatMarkings: "#FEF3C7",
  bellyColor: "#D97706",
  earOuter: "#713F12",
  earInner: "#FDE68A",
  hornColorHex: "#E7E5E4",
  hornStyle: "budding",
  eyeColorHex: "#16A34A",
  hoofColor: "#451A03",
  muzzleColor: "#CA8A04",
  pattern: "dappled"
};

// --- Source: Description.ts ---
export const WILLOW_DESCRIPTION: GoatCameoDescription = {
  id: "willow",
  name: "Willow",
  gender: "female",
  ageClass: "adult",
  color: "Dappled Brown",
  hornColor: "Budding",
  eyeColor: "Green",
  text: [
    "Willow is the smallest of the herd, perfectly adapted for the dense forest (jungle) courses.",
    "Her slight width and enhanced flexibility allow her to slip between obstacles that would snag a larger goat. A masterpiece of compact design."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const WILLOW_DIMENSIONS: GoatCameoDimensions = {
  length: "8.1 feet",
  height: "5.3 feet",
  chest: "59 inches",
  width: "35 inches",
  size: "small",
  lengthMeters: 2.47,
  heightMeters: 1.62,
  widthMeters: 0.89,
  renderScale: 0.88
};

// --- Source: Movements.ts ---
export const WILLOW_MOVEMENTS = {
  gait: WILLOW_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.62,
  grazingDriftSpeedMps: 0.23,
  grazeFrequencyMultiplier: 1.1,
  socialChatterRate: 1.2,
  rampAgility: 1.35
};

// --- Source: index.ts ---
export const WILLOW_CAMEO: GoatCameoProfile = {
  id: WILLOW_DESCRIPTION.id,
  name: WILLOW_DESCRIPTION.name,
  gender: WILLOW_DESCRIPTION.gender,
  ageClass: WILLOW_DESCRIPTION.ageClass,
  color: WILLOW_DESCRIPTION.color,
  hornColor: WILLOW_DESCRIPTION.hornColor,
  eyeColor: WILLOW_DESCRIPTION.eyeColor,
  description: WILLOW_DESCRIPTION.text,
  cameoOrigin: WILLOW_DESCRIPTION.cameoOrigin,
  dimensions: WILLOW_DIMENSIONS,
  audio: WILLOW_AUDIO_PARAMS,
  gait: WILLOW_GAIT_FREQUENCIES,
  palette: WILLOW_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: WILLOW_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: WILLOW_MOVEMENTS.socialChatterRate,
    rampAgility: WILLOW_MOVEMENTS.rampAgility
  }
};
