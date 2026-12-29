/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: Edward
 *
 * # Edward
 *
 * ## Description
 * Edward is a primary male rider of Black (Rastafari) ethnicity, standing 6 feet and 1 inch tall. He is a Babylon-Free, Rastafarian individual known for his red hair and striking green onesie with yellow horizontal stripes. He also wears a football helmet and white boots as part of his unique functional outfit.
 *
 * ## Biometrics & Visuals
 * - **Name**: Edward
 * - **Skin Color**: Light-skin with light caramel undertone (#E6C199)
 * - **Gender**: Male
 * - **Ethnicity**: Black (Rastafari)
 * - **Hair**: Red hair
 * - **Outfit**: Green onesie with yellow horizontal stripes and football helmet
 * - **Shoes**: White boots
 * - **Height**: 6 feet and 1 inch
 * - **Heritage**: Babylon-Free, Rastafarian
 * - **Category**: Primary
 *
 * ## 3D Representation
 * Edward's 3D model emphasizes his 6'1" height and athletic build, with high-precision rendering of his football helmet and onesie stripes.
 */

import { RiderCharacter } from "../../../types";

// --- Source: Description/Dimensions/index.tsx ---
export const EDWARD_DIMENSIONS = {
  height: {
    feet: 6,
    inches: 1,
    totalInches: 73
  },
  shoulderWidth: 19,
  torsoLength: 30,
  legLength: 41
};

// --- Source: Description/index.tsx ---
export const EDWARD_DESCRIPTION = {
  name: "Edward",
  biography: "A 1000% Babylon-Free Rastafarian with a diverse spiritual background. Edward is a multi-talented individual who values hard work, creativity, and biological integrity. He firmly opposes the porn industry and all 'Babylonian norms'.",
  gender: "Male",
  height: "6 feet and 1 inch",
  ethnicity: "Black (Rastafari)",
  skinTone: "Light-skin with a light caramel undertone",
  hairColor: "Red",
  attire: "Green onesie with yellow horizontal stripes, white boots, teal socks, and a football helmet with a tiger emblem",
  interests: ["Football", "Gaming", "Artistry", "Making music", "Employment"],
  favoriteAnimals: ["Lions", "Tigers", "Rabbits", "Mice", "Rats", "Llamas", "Camels", "Chickens", "Ducks", "Geese", "Swans", "Hyenas"],
  babylonFree: true,
  opposesPornIndustry: true,
  avoidsBabylonianNorms: true,
  family: {
    parents: "Alive (Mother: White, Father: Black)",
    siblings: 4,
    status: "Employed/In School"
  },
  religion: {
    rastafari: "60%",
    buddhist: "10%",
    shintoist: "10%",
    hindu: "20%"
  }
};

// --- Source: POV/index.tsx ---
export const EDWARD_POV = {
  cameraHeightOffset: 70, // Based on 6'1" height
  eyeLevelOffset: 3.5,
  fieldOfView: 90
};

// --- Source: index.tsx ---
export const EDWARD: RiderCharacter = {
  id: "edward",
  name: "Edward",
  skinColor: "#E6C199", // Light-skin with light caramel undertone
  ethnicity: "Black (Rastafari)",
  gender: "male",
  hair: "red hair",
  outfit: "green onesie with yellow horizontal stripes and football helmet",
  shoes: "white boots",
  height: "6 feet and 1 inch",
  heritage: "Babylon-Free, Rastafarian",
  category: "primary"
};
