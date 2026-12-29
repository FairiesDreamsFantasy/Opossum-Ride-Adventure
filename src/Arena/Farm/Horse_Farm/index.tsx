/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Farm Sub-Arena Module: Horse_Farm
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
export const HorseFarmSubArena: PlaceDefinition = {
  id: "horse_farm",
  name: "The Horse Farm",
  description: "A picturesque equestrian paddock with white fences and training loops where horses graze and run.",
  longDescription: "You are riding through a beautifully manicured pasture with elegant split-rail fences and professional training loops. Majestic horses run gracefully along the perimeter.",
  accessibilityInfo: "The terrain is rich loam soil and soft pasture grass. Split-rail fences line the main track.",
  surfaceType: "pasture loam and dirt",
  footstepSound: "hollow hoof gallop",
  colorBase: "#DDB892", // Equestrian tan
  ambientNoise: "gentle nickering and soft wind breeze",
  pathElevation: 25,
  hasChainLinkBarriers: true,
  barrierGlassRatio: 0.5,
  hasArchesBeneath: true,
  pathPattern: "elevated"
};
