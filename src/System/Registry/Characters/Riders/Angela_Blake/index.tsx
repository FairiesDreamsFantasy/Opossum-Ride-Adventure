/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: Angela_Blake
 */

// --- Source: Animations/2-D/index.tsx ---
export const ANGELA_REGISTRY_2D = {
  view: "2-D",
  characterId: "angela",
  headwearComponent: "GoldTiaraRedGem",
  dressComponent: "CinderellaFlowingGown",
  apronComponent: "ModestPinkApron"
};

// --- Source: Animations/3-D/index.tsx ---
export const ANGELA_REGISTRY_3D = {
  view: "3-D",
  characterId: "angela",
  perspectiveMode: "affine_transformed_mesh",
  riderSeatElevation: 1.35,
  renderFunction: "renderAngela3D"
};

// --- Source: Animations/Color_Palette/Pattern_Palette/index.tsx ---
export const ANGELA_REGISTRY_PATTERN_PALETTE = {
  dressStyle: "cinderella_flowing_gown",
  apronStyle: "modest_front_apron",
  skirtPleatInterval: 0.12,
  tiaraGemGeometry: "faceted_rhombus_diamond",
  modestyStandard: "strictly_babylon_free"
};

// --- Source: Animations/Color_Palette/Texture_Palette/index.tsx ---
export const ANGELA_REGISTRY_TEXTURE_PALETTE = {
  gown: { material: "silk_cotton", finish: "matte_sheen" },
  apron: { material: "linen_canvas", finish: "woven" },
  tiara: { material: "yellow_gold", finish: "mirror_luster" },
  gem: { material: "ruby", refraction: 1.76 }
};

// --- Source: Animations/Color_Palette/index.tsx ---
export const ANGELA_REGISTRY_COLORS = {
  skin: "#F5C7A9", // Peach with a tan undertone
  hair: "#B91C1C", // Red hair
  dress: "#F8FAFC", // Cinderella-style white gown
  dressShadow: "#E2E8F0",
  apron: "#F472B6", // Modest pink apron
  onesieBase: "#FFFFFF",
  shoes: "#FFFFFF", // Flat white boots
  tiara: "#FBBF24", // Gold tiara
  gem: "#EF4444" // Diamond red gem
};

// --- Source: Animations/Geometry/index.tsx ---
export const ANGELA_REGISTRY_GEOMETRY = {
  heightFeet: "6'8\"",
  heightInches: 80,
  ridingOffset: { y: 1.35, z: -0.12 },
  legSpan: 0.95,
  armReach: 0.82
};

// --- Source: Animations/Pixelations/index.tsx ---
export const ANGELA_REGISTRY_PIXELATIONS = {
  view: "Pixelations",
  characterId: "angela",
  gridDimensions: { cols: 4, rows: 6 },
  pixelWidth: 3,
  pixelHeight: 3,
  paletteMapping: {
    gem: "0-1",
    tiara: "2-3",
    skin: "4-7",
    hair: "8-11",
    apron: "12-17",
    dress: "18-23"
  }
};

// --- Source: Animations/Polygons/index.tsx ---
export const ANGELA_REGISTRY_POLYGONS = {
  view: "Polygons",
  characterId: "angela",
  meshResolution: "low_poly_wireframe",
  tiaraPoints: 5,
  gemPoints: 4,
  headPoints: 5,
  dressPoints: 6
};

// --- Source: General/index.tsx ---
export const AngelaRiderGeneralRegistry = {
  isBabylonFree: true,
  faith: "Rastafarian",
  category: "primary"
};

// --- Source: POV/index.tsx ---
export const ANGELA_REGISTRY_POV = {
  view: "POV",
  characterId: "angela",
  cameraHeightOffset: 78,
  eyeLevelOffset: 4.2,
  fieldOfView: 95,
  renderComponent: "AngelaPOV",
  handsSkinColor: "#F5C7A9",
  sleevesColor: "#F8FAFC",
  sleeveTrimColor: "#F472B6"
};

// --- Source: index.tsx ---
export const AngelaBlakeRiderRegistry = {
  id: "angela",
  name: "Angela Blake",
  gender: "Female",
  ethnicity: "White (Rastafarian only)",
  height: "6 feet and 8 inches",
  skinTone: "Peach with a tan undertone",
  skinColor: "#F5C7A9", // Peach with tan undertone
  hairColor: "Red",
  attire: "Large white dress that resembles Cinderella's gown, pink apron, white onesie (not visible), white shoes that are flat (boots), gold tiara with a diamond-shaped gem that is red and shiny",
  babylonFree: true,
  isSelectable: true,
  idrenCount: 8,
  affiliation: "Her husband (George Blake)",
  likes: [
    "Employment", "her husband (George)", "her idren", "forestry", "riding animals (as long these animals are treated with a meaningful way)",
    "Rastafari culture", "Reggae", "Soca", "Ska", "'Babylon-Free' lifestyle", "Anime (including Japanese anime)",
    "gaming", "hunting feral pigs", "studying marine animals", "Opossums", "rabbits (as companions/partners... not used for meat)",
    "gardening", "poacher hunters"
  ],
  dislikes: [
    "Capitalism", "materialism", "corruption (including police corruption, government corruption, school corruption, and corporate corruption)",
    "corporate greed", "'Babylon'", "poachers", "sexual materials", "pornography (including ALL pornography)",
    "trafficking of humans", "sex trafficking", "cruelty to children", "price gouging", "monopolies", "pseudoscience",
    "other 'Babylonian norms'", "Terrorism (including Islamic terrorism, Christian Terrorism)", "porn industry", "bigotry"
  ],
  biography: `Like George; she only has 8 idren.
She is a known computer technician who opposes the porn industry, and she has been advocating for a "porn-free" internet, and advocating for a law that require websites that are sexual in nature to have a required portal to keep children away from this website. She has helped everyday heroes who help prevent gross exploitation of children. She has also helped cracked down on illegal porn sites, and she also help take down the mysterious platform that is responsible for exploiting children.
Angela is also a skilled artist because, she once helped an underground subway recover from the dwindling customer numbers as a new Rastafarian CEO takes over the system.
When Angela was a child, she was officially raised as a Rastafarian as her mother has moved to Jamaica, and helped resolve ALL of the crime, and other corruption. However; her father has a hard life when a corrupted subway train driver/engineer has been drinking, causing a devastating crash, similar to a real world Union Square Disaster in NYC! Her father was bound in a wheelchair, and he sued the underground subway system for capitalism and other business practices that are "Babylonian". He won won the court battle with a permanent injunction, causing the subway system to experience a downfall of their services what they offered. The previous CEO has called in sick because, he was a smoker, and a new Rastafarian CEO has taken over as a way to make the underground subway even better. And Angela has installed artwork to honor the victims of the disaster and became an advocate for transit safety.`,
  attributes: "'Babylon-Free' (no protruding breasts, no displaying of rear end, no sexualized attire, no displaying of cleavage, no hint of displaying breasts because, this woman opposes 'Babylonian norms')",
  category: "primary"
};

export const AngelaRiderRegistry = AngelaBlakeRiderRegistry;
