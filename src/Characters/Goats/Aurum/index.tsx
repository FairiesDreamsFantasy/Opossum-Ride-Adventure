/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Aurum
 *
 * # Aurum — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`golden_horn`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Male | **Age Class**: Adult Buck
 * - **Size Class**: `large` (`9.3 feet` length × `6.2 feet` height × `73 inches` chest × `44 inches` width)
 * - **Appearance**: Golden coat (`#EAB308`), Gold horns (`#FACC15`), Golden eyes (`#FDE047`)
 * - **Vocal Signature**: `200 Hz` triangle + `3.0×` sawtooth shimmering overtone, `1.05 s` duration, `12 Hz` FM (`0.04` depth), `1100 Hz` peaking (`Q = 6`).
 * - **Gait Cadence**: `450 ms` noble counter-balanced stride.
 * - **Role in Opossum Ride Adventure**: Golden-coated off-path pasture guardian cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const AURUM_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 450
};

export const AURUM_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 200,
  duration: 1.05,
  fmRate: 12,
  fmDepth: 0.04,
  oscType: "triangle",
  secondOscType: "sawtooth",
  secondOscFreqRatio: 3.0,
  filterFreq: 1100,
  filterType: "peaking",
  filterQ: 6,
  pitchSweepRatio: 0.8
};

export const AURUM_PALETTE: GoatCameoPalette = {
  coatPrimary: "#EAB308",
  coatSecondary: "#CA8A04",
  bellyColor: "#FEF08A",
  earOuter: "#CA8A04",
  earInner: "#FEF9C3",
  hornColorHex: "#FACC15",
  hornStyle: "curved_ram",
  eyeColorHex: "#FDE047",
  hoofColor: "#713F12",
  muzzleColor: "#FACC15",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const AURUM_DESCRIPTION: GoatCameoDescription = {
  id: "aurum",
  name: "Aurum",
  gender: "male",
  ageClass: "adult",
  color: "Golden",
  hornColor: "Gold",
  eyeColor: "Golden",
  text: [
    "Aurum is a legendary goat whose golden coat and horns shimmer with the promise of good luck.",
    "His golden horns are as strong as high-tensile steel, assisting in stability during high-impact landings and providing a perfect counter-balance for his powerful frame."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const AURUM_DIMENSIONS: GoatCameoDimensions = {
  length: "9.3 feet",
  height: "6.2 feet",
  chest: "73 inches",
  width: "44 inches",
  size: "large",
  lengthMeters: 2.83,
  heightMeters: 1.89,
  widthMeters: 1.12,
  renderScale: 1.10
};

// --- Source: Movements.ts ---
export const AURUM_MOVEMENTS = {
  gait: AURUM_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.45,
  grazingDriftSpeedMps: 0.19,
  grazeFrequencyMultiplier: 0.95,
  socialChatterRate: 0.9,
  rampAgility: 1.25
};

// --- Source: index.ts ---
export const AURUM_CAMEO: GoatCameoProfile = {
  id: AURUM_DESCRIPTION.id,
  name: AURUM_DESCRIPTION.name,
  gender: AURUM_DESCRIPTION.gender,
  ageClass: AURUM_DESCRIPTION.ageClass,
  color: AURUM_DESCRIPTION.color,
  hornColor: AURUM_DESCRIPTION.hornColor,
  eyeColor: AURUM_DESCRIPTION.eyeColor,
  description: AURUM_DESCRIPTION.text,
  cameoOrigin: AURUM_DESCRIPTION.cameoOrigin,
  dimensions: AURUM_DIMENSIONS,
  audio: AURUM_AUDIO_PARAMS,
  gait: AURUM_GAIT_FREQUENCIES,
  palette: AURUM_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: AURUM_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: AURUM_MOVEMENTS.socialChatterRate,
    rampAgility: AURUM_MOVEMENTS.rampAgility
  }
};
