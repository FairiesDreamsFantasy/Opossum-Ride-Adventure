/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Farm Sub-Arena Module: Sheep_Farm
 */

import { PlaceDefinition } from "../..";

// --- Source: Animations/2-D/index.tsx ---
export const animations2D = {};

// --- Source: Animations/3-D/index.tsx ---
export const animations3D = {};

// --- Source: Animations/Color_Palette/index.tsx ---
export const colorPaletteAnimations = {};

// --- Source: Animations/Geometry/index.tsx ---
export const geometryAnimations = {};

// --- Source: Animations/Pixelations/index.tsx ---
export const pixelationAnimations = {};

// --- Source: Animations/Polygons/index.tsx ---
export const polygonAnimations = {};

// --- Source: Animations/index.tsx ---
export const animations = {};

// --- Source: index.tsx ---
export const SheepFarmSubArena: PlaceDefinition = {
  id: "sheep_farm",
  name: "The Sheep Farm",
  description: "A rolling green pasture with soft meadows where herds of fluffy sheep graze peacefully.",
  longDescription: "You graze past rolling green hills covered in lush clover and soft grass. Flocks of pristine sheep graze in groups under the shade of ancient oaks, filling the air with soft bleats.",
  accessibilityInfo: "Very soft, even loam terrain with dense short grass. Few obstacles, providing a wide open and smooth ride.",
  surfaceType: "lush green grass",
  footstepSound: "soft grass thuds",
  colorBase: "#F9FAF9", // Warm wool-white base
  ambientNoise: "soothing sheep bleat chorus",
  pathElevation: 0,
  pathPattern: "ground",
  hasGroundPath: true
};
