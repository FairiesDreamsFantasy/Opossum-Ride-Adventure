/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Crop Sub-Arena Module: Sorghum_Field
 *
 * --- Embedded Specification (README.md) ---
 * # Sorghum Field Sub-Arena (`sorghum_field`)
 *
 * Sixth Crop Field sub-arena (World 1 Level 24). Crimson-headed sorghum rows managed with autonomous solar agricultural robots, 36-color flat triangular slate stone paving, and 12-inch Red/Gold/Green triangular edge divider stones.
 */

import { PlaceDefinition } from "../..";

// --- Source: Animations/index.tsx ---
export const SorghumFieldAnimations = {
  id: "sorghum_field_animations",
  stalkColor: "#15803d",
  grainHeadColor: "#c2410c",
  stalkHeightM: 1.75
};

// --- Source: C_Plus_Plus/index.ts ---
export const SorghumFieldCPP = {
  computePlumeDragCoeff: (stalkHeightM: number): number => Number((0.85 + stalkHeightM * 0.12).toFixed(4))
};

// --- Source: Description/index.ts ---
export const SORGHUM_FIELD_DESCRIPTION = {
  id: "sorghum_field",
  name: "The Sorghum Field",
  cropType: "Sorghum",
  shortDescription: "Crimson sorghum grain rows tended ethically with solar farm robotics beside a 36-color triangular slate path.",
  surfaceType: "flat triangular slate stone blocks",
  ambientNoise: "rich crimson sorghum plumes rustling in steady warm gusts"
};

// --- Source: General/index.tsx ---
export const SorghumFieldGeneral: PlaceDefinition = {
  id: "sorghum_field",
  name: "The Sorghum Field",
  description:
    "Crimson-plumed sorghum grain fields cared for by autonomous solar field bots along a 36-color triangular slate stone path.",
  longDescription:
    "Vibrant deep-crimson sorghum grain heads tower gracefully alongside wide leafy stalks on either flank of the ground-oriented trail. Ethical robotic harvesters and automated soil-moisture relays keep cultivation humane and modern, with 12-inch Red, Gold, and Green triangular divider stones framing the 36-color flat triangular slate stone paving.",
  accessibilityInfo:
    "Flat triangular slate stone pavers give crisp 1650 Hz Slate acoustic footsteps. 12-inch Red, Gold, and Green triangular stones line both path edges. Stacked Triangular Stone Fences appear between 500m and 2000m apart.",
  surfaceType: "flat triangular slate stone blocks",
  footstepSound: "crisp triangular slate stone clack",
  colorBase: "#EA580C",
  ambientNoise: "rich crimson sorghum plumes rustling in steady warm gusts",
  lightingLevel: 1.0,
  pathPattern: "ground",
  hasGroundPath: true,
  groundColor: "#451a03"
};

// --- Source: Sounds/index.tsx ---
export const SorghumFieldSounds = {
  id: "sorghum_field_sounds",
  surfaceType: "flat triangular slate stone blocks",
  rustleCenterHz: 1750
};

// --- Source: index.tsx ---
export const SorghumFieldSubArena = {
  ...SorghumFieldGeneral
};

export default SorghumFieldSubArena;
