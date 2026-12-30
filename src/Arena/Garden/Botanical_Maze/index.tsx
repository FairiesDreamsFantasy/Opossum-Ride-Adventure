/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Garden Sub-Arena Module: Botanical_Maze
 */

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

// --- Source: C_Plus_Plus/index.ts ---
export const BotanicalMazeAcousticsCPP = {
  hedgeHeightFeet: 10.0,
  corridorWidthFeet: 4.0,

  computeCorridorReverbDelayMs: (): number => {
    // 4 feet corridor sound bouncing delay calculation
    return Number(((4.0 * 0.3048) / 343.0 * 1000.0).toFixed(2));
  }
};

// --- Source: Description/index.ts ---
export const BOTANICAL_MAZE_DESCRIPTION = {
  id: "botanical_maze",
  name: "The Living Botanical Maze",
  shortDescription: "A sprawling labyrinth formed from dense ten-foot evergreen hedges and damp soil corridors.",
  longDescription: "A complex, biodiverse maze constructed from ten-foot-high mixed-species indigenous hedgerows. The air is cool and smells of damp earth and fresh crushed greenery, with strategic insect hotels integrated into the living walls.",
  surfaceType: "compact loam and damp leaves",
  footstepSound: "soft loam pad step",
  reverbProfile: "Absorptive green corridor",
  colorBase: "#064e3b",
  ambientNoise: "rustling leaves in biodiverse labyrinth breeze",
  accessibilityInfo: "A series of narrow corridors approximately 4 feet wide. High vertical living walls with pioneer lichen colonies create strong acoustic dampening."
};

// --- Source: index.tsx ---
export const BotanicalMazeSubArena = {
  "id": "botanical_maze",
  "name": "The Emerald Labyrinth Maze",
  "description": "A complex, towering hedge maze with tight corners and hidden alcoves, built from dense boxwood and yew.",
  "surfaceType": "compacted dirt and grass",
  "footstepSound": "muffled grass trot"
};
