/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Wilderness Biome Module: Mountains
 */

import { GlacialIceRidgeSubArena } from "./Glacial_Ice_Ridge";
import { BasaltVolcanicCrestSubArena } from "./Basalt_Volcanic_Crest";
import { AlpineSnowSaddleSubArena } from "./Alpine_Snow_Saddle";
import { SlateSwitchbackPassSubArena } from "./Slate_Switchback_Pass";
import { LimestoneKarstCragSubArena } from "./Limestone_Karst_Crag";
import { TimberlineMeadowSpurSubArena } from "./Timberline_Meadow_Spur";
import { CloudGorgeLedgeSubArena } from "./Cloud_Gorge_Ledge";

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
export const MOUNTAINS_ARENA_DESCRIPTION = {
  id: "mountains",
  name: "The Alpine Mountain Summit",
  shortDescription: "A rugged high-altitude alpine ridge framed by granite crags, scree slopes, and sweeping valley vistas.",
  longDescription: "A high-altitude mountainous landscape of exposed granite cliffs, glacial scree trails, and sub-alpine meadows. Crisp, invigorating mountain air and broad vistas provide a breathtaking sense of elevation.",
  surfaceType: "crushed granite and alpine shale",
  footstepSound: "sharp gravel crunch trot",
  reverbProfile: "High mountain ridge echo",
  colorBase: "#334155",
  ambientNoise: "gusty mountain winds and distant eagle cries",
  accessibilityInfo: "Firm crushed-granite pathway with steep elevation contours. Acoustic reflections from adjacent rock faces help outline trail borders."
};

// --- Source: index.tsx ---
export const MountainsArena = {
  "id": "mountains",
  "name": "The Rugged Granite Scree Peak",
  "description": "High mountain trails surrounded by towering crags and sheer rock cliffs.",
  "surfaceType": "cracked shale and granite scree",
  "footstepSound": "sharp rock slide clicks",
  "colorBase": "#334155",
  "ambientNoise": "howling high altitude wind",
  "lightingLevel": 0.85,
  "skyColor": "#0369a1",
  "horizonColor": "#7dd3fc",
  "frameColor": "#475569",
  "groundColor": "#334155",
  "fireflyColor": "#e2e8f0",
  SubArenas: {
    GlacialIceRidgeSubArena,
    BasaltVolcanicCrestSubArena,
    AlpineSnowSaddleSubArena,
    SlateSwitchbackPassSubArena,
    LimestoneKarstCragSubArena,
    TimberlineMeadowSpurSubArena,
    CloudGorgeLedgeSubArena
  }
};

export {
  GlacialIceRidgeSubArena,
  BasaltVolcanicCrestSubArena,
  AlpineSnowSaddleSubArena,
  SlateSwitchbackPassSubArena,
  LimestoneKarstCragSubArena,
  TimberlineMeadowSpurSubArena,
  CloudGorgeLedgeSubArena
};

export default MountainsArena;
