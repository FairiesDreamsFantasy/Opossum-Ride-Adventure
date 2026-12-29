/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Cave Sub-Arena Module: Rainbow_Tile_Cave
 */

// --- Source: Animations/2-D/index.tsx ---
export const RainbowTileCaveAnimation_2_D = {
  type: "2-D",
  active: true
};

// --- Source: Animations/3-D/index.tsx ---
export const RainbowTileCaveAnimation_3_D = {
  type: "3-D",
  active: true
};

// --- Source: Animations/Color_Palette/index.tsx ---
export const RainbowTileCaveAnimation_Color_Palette = {
  type: "Color_Palette",
  active: true
};

// --- Source: Animations/General/index.tsx ---
export const RainbowTileCaveAnimationsGeneral = {
  particleType: "prismatic_tile_reflections",
  lightingSystem: "scientifically calibrated 2000% spread gentle glow"
};

// --- Source: Animations/Geometry/index.tsx ---
export const RainbowTileCaveAnimation_Geometry = {
  type: "Geometry",
  active: true
};

// --- Source: Animations/Pattern_Palette/index.tsx ---
export const RainbowTileCaveAnimation_Pattern_Palette = {
  type: "Pattern_Palette",
  active: true
};

// --- Source: Animations/Pixelations/index.tsx ---
export const RainbowTileCaveAnimation_Pixelations = {
  type: "Pixelations",
  active: true
};

// --- Source: Animations/Polygons/index.tsx ---
export const RainbowTileCaveAnimation_Polygons = {
  type: "Polygons",
  active: true
};

// --- Source: Animations/Texture_Palette/index.tsx ---
export const RainbowTileCaveAnimation_Texture_Palette = {
  type: "Texture_Palette",
  active: true
};

// --- Source: Description/Dimensions/index.tsx ---
export const RAINBOW_TILE_CAVE_DIMENSIONS = {
  lengthFeet: 3000,
  widthFeet: 100,
  ceilingHeightFeet: 60,
  elevatedTrackHeightFeet: 20,
  underpassDepthFeet: 30,
  safetyFenceHeightFeet: 15,
  wallColorsCount: 128,
  laneCount: 3
};

// --- Source: Description/General/index.tsx ---
export const RainbowTileCaveDescriptionGeneral = {
  subArenaName: "Rainbow Tile Cave",
  theme: "Subway-Integrated Prismatic Ceramic Cavern",
  wallColorVarieties: 128,
  surfaceFinish: "Non-slip scientific ceramic glaze"
};

// --- Source: Sounds/General/index.tsx ---
export const RainbowTileCaveSoundsGeneral = {
  acousticType: "High Vault Subway Cavern",
  reverbDecaySeconds: 3.2
};

// --- Source: Sounds/Synthesizer/index.tsx ---
export const RainbowTileCaveSynthesizer = {
  synthesizeCaveAmbience: (ctx: AudioContext, dest: AudioNode) => {
    // Web Audio synthesizer for Rainbow Tile Cave subway and ceramic cavern acoustics
  }
};

// --- Source: Animations/index.tsx ---
export const RAINBOW_TILE_CAVE_ANIMATIONS = {
  gentleCeilingGlow: true,
  rainbowTileGlazeShimmer: true,
  subwayPassPulse: true,
  ambientParticles: "prismatic_tile_reflections"
};

// --- Source: Description/index.tsx ---
export const RAINBOW_TILE_CAVE_DESCRIPTION = "This is a rainbow tile cave that has lights with a gentle glow. The flooring is ceramic tile with random colors of the rainbow that is meaningful, and it has walls with different colors (128 different colors). The ceiling is also arched, and it has vent shafts that are in the ceiling and they\x27re circular. This ultra-scientific cave system isn\x27t just a cave, its also a work of art, and it has serious wonders of engineering. The corners for turning are rounded, the flooring has a non-slip surface, and it has a garden and forests, and even homes built on top. This large artificial cave has a subway system integrated as a way for this metro system to connect with nature. Railway tracks are always beneath the path, or over the path via an elevated structure. For tracks via an elevated structure, the structure is 20 feet high. This cave has a 60 feet high ceiling to accommodate trains. The underpass where a path goes through makes crossing railway tracks unnecessary, and safety fences at the sides of the tracks makes life easier, and it has emergency exits to make handling of emergencies easier. If the tracks are beneath the path (30 feet below); the safety fences are 15 feet high, and you can see the railway. This railway going through the underpass, and the path that is an overpass makes crossing railway tracks unnecessary. Lights via ceiling are bright with a gentle glow, and meaningfully spread out with the power of science by 2000%. Scientists has been studying light, and studying how this cave is lit. What\x27s mentioned earlier via Rasta-Cave arena; the archway is designed with a meaningful design for a starting point. The End of the path resembles a tunnel that leads to the next arena.";

// --- Source: General/index.tsx ---
export class RainbowTileCaveGeneral {
  public static readonly arenaId = "cave_rainbow_tile_cave";
  public static readonly displayName = "Rainbow Tile Cave";
  public static readonly surfaceType = "non-slip rainbow ceramic tile";
  public static readonly footstepSound = "resonant tile footstep";
  public static readonly colorBase = "#c026d3";
  public static readonly hasBGM = false;
  public static readonly ambientNoise = "ambient resonant subway breeze";
}

// --- Source: Sounds/index.tsx ---
export const RAINBOW_TILE_CAVE_SOUNDS = {
  ambientNoise: "ambient resonant subway breeze",
  footstepSound: "resonant tile footstep",
  reverbProfile: "High Vault Subway Ceramic Cavern"
};

// --- Source: index.tsx ---
export const RainbowTileCave = {
  id: "cave_rainbow_tile_cave",
  name: "Rainbow Tile Cave",
  displayName: "Rainbow Tile Cave",
  General: RainbowTileCaveGeneral,
  Description: RAINBOW_TILE_CAVE_DESCRIPTION,
  Dimensions: RAINBOW_TILE_CAVE_DIMENSIONS,
  Animations: RAINBOW_TILE_CAVE_ANIMATIONS,
  Sounds: RAINBOW_TILE_CAVE_SOUNDS,
  surfaceType: "non-slip rainbow ceramic tile",
  footstepSound: "resonant tile footstep",
  colorBase: "#c026d3",
  ambientNoise: "ambient resonant subway breeze",
  hasBGM: false
};

export default RainbowTileCave;
