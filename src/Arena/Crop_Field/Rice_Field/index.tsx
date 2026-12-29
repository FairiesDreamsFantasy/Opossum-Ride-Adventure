/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Crop Sub-Arena Module: Rice_Field
 *
 * --- Embedded Specification (README.md) ---
 * # Rice Field Sub-Arena (`rice_field`)
 *
 * Fourth Crop Field sub-arena (World 1 Level 22). Terraced emerald rice paddies with autonomous solar water-level sensors, 36-color flat triangular slate stone paving, and 12-inch Red/Gold/Green triangular edge divider stones.
 */

import { PlaceDefinition } from "../..";

// --- Source: Animations/index.tsx ---
export const RiceFieldAnimations = {
  id: "rice_field_animations",
  stalkColor: "#10b981",
  basinWaterColor: "#0284c7",
  stalkHeightM: 0.9
};

// --- Source: C_Plus_Plus/index.ts ---
export const RiceFieldCPP = {
  computeTerraceFlowLitersSec: (areaSqM: number, pumpDuty: number): number => Number((areaSqM * pumpDuty * 0.0045).toFixed(4))
};

// --- Source: Description/index.ts ---
export const RICE_FIELD_DESCRIPTION = {
  id: "rice_field",
  name: "The Rice Field",
  cropType: "Rice",
  shortDescription: "Irrigated emerald rice paddies managed by autonomous solar water robotics beside a 36-color triangular slate path.",
  surfaceType: "flat triangular slate stone blocks",
  ambientNoise: "emerald rice blades rustling over soft irrigation ripples in gentle wind"
};

// --- Source: General/index.tsx ---
export const RiceFieldGeneral: PlaceDefinition = {
  id: "rice_field",
  name: "The Rice Field",
  description:
    "Lush irrigated terraced rice paddies regulated by solar water-level sensors alongside an elevated-free ground trail of 36-color triangular slate blocks.",
  longDescription:
    "Shimmering terraced rice basins flank both sides of the ground-oriented trail, automated by ethical solar water pumps and hydrologic monitoring drones—never relying on forced labor or plantations. The path stays dry and crisp underfoot with 36-color flat triangular slate stones (including Caramel) bordered by 12-inch Red, Gold, and Green triangular divider stones.",
  accessibilityInfo:
    "Flat triangular slate stone pavers give crisp 1650 Hz Slate acoustic footsteps. 12-inch Red, Gold, and Green triangular stones line both shoulders separating the paddies. Stacked Triangular Stone Fences appear 500m to 2000m apart.",
  surfaceType: "flat triangular slate stone blocks",
  footstepSound: "crisp triangular slate stone clack",
  colorBase: "#10B981",
  ambientNoise: "emerald rice blades rustling over soft irrigation ripples in gentle wind",
  lightingLevel: 1.0,
  pathPattern: "ground",
  hasGroundPath: true,
  groundColor: "#064e3b"
};

// --- Source: Sounds/index.tsx ---
export const RiceFieldSounds = {
  id: "rice_field_sounds",
  surfaceType: "flat triangular slate stone blocks",
  rustleCenterHz: 1850
};

// --- Source: index.tsx ---
export const RiceFieldSubArena = {
  ...RiceFieldGeneral
};

export default RiceFieldSubArena;
