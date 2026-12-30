/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Farm Sub-Arena Module: Duck_Farm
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
export const DuckFarmSubArena: PlaceDefinition = {
  id: "duck_farm",
  name: "The Duck Farm",
  description: "A serene wetland sub-arena centered around a peaceful pond where ducks and ducklings splash.",
  longDescription: "You are traversing a marshy, damp field surrounding a wide, clear duck pond. Numerous wooden nesting boxes dot the shoreline as ducks glide across the water and waddle along the banks.",
  accessibilityInfo: "Soft, damp, mud-and-grass terrain near water edges. Slabs of stone form a rustic path around the main pond.",
  surfaceType: "damp mud and stones",
  footstepSound: "squishy mud splash",
  colorBase: "#38BDF8", // Cyan sky blue base
  ambientNoise: "splashing water and soft quacks",
  pathElevation: 25,
  hasChainLinkBarriers: true,
  barrierGlassRatio: 0.5,
  hasArchesBeneath: true,
  pathPattern: "mixed",
  hasGroundPath: true
};
