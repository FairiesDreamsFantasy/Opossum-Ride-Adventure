/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Cave Arena Module: Cave
 */

import { RastaCave } from "./Rasta-Cave";
import { RainbowTileCave } from "./Rainbow_Tile_Cave";

// --- Source: Sounds/Synthesizer/Category/index.tsx ---
export const soundCategory = {};

// --- Source: Animations/2-D/index.tsx ---
export const animations2D = {};

// --- Source: Animations/3-D/index.tsx ---
export const animations3D = {};

// --- Source: Animations/Color_Palette/index.tsx ---
export const paletteAnimations = {};

// --- Source: Animations/Geometry/index.tsx ---
export const geometryAnimations = {};

// --- Source: Animations/Pixelations/index.tsx ---
export const pixelAnimations = {};

// --- Source: Animations/Polygons/index.tsx ---
export const polygonAnimations = {};

// --- Source: Sounds/Synthesizer/index.tsx ---
export const synthesizer = {};

// --- Source: Animations/index.tsx ---
export const animations = {};

// --- Source: Description/index.ts ---
export const CAVE_ARENA_DESCRIPTION = {
  id: "cave",
  name: "The Grotto Cave",
  shortDescription: "A deep natural subterranean cavern surrounded by ancient limestone stalactites and echoing drops.",
  longDescription: "A vast underground cavern network featuring towering limestone formations, subterranean pools, and crystalline mineral veins. The cool air carries a strong, rhythmic water drip resonance throughout the chamber.",
  surfaceType: "wet limestone rock",
  footstepSound: "sharp rock slap echo",
  reverbProfile: "Deep subterranean cavern echo",
  colorBase: "#1e1b4b",
  ambientNoise: "echoing water droplets and low cavern wind",
  accessibilityInfo: "Firm natural stone flooring with occasional moist patches. Echoes provide immediate feedback on proximity to cavern walls."
};

// --- Source: index.tsx ---
export const CaveArena = {
  "id": "cave",
  "name": "The Echoing Mossy Grotto",
  "displayName": "The Echoing Mossy Grotto",
  "description": "A dark, deep cavern with damp stone walls and rich, atmospheric acoustic caves.",
  "surfaceType": "wet limestone cavern floor",
  "footstepSound": "hollow stone clatter",
  "colorBase": "#1e293b",
  "ambientNoise": "ambient deep cave wind",
  "lightingLevel": 0.5,
  "skyColor": "#090d16",
  "horizonColor": "#0f172a",
  "frameColor": "#334155",
  "groundColor": "#0f172a",
  SubArenas: {
    RastaCave,
    RainbowTileCave
  }
};

export { RastaCave, RainbowTileCave };

export default CaveArena;
