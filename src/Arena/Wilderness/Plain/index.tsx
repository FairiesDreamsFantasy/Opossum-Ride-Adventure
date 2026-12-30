/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Wilderness Biome Module: Plain
 */

import { TallgrassPrairieSubArena } from "./Tallgrass_Prairie";
import { SagebrushSteppeSubArena } from "./Sagebrush_Steppe";
import { GoldenSavannahSubArena } from "./Golden_Savannah";
import { WildflowerMeadowSubArena } from "./Wildflower_Meadow";
import { CoastalMoorlandSubArena } from "./Coastal_Moorland";
import { WindsweptTundraSubArena } from "./Windswept_Tundra";
import { PampasFloodplainSubArena } from "./Pampas_Floodplain";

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
export const PLAIN_ARENA_DESCRIPTION = {
  id: "plain",
  name: "The Prairie Switchgrass Plain",
  shortDescription: "A boundless, open expanse of waving switchgrass, rich prairie loam, and continuous golden breezes.",
  longDescription: "A vast natural grassland featuring sweeping meadows of native switchgrass, wildflowers, and nutrient-dense prairie soil. An uninterrupted sky stretches overhead with steady, warm winds.",
  surfaceType: "deep prairie loam and switchgrass turf",
  footstepSound: "soft turf pad trot",
  reverbProfile: "Vast open prairie absorption",
  colorBase: "#854d0e",
  ambientNoise: "whistling grassland winds and swaying stalks",
  accessibilityInfo: "Flat, smooth prairie turf with minimal structural obstacles. Sound travels freely across open ground."
};

// --- Source: index.tsx ---
export const PlainArena = {
  "id": "plain",
  "name": "The Whispering Switchgrass Fields",
  "description": "A wide open-air prairie where footprints fade rapidly into the rich grassy soil.",
  "surfaceType": "loose switchgrass loam",
  "footstepSound": "dry switchgrass brush",
  "colorBase": "#3f6212",
  "ambientNoise": "sweeping grassland breeze",
  "lightingLevel": 1.0,
  "skyColor": "#0c4a6e",
  "horizonColor": "#38bdf8",
  "frameColor": "#15803d",
  "groundColor": "#3f6212",
  "fireflyColor": "#fde047",
  SubArenas: {
    TallgrassPrairieSubArena,
    SagebrushSteppeSubArena,
    GoldenSavannahSubArena,
    WildflowerMeadowSubArena,
    CoastalMoorlandSubArena,
    WindsweptTundraSubArena,
    PampasFloodplainSubArena
  }
};

export {
  TallgrassPrairieSubArena,
  SagebrushSteppeSubArena,
  GoldenSavannahSubArena,
  WildflowerMeadowSubArena,
  CoastalMoorlandSubArena,
  WindsweptTundraSubArena,
  PampasFloodplainSubArena
};

export default PlainArena;
