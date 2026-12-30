/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Crop Field Arena Module: Crop_Field
 */

import { CROP_FIELD_BORDER_TRIANGLE_COLORS, CROP_FIELD_PATH_36_BLOCK_COLORS, TRIANGULAR_SLATE_PATH_SPEC } from "../../System/Building_Blocks/Triangular_Stone_Path";
import { PlaceDefinition } from "..";
import { WheatFieldSubArena } from "./Wheat_Field";
import { CornFieldSubArena } from "./Corn_Field";
import { BarleyFieldSubArena } from "./Barley_Field";
import { RiceFieldSubArena } from "./Rice_Field";
import { OatsFieldSubArena } from "./Oats_Field";
import { SorghumFieldSubArena } from "./Sorghum_Field";
import { RyeFieldSubArena } from "./Rye_Field";
import { MilletFieldSubArena } from "./Millet_Field";
import { BuckwheatFieldSubArena } from "./Buckwheat_Field";
import { QuinoaFieldSubArena } from "./Quinoa_Field";
import { AmaranthFieldSubArena } from "./Amaranth_Field";
import { SpeltFieldSubArena } from "./Spelt_Field";

// --- Source: Animations/2-D/index.tsx ---
export const CropField2DAnimation = {
  id: "crop_field_2d",
  drawTopDownTriangularPattern: true,
  borderStoneSizePx: 6
};

// --- Source: Animations/3-D/index.tsx ---
export const CropField3DAnimation = {
  id: "crop_field_3d",
  drawPerspectiveSlateTriangles: true,
  drawRoboticCropStewards: true,
  preserveSkyGradient: true
};

// --- Source: Animations/Color_Palette/index.tsx ---
export const CropFieldColorPalette = {
  id: "crop_field_color_palette",
  borderStones: CROP_FIELD_BORDER_TRIANGLE_COLORS,
  pathBlocks36: CROP_FIELD_PATH_36_BLOCK_COLORS
};

export { CROP_FIELD_BORDER_TRIANGLE_COLORS, CROP_FIELD_PATH_36_BLOCK_COLORS };

// --- Source: Animations/Geometry/index.tsx ---
export const CropFieldGeometry = {
  id: "crop_field_geometry",
  triangleInteriorAnglesDeg: [60, 60, 60] as const,
  borderStoneSideInches: 12,
  borderStoneSideMeters: 0.3048,
  pathWidthMeters: 12.0,
  fieldOffsetMeters: 8.5,
  fenceHeightMeters: 1.4
};

// --- Source: Animations/Pixelations/index.tsx ---
export const CropFieldPixelations = {
  id: "crop_field_pixelations",
  antiAliasing: true,
  slateGrainContrast: 0.18
};

// --- Source: Animations/Polygons/index.tsx ---
export const CropFieldPolygons = {
  id: "crop_field_polygons",
  paverFacetVertices: 3,
  borderFacetVertices: 3,
  fenceStackTiers: 3
};

// --- Source: Sounds/Synthesizer/index.tsx ---
export const CropFieldSoundSynthesizer = {
  id: "crop_field_sound_synthesizer",
  stalkRustleBandHz: [1400, 3200] as const,
  windSwellPeriodSec: 3.4,
  slateImpactHz: 1650
};

// --- Source: Animations/index.tsx ---
export const CropFieldAnimations = {
  id: "crop_field_animations",
  pathOrientation: "ground" as const,
  stoneGeometry: "flat_triangular_slate" as const,
  borderStoneInches: 12,
  borderColors: CropFieldColorPalette.borderStones,
  pathPalette36: CropFieldColorPalette.pathBlocks36,
  stalkSwayFrequencyHz: 1.35,
  stalkSwayAmplitudeRad: 0.14
};

// --- Source: Description/index.ts ---
export const CROP_FIELD_DESCRIPTION = {
  id: "crop_field",
  name: "Crop Fields",
  connectedFrom: "cattle_farm",
  shortDescription:
    "Functional ethical crop fields connected from the Cattle Farm, paved with 36-color flat triangular slate blocks and bordered by 12-inch Red, Gold, and Green triangular stones.",
  longDescription:
    "A bright agricultural landscape engineered with autonomous solar harvesters and soil-health robotics—completely avoiding plantation exploitation—spanning six distinct crop fields (Wheat, Corn, Barley, Rice, Oats, and Sorghum). Wind ripples steadily through the stalks beside a ground-oriented slate stone path, where stacked Triangular Stone Fences sit 500m to 2000m apart.",
  surfaceType: "flat triangular slate stone blocks",
  footstepSound: "crisp triangular slate stone clack",
  reverbProfile: "Open rural crop plain RT60 ~0.5s with gentle stalk rustle attenuation",
  colorBase: "#C68642",
  ambientNoise: "crops rustling steadily in shifting breezes and quiet solar farm robotics",
  accessibilityInfo:
    "Ground trail bordered by 12-inch Red, Gold, and Green triangular stones. Watch for mounted monkeys on moose, unmounted wild moose, feral pigs, loose unmounted monkeys, and stacked Triangular Stone Fences every 500m to 2000m."
};

// --- Source: General/index.tsx ---
export const CropFieldArenaGeneral: PlaceDefinition = {
  id: "crop_field",
  name: "Crop Fields",
  description:
    "Expansive ethical agricultural crop fields connected seamlessly from the Cattle Farm, traversed on a ground-oriented path paved with 36-color flat triangular slate stone blocks and bordered by 12-inch Red, Gold, and Green triangular divider stones.",
  longDescription:
    "Connected seamlessly beyond the Cattle Farm, these open-air Crop Fields pair flourishing plots of wheat, corn, barley, rice, oats, and sorghum with ethical autonomous robotic farming technology—solar harvesters, precision irrigation booms, and environmental sensor drones—working in harmony with dignified human stewards, completely free of plantation or slavery practices. The ground-level trail is paved with flat triangular slate stone blocks cycling across 36 vibrant colors (including Caramel) and divided cleanly from the rustling crops on both edges by 12-inch triangular stones in Red, Gold, and Green.",
  accessibilityInfo:
    "Ground-oriented trail paved with flat triangular slate stone blocks that produce crisp 1650 Hz Slate acoustic feedback underfoot. Both shoulders feature 12-inch Red, Gold, and Green triangular slate border stones. Stacked Triangular Stone Fences appear strictly between 500 meters and 2,000 meters apart at an opossum-jumpable height. Expect wind-rustling crop stalks alongside monkeys riding moose, unmounted wild moose, feral pigs, and loose roaming monkeys.",
  surfaceType: TRIANGULAR_SLATE_PATH_SPEC.surfaceType,
  footstepSound: "crisp triangular slate stone clack",
  colorBase: "#C68642",
  ambientNoise: "gentle winds rustling sunlit crop stalks and quiet solar harvester hum",
  lightingLevel: 1.0,
  pathPattern: "ground",
  hasGroundPath: true,
  groundColor: "#3f6212"
};

// --- Source: Sounds/index.tsx ---
export const CropFieldSounds = {
  id: "crop_field_sounds",
  name: "Crop Fields Environmental Sound Profile",
  surfaceType: "flat triangular slate stone blocks",
  slateProfileKey: "slate",
  resonantFreqHz: 1650,
  thudFreqHz: 105,
  reverbProfile: "generic",
  ambienceType: "crop_rustle_wind"
};

// --- Source: index.tsx ---
export const CropFieldArena = {
  ...CropFieldArenaGeneral
};

export {
  WheatFieldSubArena,
  CornFieldSubArena,
  BarleyFieldSubArena,
  RiceFieldSubArena,
  OatsFieldSubArena,
  SorghumFieldSubArena,
  RyeFieldSubArena,
  MilletFieldSubArena,
  BuckwheatFieldSubArena,
  QuinoaFieldSubArena,
  AmaranthFieldSubArena,
  SpeltFieldSubArena
};

export { CropFieldAcousticsKernelCPP } from "./C_Plus_Plus";

export { CropFieldStateMachineCSharp } from "./C_Sharp";

export { CropFieldYieldModelPython } from "./Python";

export { CropFieldBufferPoolRust } from "./Rust";

export { CropFieldRaycastWASM } from "./Web_Assembly";
