/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Freckles
 *
 * # Freckles — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`spotted_leaper`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Doe
 * - **Size Class**: `small` (`8.2 feet` length × `5.4 feet` height × `61 inches` chest × `37 inches` width)
 * - **Appearance**: Spotted coat (`#FEFCE8` cream-white with `#78350F` speckles), Tan horns (`#D97706`), Hazel eyes (`#A16207`)
 * - **Vocal Signature**: `295 Hz` square chirp with `1.15×` upward pitch sweep, `0.32 s` duration, `24 Hz` FM vibrato (`0.09` depth).
 * - **Gait Cadence**: `200 ms` agile high-leaping cadence.
 * - **Role in Opossum Ride Adventure**: Energetic spotted ramp-climber cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const FRECKLES_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 200
};

export const FRECKLES_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 295,
  duration: 0.32,
  fmRate: 24,
  fmDepth: 0.09,
  oscType: "square",
  pitchSweepRatio: 1.15
};

export const FRECKLES_PALETTE: GoatCameoPalette = {
  coatPrimary: "#FEFCE8",
  coatSecondary: "#92400E",
  coatMarkings: "#78350F",
  bellyColor: "#FEF9C3",
  earOuter: "#92400E",
  earInner: "#FBCFE8",
  hornColorHex: "#D97706",
  hornStyle: "standard",
  eyeColorHex: "#A16207",
  hoofColor: "#451A03",
  muzzleColor: "#FDE68A",
  pattern: "spotted"
};

// --- Source: Description.ts ---
export const FRECKLES_DESCRIPTION: GoatCameoDescription = {
  id: "freckles",
  name: "Freckles",
  gender: "female",
  ageClass: "adult",
  color: "Spotted",
  hornColor: "Tan",
  eyeColor: "Hazel",
  text: [
    "Freckles is known for her incredible jumping height and festive spotted coat. She loves to soar high over obstacles with artistic flair.",
    "Her spotted coat makes her easy to track during intense, high-speed maneuvers, while her powerful hindquarters are scientifically adapted for explosive vertical lifts."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const FRECKLES_DIMENSIONS: GoatCameoDimensions = {
  length: "8.2 feet",
  height: "5.4 feet",
  chest: "61 inches",
  width: "37 inches",
  size: "small",
  lengthMeters: 2.50,
  heightMeters: 1.65,
  widthMeters: 0.94,
  renderScale: 0.92
};

// --- Source: Movements.ts ---
export const FRECKLES_MOVEMENTS = {
  gait: FRECKLES_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.72,
  grazingDriftSpeedMps: 0.24,
  grazeFrequencyMultiplier: 1.0,
  socialChatterRate: 1.2,
  rampAgility: 1.4
};

// --- Source: index.ts ---
export const FRECKLES_CAMEO: GoatCameoProfile = {
  id: FRECKLES_DESCRIPTION.id,
  name: FRECKLES_DESCRIPTION.name,
  gender: FRECKLES_DESCRIPTION.gender,
  ageClass: FRECKLES_DESCRIPTION.ageClass,
  color: FRECKLES_DESCRIPTION.color,
  hornColor: FRECKLES_DESCRIPTION.hornColor,
  eyeColor: FRECKLES_DESCRIPTION.eyeColor,
  description: FRECKLES_DESCRIPTION.text,
  cameoOrigin: FRECKLES_DESCRIPTION.cameoOrigin,
  dimensions: FRECKLES_DIMENSIONS,
  audio: FRECKLES_AUDIO_PARAMS,
  gait: FRECKLES_GAIT_FREQUENCIES,
  palette: FRECKLES_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: FRECKLES_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: FRECKLES_MOVEMENTS.socialChatterRate,
    rampAgility: FRECKLES_MOVEMENTS.rampAgility
  }
};
