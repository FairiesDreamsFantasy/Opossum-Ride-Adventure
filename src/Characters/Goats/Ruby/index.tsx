/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Ruby
 *
 * # Ruby — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`ruby_raider`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Doe
 * - **Size Class**: `large` (`8.8 feet` length × `5.8 feet` height × `66 inches` chest × `40 inches` width)
 * - **Appearance**: Reddish-Brown coat (`#9A3412`), Dark Brown horns (`#451A03`), Amber eyes (`#FBBF24`)
 * - **Vocal Signature**: `150 Hz` dual-detuned sawtooth (`1.01×` chorus), `0.70 s` duration, `22 Hz` FM vibrato (`0.12` depth).
 * - **Gait Cadence**: `450 ms` balanced resilient cadence.
 * - **Role in Opossum Ride Adventure**: Resilient earthy-coated off-path pasture cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const RUBY_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 450
};

export const RUBY_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 150,
  duration: 0.7,
  fmRate: 22,
  fmDepth: 0.12,
  oscType: "sawtooth",
  secondOscType: "sawtooth",
  secondOscFreqRatio: 1.01,
  pitchSweepRatio: 0.8
};

export const RUBY_PALETTE: GoatCameoPalette = {
  coatPrimary: "#9A3412",
  coatSecondary: "#7C2D12",
  bellyColor: "#C2410C",
  earOuter: "#7C2D12",
  earInner: "#FDBA74",
  hornColorHex: "#451A03",
  hornStyle: "standard",
  eyeColorHex: "#FBBF24",
  hoofColor: "#292524",
  muzzleColor: "#7C2D12",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const RUBY_DESCRIPTION: GoatCameoDescription = {
  id: "ruby",
  name: "Ruby",
  gender: "female",
  ageClass: "adult",
  color: "Reddish-Brown",
  hornColor: "Dark Brown",
  eyeColor: "Amber",
  text: [
    "Ruby is a resilient female with a coat the color of rich earth. She is a seasoned adventurer and a pinnacle of durability.",
    "She has a well-balanced stat set and a versatile physique that makes her suitable for any of the 400 levels available in the collection."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const RUBY_DIMENSIONS: GoatCameoDimensions = {
  length: "8.8 feet",
  height: "5.8 feet",
  chest: "66 inches",
  width: "40 inches",
  size: "large",
  lengthMeters: 2.68,
  heightMeters: 1.77,
  widthMeters: 1.02,
  renderScale: 1.04
};

// --- Source: Movements.ts ---
export const RUBY_MOVEMENTS = {
  gait: RUBY_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.50,
  grazingDriftSpeedMps: 0.21,
  grazeFrequencyMultiplier: 1.0,
  socialChatterRate: 1.05,
  rampAgility: 1.25
};

// --- Source: index.ts ---
export const RUBY_CAMEO: GoatCameoProfile = {
  id: RUBY_DESCRIPTION.id,
  name: RUBY_DESCRIPTION.name,
  gender: RUBY_DESCRIPTION.gender,
  ageClass: RUBY_DESCRIPTION.ageClass,
  color: RUBY_DESCRIPTION.color,
  hornColor: RUBY_DESCRIPTION.hornColor,
  eyeColor: RUBY_DESCRIPTION.eyeColor,
  description: RUBY_DESCRIPTION.text,
  cameoOrigin: RUBY_DESCRIPTION.cameoOrigin,
  dimensions: RUBY_DIMENSIONS,
  audio: RUBY_AUDIO_PARAMS,
  gait: RUBY_GAIT_FREQUENCIES,
  palette: RUBY_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: RUBY_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: RUBY_MOVEMENTS.socialChatterRate,
    rampAgility: RUBY_MOVEMENTS.rampAgility
  }
};
