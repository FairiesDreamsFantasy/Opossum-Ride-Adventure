/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: George_Blake
 */

// --- Source: Animations/2-D/index.tsx ---
export const GEORGE_REGISTRY_2D = {
  view: "2-D",
  characterId: "george",
  crownComponent: "RedRastafariCrown",
  attireComponent: "GoldHoneycombOnesie",
  footwearComponent: "VegetationGreenShoes"
};

// --- Source: Animations/3-D/index.tsx ---
export const GEORGE_REGISTRY_3D = {
  view: "3-D",
  characterId: "george",
  perspectiveMode: "affine_transformed_mesh",
  riderSeatElevation: 0.95,
  renderFunction: "renderGeorge3D"
};

// --- Source: Animations/Color_Palette/Pattern_Palette/index.tsx ---
export const GEORGE_REGISTRY_PATTERN_PALETTE = {
  patternType: "beehive_hexagonal",
  hexagonWidthInches: 2.5,
  borderWidthInches: 0.005,
  borderColor: "#000000",
  cellFill: "#FACC15",
  baseFill: "#E5A93C",
  tessellationAngleDeg: 60
};

// --- Source: Animations/Color_Palette/Texture_Palette/index.tsx ---
export const GEORGE_REGISTRY_TEXTURE_PALETTE = {
  onesieFabric: { material: "cotton_twill", roughness: 0.35 },
  vegetationShoes: { material: "rubber_foliage", roughness: 0.7 },
  crown: { material: "structured_felt", finish: "velvet" }
};

// --- Source: Animations/Color_Palette/index.tsx ---
export const GEORGE_REGISTRY_COLORS = {
  skin: "#C68A4C", // Honey light-brown
  hair: "#111111", // Black dreadlocks
  onesieBase: "#E5A93C", // Gold onesie
  hexagonFill: "#FACC15", // Yellow beehive hexagons
  hexagonBorder: "#000000", // 0.005" black borders
  shoes: "#16A34A", // Green shoes resembling vegetation
  crown: "#DC2626", // Red crown honoring Rastafari tricolor
  crownTrim: "#B91C1C"
};

// --- Source: Animations/Geometry/index.tsx ---
export const GEORGE_REGISTRY_GEOMETRY = {
  heightFeet: "4'4\"",
  heightInches: 52,
  ridingOffset: { y: 0.95, z: -0.05 },
  legSpan: 0.55,
  armReach: 0.52
};

// --- Source: Animations/Pixelations/index.tsx ---
export const GEORGE_REGISTRY_PIXELATIONS = {
  view: "Pixelations",
  characterId: "george",
  gridDimensions: { cols: 4, rows: 6 },
  pixelWidth: 3,
  pixelHeight: 3,
  paletteMapping: {
    crown: "0-3",
    skin: "4-7",
    onesie: "8-17",
    shoes: "18-23"
  }
};

// --- Source: Animations/Polygons/index.tsx ---
export const GEORGE_REGISTRY_POLYGONS = {
  view: "Polygons",
  characterId: "george",
  meshResolution: "low_poly_wireframe",
  crownPoints: 7,
  headPoints: 5,
  torsoPoints: 4,
  shoesPoints: 8
};

// --- Source: General/index.tsx ---
export const GeorgeRiderGeneralRegistry = {
  isBabylonFree: true,
  faith: "Rastafari",
  category: "primary"
};

// --- Source: POV/index.tsx ---
export const GEORGE_REGISTRY_POV = {
  view: "POV",
  characterId: "george",
  cameraHeightOffset: 50,
  eyeLevelOffset: 2.8,
  fieldOfView: 95,
  renderComponent: "GeorgePOV",
  handsSkinColor: "#C68A4C",
  sleevesColor: "#E5A93C",
  sleevePattern: "beehive_hexagons_yellow"
};

// --- Source: index.tsx ---
export const GeorgeBlakeRiderRegistry = {
  id: "george",
  name: "George Blake",
  gender: "Male",
  ethnicity: "Black/African-American (Rastafari only)",
  height: "4 feet and 4 inches",
  skinTone: "Light brown, with a meaningful skin tone that resembles honey",
  skinColor: "#C68A4C", // Honey light brown
  attire: "Gold onesie with yellow hexagonal pattern that resembles a beehive. Each hexagon is 2.5 inches wide with an even design, and 0.005 inches in border width that is black; green shoes that resembles vegetation, and a red crown that resembles a meaningful color red for 3 colors of Rastafari",
  babylonFree: true,
  isSelectable: true,
  idrenCount: 8,
  likes: [
    "Employment", "his wife", "his idren", "forestry", "riding animals (as long these animals are treated with a meaningful way)",
    "Rastafari culture", "Reggae", "Soca", "Ska", "'Babylon-Free' lifestyle", "Anime (including Japanese anime)",
    "gaming", "hunting feral pigs", "studying marine animals"
  ],
  dislikes: [
    "Capitalism", "materialism", "corruption (including police corruption, government corruption, school corruption, and corporate corruption)",
    "corporate greed", "'Babylon'", "poachers", "sexual materials", "pornography (including ALL pornography)",
    "trafficking of humans", "sex trafficking", "cruelty to children", "price gouging", "monopolies", "pseudoscience",
    "other 'Babylonian norms'"
  ],
  biography: `George only has 8 idren. He works in a factory, performing repairs. He's a skilled employee who often takes safety very seriously. However; he once worked at a different factory where it used to process chicken products... prior to an explosion that wiped out ALL of these chickens being used for meat.
When George is a small child, he was raised by his mother who refused to go to church because, she kept her Rastafari spirit active. His father is a known Rastafarian who who is a skilled factory worker who is also a music artist each night. However; George didn't have an easy childhood. During his childhood; he has growth problems, and he has to find ways to get himself taller as his mother. He's lactose intolerant because, he isn't able to consume dairy correctly. That also caused him to stay remain short, and find other ways to grow taller.
When George is an adult; he stood at 4 feet and 4 inches. That didn't stop him from finding his woman of dream, Angela because, she is tall as 6 feet and 8 inches (see Angela).`,
  category: "primary"
};

export const GeorgeRiderRegistry = GeorgeBlakeRiderRegistry;
