/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Wilderness Biome Module: Desert
 */

import { ObsidianErgSubArena } from "./Obsidian_Erg";
import { SaltPanBasinSubArena } from "./Salt_Pan_Basin";
import { RedSandstoneMesaSubArena } from "./Red_Sandstone_Mesa";
import { OasisPalmWadiSubArena } from "./Oasis_Palm_Wadi";
import { QuartzSingingDunesSubArena } from "./Quartz_Singing_Dunes";
import { ChalkBadlandsSubArena } from "./Chalk_Badlands";
import { CanyonArroyoSubArena } from "./Canyon_Arroyo";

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
export const DESERT_ARENA_DESCRIPTION = {
  id: "desert",
  name: "The Crimson Desert Expanse",
  shortDescription: "An expansive arid landscape of shifting crimson sand dunes, sandstone bluffs, and sweeping winds.",
  longDescription: "An expansive arid terrain characterized by warm sunlit dunes, rugged red rock bluffs, and wide horizons. Gentle sirocco winds create rippling sand patterns under a clear open sky.",
  surfaceType: "fine dry sand and sandstone bedrock",
  footstepSound: "soft sand slide step",
  reverbProfile: "Vast open desert absorption",
  colorBase: "#7c2d12",
  ambientNoise: "whistling desert breeze and shifting grain whispers",
  accessibilityInfo: "Soft sand terrain with gradual inclines. Wide open spaces with minimal acoustic boundaries."
};

// --- Source: index.tsx ---
export const DesertArena = {
  "id": "desert",
  "name": "The Crimson Saharan Dunes",
  "description": "A scorching, endless desert landscape with fine drifting sand and monumental dunes.",
  "surfaceType": "fine drifting sand",
  "footstepSound": "soft sand displacement hiss",
  "colorBase": "#92400e",
  "ambientNoise": "howling desert dust storms",
  "lightingLevel": 1.0,
  "skyColor": "#78350f",
  "horizonColor": "#f59e0b",
  "frameColor": "#b45309",
  "groundColor": "#92400e",
  "fireflyColor": "#fef08a",
  SubArenas: {
    ObsidianErgSubArena,
    SaltPanBasinSubArena,
    RedSandstoneMesaSubArena,
    OasisPalmWadiSubArena,
    QuartzSingingDunesSubArena,
    ChalkBadlandsSubArena,
    CanyonArroyoSubArena
  }
};

export {
  ObsidianErgSubArena,
  SaltPanBasinSubArena,
  RedSandstoneMesaSubArena,
  OasisPalmWadiSubArena,
  QuartzSingingDunesSubArena,
  ChalkBadlandsSubArena,
  CanyonArroyoSubArena
};

export default DesertArena;
