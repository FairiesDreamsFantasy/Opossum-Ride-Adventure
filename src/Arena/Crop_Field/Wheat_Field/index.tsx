/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Crop Sub-Arena Module: Wheat_Field
 *
 * --- Embedded Specification (README.md) ---
 * # Wheat Field Sub-Arena (`wheat_field`)
 *
 * First Crop Field sub-arena (World 1 Level 19), seamlessly connected from the Cattle Farm (`cattle_farm`). Features sunlit wheat plots, ethical solar robotic harvesters, Slate triangular 36-color paving, 12-inch Red/Gold/Green border stones, and rustling grain wind ambience.
 */

import { PlaceDefinition } from "../..";

// --- Source: Animations/index.tsx ---
export const WheatFieldAnimations = {
  id: "wheat_field_animations",
  stalkColor: "#eab308",
  headColor: "#fef08a",
  stalkHeightM: 1.1
};

// --- Source: C_Plus_Plus/index.ts ---
export const WheatFieldCPP = {
  computeWheatSwayRad: (windSpeed: number, phase: number): number => Number((Math.sin(phase) * Math.min(0.25, windSpeed * 0.02)).toFixed(5))
};

// --- Source: Description/index.ts ---
export const WHEAT_FIELD_DESCRIPTION = {
  id: "wheat_field",
  name: "The Wheat Field",
  cropType: "Wheat",
  shortDescription: "Golden wheat rows tended with ethical autonomous robotics beside a 36-color triangular slate path.",
  surfaceType: "flat triangular slate stone blocks",
  ambientNoise: "golden wheat stalks rustling in warm farmland winds"
};

// --- Source: General/index.tsx ---
export const WheatFieldGeneral: PlaceDefinition = {
  id: "wheat_field",
  name: "The Wheat Field",
  description:
    "Golden sun-ripened wheat plots seamlessly bordering the Cattle Farm, tended with solar robotic harvesters along a 36-color triangular slate stone path.",
  longDescription:
    "Stretching onward from the Cattle Farm, expansive golden wheat fields whisper cleanly across gentle breezes while autonomous solar grain harvesters and moisture drones tend the rows ethically. The ground-level path is paved with flat triangular slate stone blocks in 36 curated colors (including Caramel) and framed by 12-inch Red, Gold, and Green triangular divider stones.",
  accessibilityInfo:
    "Flat triangular slate stone pavers give 1650 Hz Slate acoustic footsteps. 12-inch Red, Gold, and Green triangular stones line both edges. Stacked Triangular Stone Fences appear between 500m and 2000m apart at opossum-jumpable height. Watch for monkeys riding moose, unmounted wild moose, feral pigs, and loose monkeys.",
  surfaceType: "flat triangular slate stone blocks",
  footstepSound: "crisp triangular slate stone clack",
  colorBase: "#EAB308",
  ambientNoise: "golden wheat stalks rustling in warm farmland winds",
  lightingLevel: 1.0,
  pathPattern: "ground",
  hasGroundPath: true,
  groundColor: "#713f12"
};

// --- Source: Sounds/index.tsx ---
export const WheatFieldSounds = {
  id: "wheat_field_sounds",
  surfaceType: "flat triangular slate stone blocks",
  rustleCenterHz: 2100
};

// --- Source: index.tsx ---
export const WheatFieldSubArena = {
  ...WheatFieldGeneral
};

export default WheatFieldSubArena;
