/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Snowy
 *
 * # Snowy — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`white_standard`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Doe
 * - **Size Class**: `small` (`8.5 feet` length × `5.5 feet` height × `62 inches` chest × `38 inches` width)
 * - **Appearance**: White coat (`#FFFFFF`), Cream horns (`#FFF9E3`), Amber eyes (`#FBBF24`), pastel pink inner ears (`#FCE4EC`)
 * - **Vocal Signature**: `230 Hz` sawtooth fundamental, `0.55 s` duration, `16 Hz` FM vibrato (`0.04` depth) — calibrated at soft ambient-safe pasture gain.
 * - **Gait Cadence**: `200 ms` nimble step interval (`walk: 1.0`, `trot: 1.5`, `canter: 2.2`, `gallop: 3.0`, `viriable: 1.8`).
 * - **Role in Opossum Ride Adventure**: Friendly off-path social herd cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14), grazing beside pasture kids and trotting over wooden paddock ramps.
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const SNOWY_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 200
};

export const SNOWY_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 230,
  duration: 0.55,
  fmRate: 16,
  fmDepth: 0.04,
  oscType: "sawtooth",
  pitchSweepRatio: 0.8
};

export const SNOWY_PALETTE: GoatCameoPalette = {
  coatPrimary: "#FFFFFF",
  coatSecondary: "#F1F5F9",
  bellyColor: "#F8FAFC",
  earOuter: "#FFFFFF",
  earInner: "#FCE4EC",
  hornColorHex: "#FFF9E3",
  hornStyle: "standard",
  eyeColorHex: "#FBBF24",
  hoofColor: "#334155",
  muzzleColor: "#FDE2E4",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const SNOWY_DESCRIPTION: GoatCameoDescription = {
  id: "snowy",
  name: "Snowy",
  gender: "female",
  ageClass: "adult",
  color: "White",
  hornColor: "Cream",
  eyeColor: "Amber",
  text: [
    "Snowy is a nimble and energetic female goat, a true masterpiece of agility and form. Perfect for riders who value a responsive and exceptionally lively companion through the most complex courses.",
    "Her small stature allows for precision strafing between obstacles with extreme accuracy. Her scientific dimensions follow an optimized small-breed template for high-frequency rhythmic gaiting, following the power of science, not pseudoscience."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const SNOWY_DIMENSIONS: GoatCameoDimensions = {
  length: "8.5 feet",
  height: "5.5 feet",
  chest: "62 inches",
  width: "38 inches",
  size: "small",
  lengthMeters: 2.59,
  heightMeters: 1.68,
  widthMeters: 0.97,
  renderScale: 0.94
};

// --- Source: Movements.ts ---
export const SNOWY_MOVEMENTS = {
  gait: SNOWY_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.65,
  grazingDriftSpeedMps: 0.22,
  grazeFrequencyMultiplier: 1.05,
  socialChatterRate: 1.1,
  rampAgility: 1.2
};

// --- Source: index.ts ---
export const SNOWY_CAMEO: GoatCameoProfile = {
  id: SNOWY_DESCRIPTION.id,
  name: SNOWY_DESCRIPTION.name,
  gender: SNOWY_DESCRIPTION.gender,
  ageClass: SNOWY_DESCRIPTION.ageClass,
  color: SNOWY_DESCRIPTION.color,
  hornColor: SNOWY_DESCRIPTION.hornColor,
  eyeColor: SNOWY_DESCRIPTION.eyeColor,
  description: SNOWY_DESCRIPTION.text,
  cameoOrigin: SNOWY_DESCRIPTION.cameoOrigin,
  dimensions: SNOWY_DIMENSIONS,
  audio: SNOWY_AUDIO_PARAMS,
  gait: SNOWY_GAIT_FREQUENCIES,
  palette: SNOWY_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: SNOWY_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: SNOWY_MOVEMENTS.socialChatterRate,
    rampAgility: SNOWY_MOVEMENTS.rampAgility
  }
};
