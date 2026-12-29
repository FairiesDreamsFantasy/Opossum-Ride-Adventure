/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Shadow
 *
 * # Shadow — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`charcoal_dweller`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Doe
 * - **Size Class**: `small` (`8.2 feet` length × `5.2 feet` height × `60 inches` chest × `36 inches` width)
 * - **Appearance**: Charcoal coat (`#374151`), Hornless (`None`), Black eyes (`#09090B`)
 * - **Vocal Signature**: `180 Hz` triangle + `2.0×` sawtooth octave, `0.5 s` duration, `28 Hz` FM vibrato (`0.07` depth).
 * - **Gait Cadence**: `200 ms` streamlined step interval.
 * - **Role in Opossum Ride Adventure**: Hornless streamlined off-path pasture cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const SHADOW_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 200
};

export const SHADOW_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 180,
  duration: 0.5,
  fmRate: 28,
  fmDepth: 0.07,
  oscType: "triangle",
  secondOscType: "sawtooth",
  secondOscFreqRatio: 2.0,
  pitchSweepRatio: 0.8
};

export const SHADOW_PALETTE: GoatCameoPalette = {
  coatPrimary: "#374151",
  coatSecondary: "#1F2937",
  bellyColor: "#4B5563",
  earOuter: "#1F2937",
  earInner: "#6B7280",
  hornColorHex: null,
  hornStyle: "none",
  eyeColorHex: "#09090B",
  hoofColor: "#111827",
  muzzleColor: "#1F2937",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const SHADOW_DESCRIPTION: GoatCameoDescription = {
  id: "shadow",
  name: "Shadow",
  gender: "female",
  ageClass: "adult",
  color: "Charcoal",
  hornColor: "None",
  eyeColor: "Black",
  text: [
    "Shadow is a sleek charcoal goat born for the intricate patterns of the city streets. She is exceptionally fast and possesses a streamlined profile for urban navigation.",
    "Without horns, she presents a minimal aerodynamic drag, allowing her to dash through urban obstacles with unmatched velocity. Ideally suited for Cyber City levels where every inch of precision is a work of art."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const SHADOW_DIMENSIONS: GoatCameoDimensions = {
  length: "8.2 feet",
  height: "5.2 feet",
  chest: "60 inches",
  width: "36 inches",
  size: "small",
  lengthMeters: 2.50,
  heightMeters: 1.58,
  widthMeters: 0.91,
  renderScale: 0.90
};

// --- Source: Movements.ts ---
export const SHADOW_MOVEMENTS = {
  gait: SHADOW_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.85,
  grazingDriftSpeedMps: 0.25,
  grazeFrequencyMultiplier: 1.0,
  socialChatterRate: 0.95,
  rampAgility: 1.25
};

// --- Source: index.ts ---
export const SHADOW_CAMEO: GoatCameoProfile = {
  id: SHADOW_DESCRIPTION.id,
  name: SHADOW_DESCRIPTION.name,
  gender: SHADOW_DESCRIPTION.gender,
  ageClass: SHADOW_DESCRIPTION.ageClass,
  color: SHADOW_DESCRIPTION.color,
  hornColor: SHADOW_DESCRIPTION.hornColor,
  eyeColor: SHADOW_DESCRIPTION.eyeColor,
  description: SHADOW_DESCRIPTION.text,
  cameoOrigin: SHADOW_DESCRIPTION.cameoOrigin,
  dimensions: SHADOW_DIMENSIONS,
  audio: SHADOW_AUDIO_PARAMS,
  gait: SHADOW_GAIT_FREQUENCIES,
  palette: SHADOW_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: SHADOW_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: SHADOW_MOVEMENTS.socialChatterRate,
    rampAgility: SHADOW_MOVEMENTS.rampAgility
  }
};
