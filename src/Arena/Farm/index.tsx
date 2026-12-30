/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Farm Arena Module: Farm
 */

import { ChickenFarmSubArena } from "./Chicken_Farm";
import { GoatFarmSubArena } from "./Goat_Farm";
import { SheepFarmSubArena } from "./Sheep_Farm";
import { DuckFarmSubArena } from "./Duck_Farm";
import { GooseFarmSubArena } from "./Goose_Farm";
import { CattleFarmSubArena } from "./Cattle_Farm";
import { HorseFarmSubArena } from "./Horse_Farm";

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

// --- Source: Description/index.ts ---
export const FARM_ARENA_DESCRIPTION = {
  id: "farm",
  name: "The Sanctuary Homestead Farm",
  shortDescription: "A flourishing pastoral homestead featuring grassy pastures, animal paddocks, wooden barns, and straw pathways.",
  longDescription: "A peaceful, sustainable community farm containing fenced pastures for chickens, goats, sheep, ducks, geese, and cattle. The aroma of sweet meadow hay, clean timber barns, and fresh clover fills the air.",
  surfaceType: "pasture turf and packed straw lanes",
  footstepSound: "soft hay crunch and soil pad",
  reverbProfile: "Open pastoral farmstead",
  colorBase: "#4d7c0f",
  ambientNoise: "pastoral breeze with distant friendly animal calls",
  accessibilityInfo: "Flat pasture pathways and wooden paddock fences that serve as dependable continuous guidance boundaries."
};

// --- Source: index.tsx ---
export const FarmArena = {
  id: "farm",
  name: "The Grand Valley Farm",
  description: "A sprawling agricultural haven comprising dedicated pastures and yards for chickens, goats, sheep, ducks, geese, cattle, and horses.",
  surfaceType: "loam and pasture grass",
  footstepSound: "soft pasture trot",
  colorBase: "#78350F", // Brown base
  ambientNoise: "pastoral animal chatter and breeze",
  lightingLevel: 1.0,
  skyColor: "#0284c7",
  horizonColor: "#bae6fd",
  frameColor: "#92400e",
  groundColor: "#451a03",
  fireflyColor: "#fef08a"
};

export {
  ChickenFarmSubArena,
  GoatFarmSubArena,
  SheepFarmSubArena,
  DuckFarmSubArena,
  GooseFarmSubArena,
  CattleFarmSubArena,
  HorseFarmSubArena
};
