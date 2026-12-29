/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Crop Sub-Arena Module: Oats_Field
 *
 * --- Embedded Specification (README.md) ---
 * # Oats Field Sub-Arena (`oats_field`)
 *
 * Fifth Crop Field sub-arena (World 1 Level 23). Nodding pale-gold and lime oat fields with autonomous solar harvesting pods, 36-color flat triangular slate stone paving, and 12-inch Red/Gold/Green border divider stones.
 */

import { PlaceDefinition } from "../..";

// --- Source: Animations/index.tsx ---
export const OatsFieldAnimations = {
  id: "oats_field_animations",
  stalkColor: "#84cc16",
  panicleColor: "#fef9c3",
  stalkHeightM: 1.05
};

// --- Source: C_Plus_Plus/index.ts ---
export const OatsFieldCPP = {
  computePanicleShimmerFreq: (windVelocity: number): number => Number((1900 + windVelocity * 55).toFixed(2))
};

// --- Source: Description/index.ts ---
export const OATS_FIELD_DESCRIPTION = {
  id: "oats_field",
  name: "The Oats Field",
  cropType: "Oats",
  shortDescription: "Nodding green-gold oat plots tended ethically with solar farm robotics beside a 36-color triangular slate path.",
  surfaceType: "flat triangular slate stone blocks",
  ambientNoise: "nodding oat panicles swishing musically in rolling countryside wind"
};

// --- Source: General/index.tsx ---
export const OatsFieldGeneral: PlaceDefinition = {
  id: "oats_field",
  name: "The Oats Field",
  description:
    "Breezy expanses of nodding pale-gold oat panicles tended with autonomous electric harvesters along a 36-color triangular slate stone path.",
  longDescription:
    "Spacious oat plots shimmer with delicate nodding spikelets on both sides of the ground-oriented slate stone path. Robotic soil sensors and solar electric combine pods keep field operations sustainable and free from any plantation or slavery practices, while 12-inch Red, Gold, and Green triangular border stones cleanly separate the soil from the 36-color trail.",
  accessibilityInfo:
    "Flat triangular slate stone pavers yield crisp 1650 Hz Slate acoustic footsteps. 12-inch Red, Gold, and Green triangular stones mark both path edges. Stacked Triangular Stone Fences appear between 500m and 2000m apart.",
  surfaceType: "flat triangular slate stone blocks",
  footstepSound: "crisp triangular slate stone clack",
  colorBase: "#84CC16",
  ambientNoise: "nodding oat panicles swishing musically in rolling countryside wind",
  lightingLevel: 1.0,
  pathPattern: "ground",
  hasGroundPath: true,
  groundColor: "#365314"
};

// --- Source: Sounds/index.tsx ---
export const OatsFieldSounds = {
  id: "oats_field_sounds",
  surfaceType: "flat triangular slate stone blocks",
  rustleCenterHz: 2250
};

// --- Source: index.tsx ---
export const OatsFieldSubArena = {
  ...OatsFieldGeneral
};

export default OatsFieldSubArena;
