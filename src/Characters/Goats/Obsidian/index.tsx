/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Goat Cameo Module: Obsidian
 *
 * # Obsidian — Caprine Cameo Profile
 *
 * - **Origin**: *Goat Ride Adventure* (`black_knight`) — Fairies Dreams & Fantasy Arcade
 * - **Gender**: Male | **Age Class**: Adult Buck
 * - **Size Class**: `large` (`9.2 feet` length × `6.1 feet` height × `72 inches` chest × `43 inches` width)
 * - **Appearance**: Jet Black coat (`#111827`), Obsidian horns (`#1E1B4B`), Dark Red eyes (`#991B1B`)
 * - **Vocal Signature**: `110 Hz` sawtooth + `3.0×` square layer, `0.75 s` duration, `13 Hz` FM vibrato (`0.09` depth), `750 Hz` peaking filter (`Q = 8`).
 * - **Gait Cadence**: `450 ms` muscular propulsion interval.
 * - **Role in Opossum Ride Adventure**: Steady dark-coated off-path pasture buck cameo on *The Goat Farm* (`goat_farm`, World 1 Level 14).
 */

import { GoatCameoAudioParams, GoatCameoDescription, GoatCameoDimensions, GoatCameoGait, GoatCameoPalette, GoatCameoProfile } from "../types";

// --- Source: Animations.ts ---
export const OBSIDIAN_GAIT_FREQUENCIES: GoatCameoGait = {
  walk: 1.0,
  trot: 1.5,
  canter: 2.2,
  gallop: 3.0,
  viriable: 1.8,
  interval: 450
};

export const OBSIDIAN_AUDIO_PARAMS: GoatCameoAudioParams = {
  baseFreq: 110,
  duration: 0.75,
  fmRate: 13,
  fmDepth: 0.09,
  oscType: "sawtooth",
  secondOscType: "square",
  secondOscFreqRatio: 3.0,
  filterFreq: 750,
  filterType: "peaking",
  filterQ: 8,
  pitchSweepRatio: 0.8
};

export const OBSIDIAN_PALETTE: GoatCameoPalette = {
  coatPrimary: "#111827",
  coatSecondary: "#030712",
  bellyColor: "#1F2937",
  earOuter: "#030712",
  earInner: "#374151",
  hornColorHex: "#1E1B4B",
  hornStyle: "curved_ram",
  eyeColorHex: "#991B1B",
  hoofColor: "#000000",
  muzzleColor: "#111827",
  pattern: "solid"
};

// --- Source: Description.ts ---
export const OBSIDIAN_DESCRIPTION: GoatCameoDescription = {
  id: "obsidian",
  name: "Obsidian",
  gender: "male",
  ageClass: "adult",
  color: "Jet Black",
  hornColor: "Obsidian",
  eyeColor: "Dark Red",
  text: [
    "Obsidian is an intimidating, powerful male goat with a jet-black coat and sharp, obsidian-colored horns. He radiates intensity and speed.",
    "He is built for aggressive propulsion, maintaining a steady pace through the most overwhelming environments. His muscular density and heavy-set frame provide unmatched kinetic momentum."
  ],
  cameoOrigin: "Goat Ride Adventure (Fairies Dreams & Fantasy Arcade)"
};

// --- Source: Dimensions.ts ---
export const OBSIDIAN_DIMENSIONS: GoatCameoDimensions = {
  length: "9.2 feet",
  height: "6.1 feet",
  chest: "72 inches",
  width: "43 inches",
  size: "large",
  lengthMeters: 2.80,
  heightMeters: 1.86,
  widthMeters: 1.09,
  renderScale: 1.09
};

// --- Source: Movements.ts ---
export const OBSIDIAN_MOVEMENTS = {
  gait: OBSIDIAN_GAIT_FREQUENCIES,
  pastureTrotSpeedMps: 1.42,
  grazingDriftSpeedMps: 0.19,
  grazeFrequencyMultiplier: 0.95,
  socialChatterRate: 0.85,
  rampAgility: 1.25
};

// --- Source: index.ts ---
export const OBSIDIAN_CAMEO: GoatCameoProfile = {
  id: OBSIDIAN_DESCRIPTION.id,
  name: OBSIDIAN_DESCRIPTION.name,
  gender: OBSIDIAN_DESCRIPTION.gender,
  ageClass: OBSIDIAN_DESCRIPTION.ageClass,
  color: OBSIDIAN_DESCRIPTION.color,
  hornColor: OBSIDIAN_DESCRIPTION.hornColor,
  eyeColor: OBSIDIAN_DESCRIPTION.eyeColor,
  description: OBSIDIAN_DESCRIPTION.text,
  cameoOrigin: OBSIDIAN_DESCRIPTION.cameoOrigin,
  dimensions: OBSIDIAN_DIMENSIONS,
  audio: OBSIDIAN_AUDIO_PARAMS,
  gait: OBSIDIAN_GAIT_FREQUENCIES,
  palette: OBSIDIAN_PALETTE,
  grazePreference: {
    grazeFrequencyMultiplier: OBSIDIAN_MOVEMENTS.grazeFrequencyMultiplier,
    socialChatterRate: OBSIDIAN_MOVEMENTS.socialChatterRate,
    rampAgility: OBSIDIAN_MOVEMENTS.rampAgility
  }
};
