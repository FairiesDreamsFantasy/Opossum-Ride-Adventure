/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Luna
 *
 * # Luna — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`midnight_mist`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Doe
 * - **Size Class**: `small` (`8.6 feet` length × `5.6 feet` height × `63 inches` chest × `39 inches` width)
 * - **Appearance**: Deep Purple coat (`#581C87`), Pearly horns (`#F3E8FF`), Violet eyes (`#A855F7`)
 * - **Vocal Signature**: `270 Hz` sine + `2.0×` triangle harmonic, `0.65 s` duration, `15 Hz` FM vibrato (`0.04` depth).
 * - **Gait Cadence**: `200 ms` quiet, fluid cadence.
 * - **Role in Opossum Ride Adventure**: Gentle soft-voiced off-path pasture cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const LUNA_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 200
};

export const LUNA_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 270,
  duration: 0.65,
  fmRate: 15,
  fmDepth: 0.04,
  oscType: "sine",
  secondOscType: "triangle",
  secondOscFreqRatio: 2.0,
  pitchSweepRatio: 0.8
};

export const LUNA_PALETTE: GoatCameoPalette = {
  coatPrimary: "#581C87",
  coatSecondary: "#3B0764",
  bellyColor: "#7E22CE",
  earOuter: "#3B0764",
  earInner: "#E9D5FF",
  hornColorHex: "#F3E8FF",
  hornStyle: "standard",
  eyeColorHex: "#A855F7",
  hoofColor: "#2E1065",
  muzzleColor: "#6B21A8",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const LUNA_DESCRIPTION: GoatCameoDescription = {
  id: "luna",
  name: "Luna",
  gender: "female",
  ageClass: "adult",
  color: "Deep Purple",
  hornColor: "Pearly",
  eyeColor: "Violet",
  text: [
    "Luna is a mystical-looking goat with a coat that appears to shimmer like midnight mist under a full moon.",
    "She is exceptionally quiet and smooth, making her a favorite for artistic riders who value a silent, fluid motion through the course."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const LUNA_DIMENSIONS: GoatCameoDimensions = {
  length: "8.6 feet",
  height: "5.6 feet",
  chest: "63 inches",
  width: "39 inches",
  size: "small",
  lengthMeters: 2.62,
  heightMeters: 1.71,
  widthMeters: 0.99,
  renderScale: 0.96
};

// --- Source: Movements.ts ---
export const LUNA_MOVEMENTS = {
  gait: LUNA_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.55,
  grazingDriftSpeedMps: 0.18,
  grazeFrequencyMultiplier: 1.0,
  socialChatterRate: 0.8,
  rampAgility: 1.2
};

// --- Source: index.ts ---
export const LUNA_CAMEO: GoatCameoProfile = {
  id: LUNA_DESCRIPTION.id,
  name: LUNA_DESCRIPTION.name,
  gender: LUNA_DESCRIPTION.gender,
  ageClass: LUNA_DESCRIPTION.ageClass,
  color: LUNA_DESCRIPTION.color,
  hornColor: LUNA_DESCRIPTION.hornColor,
  eyeColor: LUNA_DESCRIPTION.eyeColor,
  description: LUNA_DESCRIPTION.text,
  cameoOrigin: LUNA_DESCRIPTION.cameoOrigin,
  dimensions: LUNA_DIMENSIONS,
  audio: LUNA_AUDIO_PARAMS,
  gait: LUNA_GAIT_FREQUENCIES,
  palette: LUNA_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: LUNA_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: LUNA_MOVEMENTS.socialChatterRate,
    rampAgility: LUNA_MOVEMENTS.rampAgility
  }
};
