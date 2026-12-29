/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Cave Sub-Arena Module: Rasta-Cave
 */

// --- Source: Animations/2-D/index.tsx ---
export const RastaCaveAnimation_2_D = {
  type: "2-D",
  active: true
};

// --- Source: Animations/3-D/index.tsx ---
export const RastaCaveAnimation_3_D = {
  type: "3-D",
  active: true
};

// --- Source: Animations/Color_Palette/index.tsx ---
export const RastaCaveAnimation_Color_Palette = {
  type: "Color_Palette",
  active: true
};

// --- Source: Animations/General/index.tsx ---
export const RastaCaveAnimationsGeneral = {
  particleType: "emerald_sphere_sparks",
  ambientLighting: "warm emerald and gold shimmer"
};

// --- Source: Animations/Geometry/index.tsx ---
export const RastaCaveAnimation_Geometry = {
  type: "Geometry",
  active: true
};

// --- Source: Animations/Pattern_Palette/index.tsx ---
export const RastaCaveAnimation_Pattern_Palette = {
  type: "Pattern_Palette",
  active: true
};

// --- Source: Animations/Pixelations/index.tsx ---
export const RastaCaveAnimation_Pixelations = {
  type: "Pixelations",
  active: true
};

// --- Source: Animations/Polygons/index.tsx ---
export const RastaCaveAnimation_Polygons = {
  type: "Polygons",
  active: true
};

// --- Source: Animations/Texture_Palette/index.tsx ---
export const RastaCaveAnimation_Texture_Palette = {
  type: "Texture_Palette",
  active: true
};

// --- Source: Description/Dimensions/index.tsx ---
export const RASTA_CAVE_DIMENSIONS = {
  lengthFeet: 2500,
  widthFeet: 80,
  ceilingHeightFeet: 30,
  pillarSpacingFeet: 40,
  bridgeHeightAboveHighwayFeet: 30,
  bridgeBarrierHeightFeet: 6,
  laneCount: 3
};

// --- Source: Description/General/index.tsx ---
export const RastaCaveDescriptionGeneral = {
  subArenaName: "Rasta-Cave",
  theme: "Rastafari Sanctuary & Natural Stone Grotto",
  historicalEra: "Post-Babylonian Renaissance",
  foliageColors: ["Red", "Gold", "Green"]
};

// --- Source: Sounds/General/index.tsx ---
export const RastaCaveSoundsGeneral = {
  acousticType: "Arched Stone Vault",
  reverbDecaySeconds: 2.8
};

// --- Source: Sounds/Synthesizer/index.tsx ---
export const RastaCaveSynthesizer = {
  synthesizeCaveAmbience: (ctx: AudioContext, dest: AudioNode) => {
    // Web Audio synthesizer for Rasta-Cave acoustic atmospheric wind
  }
};

// --- Source: Animations/index.tsx ---
export const RASTA_CAVE_ANIMATIONS = {
  emeraldGlow: true,
  goldRubyReflections: true,
  foliageGentleSway: true,
  ambientParticles: "emerald_sphere_sparks"
};

// --- Source: Description/index.tsx ---
export const RASTA_CAVE_DESCRIPTION = "This is a Rasta cave with carvings that are works of art, and this is a specially-built artificial cave that has venting shafts via ceiling for air to be provided, high ceilings of 30 feet, pillars line the sides with a meaningful design, glossy walls with a meaningful shine, plants with a mix of red gold and green. The ground is specially maintained as a way to add nature that is meaningful with solid rocks as bricks, and turns for paths are rounded. The cave like this does have a forest planted above to give it more of a artistic look, and blend in with nature. Glowing emerald spheres inside these cave walls gently light up the cave. Gold diamonds shine in this cave as red rubies slightly shine. This meaningful design is work of art. The ceiling is arched as a way to support the ground above. Other pillars are used to guide the trees\x27 deep roots to the actual water source below. This cave was once a place where \"Babylonians\" has once own this piece of land. After an arrest of a bad White police officer who was end up in prison for murder... that caused this entire White-majority city to collapse to lowest population. That\x27s when Rastafari communities begin to rise. Almost ALL of these structures has been converted into this large Rasta-Cave. And it isn\x27t just a cave, its a work of art to connect to nature. The beginning of a cave path resembles a giant archway with red, gold, and green decorations that are meaningful, including plants, flowers, trees, and even some edible plants. The End of the cave path resembles an elevated bridge, below the elevated bridge; there\x27s a busy highway, but its too difficult to see what\x27s down there, and its 30 feet below. The bridge has side barriers that are 6 feet high, and the horizon can be seen with ease. This is the buffer, before the path reaches the end of this sub arena, connecting to the next sub arena, identified by the another archway.";

// --- Source: General/index.tsx ---
export class RastaCaveGeneral {
  public static readonly arenaId = "cave_rasta_cave";
  public static readonly displayName = "Rasta-Cave";
  public static readonly surfaceType = "solid rock brick";
  public static readonly footstepSound = "natural stone footstep";
  public static readonly colorBase = "#15803d";
  public static readonly hasBGM = false;
  public static readonly ambientNoise = "ambient deep cave wind";
}

// --- Source: Sounds/index.tsx ---
export const RASTA_CAVE_SOUNDS = {
  ambientNoise: "ambient deep cave wind",
  footstepSound: "natural stone footstep",
  reverbProfile: "Subterranean Arched Stone Vault"
};

// --- Source: index.tsx ---
export const RastaCave = {
  id: "cave_rasta_cave",
  name: "Rasta-Cave",
  displayName: "Rasta-Cave",
  General: RastaCaveGeneral,
  Description: RASTA_CAVE_DESCRIPTION,
  Dimensions: RASTA_CAVE_DIMENSIONS,
  Animations: RASTA_CAVE_ANIMATIONS,
  Sounds: RASTA_CAVE_SOUNDS,
  surfaceType: "solid rock brick",
  footstepSound: "natural stone footstep",
  colorBase: "#15803d",
  ambientNoise: "ambient deep cave wind",
  hasBGM: false
};

export default RastaCave;
