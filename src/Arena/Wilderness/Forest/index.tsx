/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Wilderness Biome Module: Forest
 */

import { OldGrowthRedwoodSubArena } from "./Old_Growth_Redwood";
import { PineNeedleRidgeSubArena } from "./Pine_Needle_Ridge";
import { MossyRainforestSubArena } from "./Mossy_Rainforest";
import { AutumnMapleHollowSubArena } from "./Autumn_Maple_Hollow";
import { BorealSpruceTaigaSubArena } from "./Boreal_Spruce_Taiga";
import { BambooMistGroveSubArena } from "./Bamboo_Mist_Grove";
import { CypressBayouTrailSubArena } from "./Cypress_Bayou_Trail";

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
export const FOREST_ARENA_DESCRIPTION = {
  id: "forest",
  name: "The Boreal Forest Thicket",
  shortDescription: "A towering evergreen woodland filled with pine needles, mossy trunks, and crisp mountain breezes.",
  longDescription: "A lush, high-altitude woodland of giant pines, redwoods, and birch groves. The forest floor is cushioned with years of fragrant pine needles and soft moss, illuminated by dappled light filtering through the dense canopy.",
  surfaceType: "pine needles and damp woodland mulch",
  footstepSound: "cushioned twig snap step",
  reverbProfile: "Woodland canopy diffusion",
  colorBase: "#065f46",
  ambientNoise: "canopy wind whisper and gentle bird calls",
  accessibilityInfo: "Spongy woodland floor with clear central game trails. Tree trunks provide vertical tactile and acoustic markers."
};

// --- Source: index.tsx ---
export const ForestArena = {
  "id": "forest",
  "name": "The Whispering Birch Forest",
  "description": "A dense, serene birch forest pathway surrounded by towering trees and organic soil.",
  "surfaceType": "dewy mulch and leaves",
  "footstepSound": "soft pine needle crunch",
  "colorBase": "#14532d",
  "ambientNoise": "swarming autumn cricket chorus",
  "lightingLevel": 0.9,
  "skyColor": "#052e16",
  "horizonColor": "#0f766e",
  "frameColor": "#15803d",
  "fireflyColor": "#86efac",
  SubArenas: {
    OldGrowthRedwoodSubArena,
    PineNeedleRidgeSubArena,
    MossyRainforestSubArena,
    AutumnMapleHollowSubArena,
    BorealSpruceTaigaSubArena,
    BambooMistGroveSubArena,
    CypressBayouTrailSubArena
  }
};

export {
  OldGrowthRedwoodSubArena,
  PineNeedleRidgeSubArena,
  MossyRainforestSubArena,
  AutumnMapleHollowSubArena,
  BorealSpruceTaigaSubArena,
  BambooMistGroveSubArena,
  CypressBayouTrailSubArena
};

export default ForestArena;
