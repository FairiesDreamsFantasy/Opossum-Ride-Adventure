/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Crop Sub-Arena Module: Corn_Field
 *
 * --- Embedded Specification (README.md) ---
 * # Corn Field Sub-Arena (`corn_field`)
 *
 * Second Crop Field sub-arena (World 1 Level 20). Tall rustling sweet corn rows paired with autonomous solar crop robotics, 36-color triangular slate stone paving, and 12-inch Red/Gold/Green border divider stones.
 */

import { PlaceDefinition } from "../..";

// --- Source: Animations/index.tsx ---
export const CornFieldAnimations = {
  id: "corn_field_animations",
  stalkColor: "#15803d",
  earColor: "#facc15",
  stalkHeightM: 2.2
};

// --- Source: C_Plus_Plus/index.ts ---
export const CornFieldCPP = {
  computeLeafFlutterHz: (windSpeed: number): number => Number((1.2 + windSpeed * 0.18).toFixed(4))
};

// --- Source: Description/index.ts ---
export const CORN_FIELD_DESCRIPTION = {
  id: "corn_field",
  name: "The Corn Field",
  cropType: "Corn",
  shortDescription: "Tall sunlit corn rows tended with autonomous electric agricultural robotics beside a 36-color triangular slate path.",
  surfaceType: "flat triangular slate stone blocks",
  ambientNoise: "tall broad corn leaves rustling briskly in open winds"
};

// --- Source: General/index.tsx ---
export const CornFieldGeneral: PlaceDefinition = {
  id: "corn_field",
  name: "The Corn Field",
  description:
    "Tall rustling rows of vibrant green sweet corn tended by autonomous solar crop-monitoring rovers along a 36-color triangular slate stone path.",
  longDescription:
    "Expansive rows of tall leafy corn stand symmetrically on either side of the ground-level trail, with autonomous electric weeding and irrigation robotics gliding quietly between furrows. The trail is paved with flat triangular slate stone blocks in 36 curated colors (including Caramel) and separated cleanly by 12-inch Red, Gold, and Green triangular divider stones.",
  accessibilityInfo:
    "Flat triangular slate stone pavers give crisp 1650 Hz Slate acoustic footsteps. 12-inch Red, Gold, and Green triangular border stones divide the corn rows from the path. Stacked Triangular Stone Fences appear between 500m and 2000m apart.",
  surfaceType: "flat triangular slate stone blocks",
  footstepSound: "crisp triangular slate stone clack",
  colorBase: "#16A34A",
  ambientNoise: "tall broad corn leaves rustling briskly in open winds",
  lightingLevel: 1.0,
  pathPattern: "ground",
  hasGroundPath: true,
  groundColor: "#14532d"
};

// --- Source: Sounds/index.tsx ---
export const CornFieldSounds = {
  id: "corn_field_sounds",
  surfaceType: "flat triangular slate stone blocks",
  rustleCenterHz: 1650
};

// --- Source: index.tsx ---
export const CornFieldSubArena = {
  ...CornFieldGeneral
};

export default CornFieldSubArena;
