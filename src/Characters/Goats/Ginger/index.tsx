/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Ginger
 *
 * # Ginger — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`ginger_snap`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Doe
 * - **Size Class**: `small` (`8.4 feet` length × `5.5 feet` height × `62 inches` chest × `38 inches` width)
 * - **Appearance**: Orange coat (`#EA580C`), White horns (`#F8FAFC`), Amber eyes (`#FBBF24`)
 * - **Vocal Signature**: `250 Hz` sawtooth fundamental, `0.48 s` duration, `21 Hz` FM vibrato (`0.06` depth).
 * - **Gait Cadence**: `200 ms` responsive pep cadence.
 * - **Role in Opossum Ride Adventure**: Cheerful off-path grazing & ramp-trotting doe cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const GINGER_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 200
};

export const GINGER_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 250,
  duration: 0.48,
  fmRate: 21,
  fmDepth: 0.06,
  oscType: "sawtooth",
  pitchSweepRatio: 0.8
};

export const GINGER_PALETTE: GoatCameoPalette = {
  coatPrimary: "#EA580C",
  coatSecondary: "#C2410C",
  bellyColor: "#FDBA74",
  earOuter: "#C2410C",
  earInner: "#FDE68A",
  hornColorHex: "#F8FAFC",
  hornStyle: "standard",
  eyeColorHex: "#FBBF24",
  hoofColor: "#451A03",
  muzzleColor: "#FED7AA",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const GINGER_DESCRIPTION: GoatCameoDescription = {
  id: "ginger",
  name: "Ginger",
  gender: "female",
  ageClass: "adult",
  color: "Orange",
  hornColor: "White",
  eyeColor: "Amber",
  text: [
    "Ginger is a spunky female with a vibrant orange coat that glows with personality and pep.",
    "She is a great all-rounder for riders who enjoy a mix of speed and technical jumping, utilizing a high-frequency gait that is both responsive and energetic."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const GINGER_DIMENSIONS: GoatCameoDimensions = {
  length: "8.4 feet",
  height: "5.5 feet",
  chest: "62 inches",
  width: "38 inches",
  size: "small",
  lengthMeters: 2.56,
  heightMeters: 1.68,
  widthMeters: 0.97,
  renderScale: 0.94
};

// --- Source: Movements.ts ---
export const GINGER_MOVEMENTS = {
  gait: GINGER_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.68,
  grazingDriftSpeedMps: 0.24,
  grazeFrequencyMultiplier: 1.05,
  socialChatterRate: 1.15,
  rampAgility: 1.25
};

// --- Source: index.ts ---
export const GINGER_CAMEO: GoatCameoProfile = {
  id: GINGER_DESCRIPTION.id,
  name: GINGER_DESCRIPTION.name,
  gender: GINGER_DESCRIPTION.gender,
  ageClass: GINGER_DESCRIPTION.ageClass,
  color: GINGER_DESCRIPTION.color,
  hornColor: GINGER_DESCRIPTION.hornColor,
  eyeColor: GINGER_DESCRIPTION.eyeColor,
  description: GINGER_DESCRIPTION.text,
  cameoOrigin: GINGER_DESCRIPTION.cameoOrigin,
  dimensions: GINGER_DIMENSIONS,
  audio: GINGER_AUDIO_PARAMS,
  gait: GINGER_GAIT_FREQUENCIES,
  palette: GINGER_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: GINGER_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: GINGER_MOVEMENTS.socialChatterRate,
    rampAgility: GINGER_MOVEMENTS.rampAgility
  }
};
