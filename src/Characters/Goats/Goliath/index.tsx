/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Goliath
 *
 * # Goliath — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`brown_giant`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Male | **Age Class**: Adult Giant Buck
 * - **Size Class**: `largest` (`12 feet` length × `8.5 feet` height × `90 inches` chest × `55 inches` width)
 * - **Appearance**: Brown coat (`#78350F`), Ivory horns (`#FFFBEB`), Green eyes (`#22C55E`)
 * - **Vocal Signature**: Deep `85 Hz` sawtooth + `0.5×` sub-octave sine, `1.3 s` duration, `7 Hz` FM vibrato (`0.15` depth), `180 Hz` lowpass resonance — softly attenuated so his deep bass hum remains warm and non-intrusive.
 * - **Gait Cadence**: Heavy `500 ms` rhythmic interval.
 * - **Role in Opossum Ride Adventure**: Gentle giant pasture cameo grazing calmly off-path on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const GOLIATH_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 500
};

export const GOLIATH_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 85,
  duration: 1.3,
  fmRate: 7,
  fmDepth: 0.15,
  oscType: "sawtooth",
  secondOscType: "sine",
  secondOscFreqRatio: 0.5,
  filterFreq: 180,
  filterType: "lowpass",
  pitchSweepRatio: 0.8
};

export const GOLIATH_PALETTE: GoatCameoPalette = {
  coatPrimary: "#78350F",
  coatSecondary: "#451A03",
  bellyColor: "#92400E",
  earOuter: "#451A03",
  earInner: "#B45309",
  hornColorHex: "#FFFBEB",
  hornStyle: "curved_ram",
  eyeColorHex: "#22C55E",
  hoofColor: "#1C1917",
  muzzleColor: "#451A03",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const GOLIATH_DESCRIPTION: GoatCameoDescription = {
  id: "goliath",
  name: "Goliath",
  gender: "male",
  ageClass: "adult",
  color: "Brown",
  hornColor: "Ivory",
  eyeColor: "Green",
  text: [
    "Goliath is the largest goat in the stables, a literal giant among his kin and a pinnacle of power. Riding him provides a commanding, high-altitude perspective of the world.",
    "While his gallop follows slow, heavy 500ms rhythmic intervals, his massive frame can push through obstacles that would stop others cold. He is the ultimate choice for those who value momentum over speed."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const GOLIATH_DIMENSIONS: GoatCameoDimensions = {
  length: "12 feet",
  height: "8.5 feet",
  chest: "90 inches",
  width: "55 inches",
  size: "largest",
  lengthMeters: 3.66,
  heightMeters: 2.59,
  widthMeters: 1.40,
  renderScale: 1.42
};

// --- Source: Movements.ts ---
export const GOLIATH_MOVEMENTS = {
  gait: GOLIATH_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.15,
  grazingDriftSpeedMps: 0.16,
  grazeFrequencyMultiplier: 1.15,
  socialChatterRate: 0.75,
  rampAgility: 0.95
};

// --- Source: index.ts ---
export const GOLIATH_CAMEO: GoatCameoProfile = {
  id: GOLIATH_DESCRIPTION.id,
  name: GOLIATH_DESCRIPTION.name,
  gender: GOLIATH_DESCRIPTION.gender,
  ageClass: GOLIATH_DESCRIPTION.ageClass,
  color: GOLIATH_DESCRIPTION.color,
  hornColor: GOLIATH_DESCRIPTION.hornColor,
  eyeColor: GOLIATH_DESCRIPTION.eyeColor,
  description: GOLIATH_DESCRIPTION.text,
  cameoOrigin: GOLIATH_DESCRIPTION.cameoOrigin,
  dimensions: GOLIATH_DIMENSIONS,
  audio: GOLIATH_AUDIO_PARAMS,
  gait: GOLIATH_GAIT_FREQUENCIES,
  palette: GOLIATH_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: GOLIATH_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: GOLIATH_MOVEMENTS.socialChatterRate,
    rampAgility: GOLIATH_MOVEMENTS.rampAgility
  }
};
