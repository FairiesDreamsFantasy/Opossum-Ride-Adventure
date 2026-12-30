/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Patches
 *
 * # Patches — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`patchwork_pal`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Doe (Herd Anchor)
 * - **Size Class**: `small` (`8.3 feet` length × `5.4 feet` height × `61 inches` chest × `37 inches` width)
 * - **Appearance**: Tri-color coat (`#FFFBEB` cream, `#92400E` russet brown, `#1F2937` charcoal patches), Cream horns (`#FFF9E3`), Brown eyes (`#78350F`)
 * - **Vocal Signature**: `195 Hz` sawtooth with `0.65×` gentle downward sweep, `0.78 s` duration, `11 Hz` FM vibrato (`0.16` depth).
 * - **Gait Cadence**: `200 ms` steady predictable anchor cadence.
 * - **Role in Opossum Ride Adventure**: The reliable anchor of the off-path herd on *The Goat Farm* (`goat_farm`, World 1 Level 14), frequently accompanied by juvenile goat kids.
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const PATCHES_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 200
};

export const PATCHES_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 195,
  duration: 0.78,
  fmRate: 11,
  fmDepth: 0.16,
  oscType: "sawtooth",
  pitchSweepRatio: 0.65
};

export const PATCHES_PALETTE: GoatCameoPalette = {
  coatPrimary: "#FFFBEB",
  coatSecondary: "#92400E",
  coatMarkings: "#1F2937",
  bellyColor: "#FEF3C7",
  earOuter: "#78350F",
  earInner: "#FBCFE8",
  hornColorHex: "#FFF9E3",
  hornStyle: "standard",
  eyeColorHex: "#78350F",
  hoofColor: "#1E293B",
  muzzleColor: "#FDE68A",
  pattern: "tricolor"
};

// --- Source: Description.ts ---
export const PATCHES_DESCRIPTION: GoatCameoDescription = {
  id: "patches",
  name: "Patches",
  gender: "female",
  ageClass: "adult",
  color: "Tri-color",
  hornColor: "Cream",
  eyeColor: "Brown",
  text: [
    "Patches is a friendly tri-color goat with a design that celebrates variation and artistic contrast.",
    "Riders appreciate her steady temperament and rhythmic, predictable gait when the course gets overwhelming. She is the reliable anchor of any herd."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const PATCHES_DIMENSIONS: GoatCameoDimensions = {
  length: "8.3 feet",
  height: "5.4 feet",
  chest: "61 inches",
  width: "37 inches",
  size: "small",
  lengthMeters: 2.53,
  heightMeters: 1.65,
  widthMeters: 0.94,
  renderScale: 0.93
};

// --- Source: Movements.ts ---
export const PATCHES_MOVEMENTS = {
  gait: PATCHES_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.52,
  grazingDriftSpeedMps: 0.20,
  grazeFrequencyMultiplier: 1.1,
  socialChatterRate: 1.25,
  rampAgility: 1.15
};

// --- Source: index.ts ---
export const PATCHES_CAMEO: GoatCameoProfile = {
  id: PATCHES_DESCRIPTION.id,
  name: PATCHES_DESCRIPTION.name,
  gender: PATCHES_DESCRIPTION.gender,
  ageClass: PATCHES_DESCRIPTION.ageClass,
  color: PATCHES_DESCRIPTION.color,
  hornColor: PATCHES_DESCRIPTION.hornColor,
  eyeColor: PATCHES_DESCRIPTION.eyeColor,
  description: PATCHES_DESCRIPTION.text,
  cameoOrigin: PATCHES_DESCRIPTION.cameoOrigin,
  dimensions: PATCHES_DIMENSIONS,
  audio: PATCHES_AUDIO_PARAMS,
  gait: PATCHES_GAIT_FREQUENCIES,
  palette: PATCHES_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: PATCHES_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: PATCHES_MOVEMENTS.socialChatterRate,
    rampAgility: PATCHES_MOVEMENTS.rampAgility
  }
};
