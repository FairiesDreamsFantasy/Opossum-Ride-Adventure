/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Crop Sub-Arena Module: Barley_Field
 *
 * --- Embedded Specification (README.md) ---
 * # Barley Field Sub-Arena (`barley_field`)
 *
 * Third Crop Field sub-arena (World 1 Level 21). Amber-gold barley fields with solar monitoring robotics, 36-color flat triangular slate stone paving, and 12-inch Red/Gold/Green triangular edge divider stones.
 */

import { PlaceDefinition } from "../..";

// --- Source: Animations/index.tsx ---
export const BarleyFieldAnimations = {
  id: "barley_field_animations",
  stalkColor: "#ca8a04",
  awnColor: "#fde68a",
  stalkHeightM: 1.0
};

// --- Source: C_Plus_Plus/index.ts ---
export const BarleyFieldCPP = {
  computeAwnAcousticScatter: (density: number): number => Number((density * 0.042).toFixed(4))
};

// --- Source: Description/index.ts ---
export const BARLEY_FIELD_DESCRIPTION = {
  id: "barley_field",
  name: "The Barley Field",
  cropType: "Barley",
  shortDescription: "Sun-warmed barley fields tended ethically with autonomous robotics beside a 36-color triangular slate path.",
  surfaceType: "flat triangular slate stone blocks",
  ambientNoise: "bearded barley spikes brushing gently in sweeping countryside wind"
};

// --- Source: General/index.tsx ---
export const BarleyFieldGeneral: PlaceDefinition = {
  id: "barley_field",
  name: "The Barley Field",
  description:
    "Bearded amber-gold barley fields rippled by clean breezes and guided by autonomous moisture-sensing harvesters along a 36-color triangular slate stone path.",
  longDescription:
    "Broad sunlit plots of bearded barley sway rhythmically on both flanks of a ground-oriented slate trail. Ethical solar-powered harvesters and automated grain counters balance technology with peaceful stewardship, while 12-inch Red, Gold, and Green triangular stones mark the clean border along the 36-color flat triangular slate blocks.",
  accessibilityInfo:
    "Flat triangular slate stone pavers give crisp 1650 Hz Slate acoustic footsteps. 12-inch Red, Gold, and Green triangular divider stones flank both shoulders. Stacked Triangular Stone Fences appear strictly 500m to 2000m apart.",
  surfaceType: "flat triangular slate stone blocks",
  footstepSound: "crisp triangular slate stone clack",
  colorBase: "#D97706",
  ambientNoise: "bearded barley spikes brushing gently in sweeping countryside wind",
  lightingLevel: 1.0,
  pathPattern: "ground",
  hasGroundPath: true,
  groundColor: "#78350f"
};

// --- Source: Sounds/index.tsx ---
export const BarleyFieldSounds = {
  id: "barley_field_sounds",
  surfaceType: "flat triangular slate stone blocks",
  rustleCenterHz: 2350
};

// --- Source: index.tsx ---
export const BarleyFieldSubArena = {
  ...BarleyFieldGeneral
};

export default BarleyFieldSubArena;
