/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Quicksilver
 *
 * # Quicksilver — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`silver_streak`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Male | **Age Class**: Adult Buck
 * - **Size Class**: `large` (`8.9 feet` length × `5.9 feet` height × `68 inches` chest × `41 inches` width)
 * - **Appearance**: Silver coat (`#CBD5E1`), Silver horns (`#E2E8F0`), Blue eyes (`#3B82F6`)
 * - **Vocal Signature**: `350 Hz` sine chirp with `1.35×` upward sweep, `0.42 s` duration, `32 Hz` shimmer FM (`0.05` depth).
 * - **Gait Cadence**: `450 ms` large-class fast stride interval.
 * - **Role in Opossum Ride Adventure**: Swift silver-coated off-path pasture cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const QUICKSILVER_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 450
};

export const QUICKSILVER_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 350,
  duration: 0.42,
  fmRate: 32,
  fmDepth: 0.05,
  oscType: "sine",
  pitchSweepRatio: 1.35
};

export const QUICKSILVER_PALETTE: GoatCameoPalette = {
  coatPrimary: "#CBD5E1",
  coatSecondary: "#94A3B8",
  bellyColor: "#E2E8F0",
  earOuter: "#94A3B8",
  earInner: "#E2E8F0",
  hornColorHex: "#E2E8F0",
  hornStyle: "standard",
  eyeColorHex: "#3B82F6",
  hoofColor: "#334155",
  muzzleColor: "#CBD5E1",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const QUICKSILVER_DESCRIPTION: GoatCameoDescription = {
  id: "quicksilver",
  name: "Quicksilver",
  gender: "male",
  ageClass: "adult",
  color: "Silver",
  hornColor: "Silver",
  eyeColor: "Blue",
  text: [
    "Quicksilver shimmers in the light like liquid metal. He is one of the fastest large-class goats in existence.",
    "His wide chest provides excellent balance when cornering at high velocities, following a streamlined aerodynamic profile optimized for record-breaking speed."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const QUICKSILVER_DIMENSIONS: GoatCameoDimensions = {
  length: "8.9 feet",
  height: "5.9 feet",
  chest: "68 inches",
  width: "41 inches",
  size: "large",
  lengthMeters: 2.71,
  heightMeters: 1.80,
  widthMeters: 1.04,
  renderScale: 1.06
};

// --- Source: Movements.ts ---
export const QUICKSILVER_MOVEMENTS = {
  gait: QUICKSILVER_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.75,
  grazingDriftSpeedMps: 0.22,
  grazeFrequencyMultiplier: 0.95,
  socialChatterRate: 1.0,
  rampAgility: 1.3
};

// --- Source: index.ts ---
export const QUICKSILVER_CAMEO: GoatCameoProfile = {
  id: QUICKSILVER_DESCRIPTION.id,
  name: QUICKSILVER_DESCRIPTION.name,
  gender: QUICKSILVER_DESCRIPTION.gender,
  ageClass: QUICKSILVER_DESCRIPTION.ageClass,
  color: QUICKSILVER_DESCRIPTION.color,
  hornColor: QUICKSILVER_DESCRIPTION.hornColor,
  eyeColor: QUICKSILVER_DESCRIPTION.eyeColor,
  description: QUICKSILVER_DESCRIPTION.text,
  cameoOrigin: QUICKSILVER_DESCRIPTION.cameoOrigin,
  dimensions: QUICKSILVER_DIMENSIONS,
  audio: QUICKSILVER_AUDIO_PARAMS,
  gait: QUICKSILVER_GAIT_FREQUENCIES,
  palette: QUICKSILVER_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: QUICKSILVER_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: QUICKSILVER_MOVEMENTS.socialChatterRate,
    rampAgility: QUICKSILVER_MOVEMENTS.rampAgility
  }
};
