/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Garden Sub-Arena Module: Zen_Stone_Garden
 */

// --- Source: Animations/2-D/index.tsx ---
export const animations2D = {};

// --- Source: Animations/3-D/index.tsx ---
export const animations3D = {};

// --- Source: Animations/C_Plus_Plus/index.ts ---
export const ZenStoneGardenAnimationSolverCPP = {
  waveAmplitude: 0.05,
  waveFrequency: 2.5,

  /**
   * Evaluates raked sand ripple displacement for artistic rendering:
   */
  computeRakedSandDisplacement: (x: number, z: number): number => {
    const disp = Math.sin(x * ZenStoneGardenAnimationSolverCPP.waveFrequency) * ZenStoneGardenAnimationSolverCPP.waveAmplitude;
    return Number(disp.toFixed(4));
  }
};

// --- Source: Animations/Color_Palette/index.tsx ---
export const paletteAnimations = {};

// --- Source: Animations/Geometry/index.tsx ---
export const geometryAnimations = {};

// --- Source: Animations/Pixelations/index.tsx ---
export const pixelAnimations = {};

// --- Source: Animations/Polygons/index.tsx ---
export const polygonAnimations = {};

// --- Source: C_Plus_Plus/index.ts ---
export const ZenStoneGardenAcousticsCPP = {
  surface: "White Raked Gravel & Moss Stones",
  absorptionCoeff: 0.28,

  computeGravelCrunchFrequencyHz: (stepVelocityMs: number): number => {
    return Number((1200.0 + stepVelocityMs * 150.0).toFixed(2));
  }
};

// --- Source: Description/Python/index.ts ---
export const ZenStoneGardenDescriptionCompilerPython = {
  compileNarrationText: (): string => {
    return "Zen Stone Garden is a minimalist contemplative space featuring precisely raked white gravel and strategically placed moss-covered stones representing artistic stillness.";
  }
};

// --- Source: Description/index.ts ---
export const ZEN_STONE_GARDEN_DESCRIPTION = {
  id: "zen_stone_garden",
  name: "The Zen Stone Garden",
  shortDescription: "A serene, minimalist rock garden featuring raked white gravel, mossy boulders, and quiet stone pathways.",
  longDescription: "A minimalist contemplative sanctuary featuring natural gravel beds supporting established pioneer moss and lichen colonies, balanced by strategically positioned granite monoliths. It represents the pinnacle of meditative stillness and biological integrity.",
  surfaceType: "natural gravel and moss beds",
  footstepSound: "soft gravel crunch trot",
  reverbProfile: "Subdued outdoor serenity",
  colorBase: "#1c1917",
  ambientNoise: "calm wind chime with whispering moss-beds",
  accessibilityInfo: "The surface consists of natural gravel and established moss beds that crunch distinctly underfoot. The area is framed by a low cedar perimeter fence with integrated log-pile habitats."
};

// --- Source: index.tsx ---
export const ZenStoneGardenSubArena = {
  "id": "zen_stone_garden",
  "name": "The Raked Silence Courtyard",
  "description": "A serene, minimalist landscape of perfectly raked white gravel and ancient, weathered granite monoliths.",
  "surfaceType": "finely raked quartz sand",
  "footstepSound": "dry sand shifting"
};
