/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Alpine
 *
 * # Alpine — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`alpine_spirit`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Female | **Age Class**: Adult Doe
 * - **Size Class**: `large` (`8.8 feet` length × `5.7 feet` height × `64 inches` chest × `39 inches` width)
 * - **Appearance**: White/Grey two-tone coat (`#F8FAFC` / `#64748B`), Curved Black horns (`#1E293B`), Ice Blue eyes (`#7DD3FC`)
 * - **Vocal Signature**: `240 Hz` sawtooth with `0.72×` sweep, `0.90 s` duration, `14 Hz` FM vibrato (`0.06` depth).
 * - **Gait Cadence**: `450 ms` sure-footed climber cadence.
 * - **Role in Opossum Ride Adventure**: Expert rocky-knoll & wooden-ramp climber cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const ALPINE_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 450
};

export const ALPINE_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 240,
  duration: 0.9,
  fmRate: 14,
  fmDepth: 0.06,
  oscType: "sawtooth",
  pitchSweepRatio: 0.72
};

export const ALPINE_PALETTE: GoatCameoPalette = {
  coatPrimary: "#F8FAFC",
  coatSecondary: "#64748B",
  coatMarkings: "#475569",
  bellyColor: "#E2E8F0",
  earOuter: "#475569",
  earInner: "#E2E8F0",
  hornColorHex: "#1E293B",
  hornStyle: "curved_ram",
  eyeColorHex: "#7DD3FC",
  hoofColor: "#0F172A",
  muzzleColor: "#94A3B8",
  pattern: "bicolor_alpine"
};

// --- Source: Description.ts ---
export const ALPINE_DESCRIPTION: GoatCameoDescription = {
  id: "alpine",
  name: "Alpine",
  gender: "female",
  ageClass: "adult",
  color: "White/Grey",
  hornColor: "Curved Black",
  eyeColor: "Ice Blue",
  text: [
    "Alpine is a specialist in cave and high-altitude mountain environments. She has incredible grip and sensory awareness.",
    "Her curved horns and ice-blue eyes give her a striking, scientific appearance, matched by a low center of gravity for maximum stability on slippery surfaces."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const ALPINE_DIMENSIONS: GoatCameoDimensions = {
  length: "8.8 feet",
  height: "5.7 feet",
  chest: "64 inches",
  width: "39 inches",
  size: "large",
  lengthMeters: 2.68,
  heightMeters: 1.74,
  widthMeters: 0.99,
  renderScale: 1.03
};

// --- Source: Movements.ts ---
export const ALPINE_MOVEMENTS = {
  gait: ALPINE_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.50,
  grazingDriftSpeedMps: 0.21,
  grazeFrequencyMultiplier: 1.0,
  socialChatterRate: 0.95,
  rampAgility: 1.45
};

// --- Source: index.ts ---
export const ALPINE_CAMEO: GoatCameoProfile = {
  id: ALPINE_DESCRIPTION.id,
  name: ALPINE_DESCRIPTION.name,
  gender: ALPINE_DESCRIPTION.gender,
  ageClass: ALPINE_DESCRIPTION.ageClass,
  color: ALPINE_DESCRIPTION.color,
  hornColor: ALPINE_DESCRIPTION.hornColor,
  eyeColor: ALPINE_DESCRIPTION.eyeColor,
  description: ALPINE_DESCRIPTION.text,
  cameoOrigin: ALPINE_DESCRIPTION.cameoOrigin,
  dimensions: ALPINE_DIMENSIONS,
  audio: ALPINE_AUDIO_PARAMS,
  gait: ALPINE_GAIT_FREQUENCIES,
  palette: ALPINE_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: ALPINE_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: ALPINE_MOVEMENTS.socialChatterRate,
    rampAgility: ALPINE_MOVEMENTS.rampAgility
  }
};
