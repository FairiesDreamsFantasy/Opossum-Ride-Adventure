/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: Sean_White
 *
 * # Sean White
 *
 * ## Description
 * Sean White is a compact primary male rider of Black (Rastafari only) ethnicity, standing 3 feet and 3 inches tall. He is a Babylon-Free, Rastafari individual who wears a white and indigo onesie with 1.1cm thick horizontal indigo stripes, white socks, and a yellow hat. He completes his outfit with orange boots.
 *
 * ## Biometrics & Visuals
 * - **Name**: Sean White
 * - **Skin Color**: Rich Black skin tone (#4B2E1E)
 * - **Gender**: Male
 * - **Ethnicity**: Black (Rastafari only)
 * - **Hair**: Brown
 * - **Outfit**: White and indigo striped onesie, yellow hat
 * - **Shoes**: Orange boots
 * - **Height**: 3 feet and 3 inches
 * - **Heritage**: Babylon-Free, Rastafari
 * - **Category**: Primary
 * - **Compact Rider**: Yes
 *
 * ## 3D Representation
 * Sean's 3D visuals are optimized for his compact stature, with sharp rendering of his indigo stripes and vibrant orange boots.
 */

import { RiderCharacter } from "../../../types";

// --- Source: General/index.tsx ---
export const SEAN_WHITE_GENERAL_CONFIG = {
  id: "sean_white",
  name: "Sean White",
  isBabylonFree: true,
  faith: "Rastafari",
  religion: "Rastafari (officially)",
  gender: "male",
  height: "3 feet and 3 inches",
  heightInches: 39,
  hairColor: "Brown",
  eyeColor: "Brown",
  ethnicity: "Black (Rastafari only)",
  attire: "White and indigo onesie (indigo horizontal stripes that are 1.1 centimeters thick), orange boots, white socks, and a yellow hat",
  employment: "Farmer",
  idrenCount: 8,
  affiliations: "His wife (Shannon White)",
  interests: "Tall women in movies (not for sexual attraction... due to his 'Babylon-Free' movement)",
  likes: [
    "Riding dogs",
    "Riding tigers at a circus",
    "Riding ostriches",
    "Riding goats",
    "Farming",
    "His job"
  ],
  dislikes: [
    "'Babylon'",
    "Human trafficking",
    "Sex trafficking",
    "Poaching",
    "Climate change deniers",
    "Bigotry",
    "Gun lobbyists",
    "Hate groups"
  ],
  favoriteAnimals: {
    mammal: "Opossum",
    bird: "Duck or Goose",
    insect: "Butterfly",
    reptile: "Gila Monster",
    fish: "Shark"
  },
  standard: "100,000,000,000% Ultra-Broad Protection Standard",
  category: "primary"
};

export const SEAN_GENERAL_CONFIG = SEAN_WHITE_GENERAL_CONFIG;

// --- Source: index.tsx ---
export const SEAN_WHITE: RiderCharacter = {
  id: "sean_white",
  name: "Sean White",
  skinColor: "#4B2E1E", // Rich Black skin tone
  ethnicity: "Black (Rastafari only)",
  gender: "male",
  hair: "Brown",
  outfit: "White and indigo onesie with 1.1cm thick horizontal indigo stripes, white socks, and yellow hat",
  shoes: "Orange boots",
  height: "3 feet and 3 inches",
  heritage: "Babylon-Free, Rastafari",
  category: "primary",
  isCompactRider: true
};

export const SEAN = SEAN_WHITE;
