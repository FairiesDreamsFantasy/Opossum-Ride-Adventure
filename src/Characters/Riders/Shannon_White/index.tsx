/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: Shannon_White
 *
 * # Shannon White
 *
 * ## Description
 * Shannon White is a primary female rider of Biracial (White mother / Black father) ethnicity, standing 5 feet and 11.5 inches tall. She is a Babylon-Free, Rastafari individual who wears a large Cinderella-style blue gown with a white apron, a silver moon tiara with a 3-inch white-gold gem, and a diamond necklace with a circular silver charm.
 *
 * ## Biometrics & Visuals
 * - **Name**: Shannon White
 * - **Skin Color**: Light-brown with warm undertone (#D2A679)
 * - **Gender**: Female
 * - **Ethnicity**: Biracial (White mother / Black father)
 * - **Hair**: Blond
 * - **Outfit**: Large blue Cinderella-style gown, white apron, silver moon tiara with gem, diamond necklace
 * - **Shoes**: White boots
 * - **Height**: 5 feet and 11.5 inches
 * - **Heritage**: Babylon-Free, Rastafari
 * - **Category**: Primary
 *
 * ## 3D Representation
 * Shannon's 3D model captures the intricate details of her silver moon tiara and the diamond necklace charm, set against her flowing blue gown.
 */

import { RiderCharacter } from "../../../types";

// --- Source: General/index.tsx ---
export const SHANNON_WHITE_GENERAL_CONFIG = {
  id: "shannon_white",
  name: "Shannon White",
  otherNames: "Lunar empress/queen",
  isBabylonFree: true,
  faith: "Rastafari",
  religion: "Rastafari (official)",
  gender: "female",
  height: "5 feet and 11.5 inches",
  heightInches: 71.5,
  skinColor: "#D2A679", // Light-brown with a warm undertone
  hairColor: "Blond",
  eyeColor: "Green",
  ethnicity: "White (mother) or Black (father)",
  attire: "Large blue dress that resembles Cinderella's gown (with white apron, matching onesie beneath that is not visible), white boots, silver tiara with a circular charm that is 3 inches in diameter and the gem is white gold resembling the moon, diamond necklace with a circular silver charm",
  employment: "Grocery store cashier during the evenings",
  idrenCount: 8,
  affiliations: "Her husband (Sean White)",
  likes: [
    "Riding dogs",
    "Riding tigers at a circus",
    "Riding ostriches",
    "Riding goats",
    "Farming",
    "Her job"
  ],
  dislikes: [
    "'Babylon'",
    "Human trafficking",
    "Sex trafficking",
    "Poaching",
    "Climate change deniers",
    "Bigotry",
    "Gun lobbyists",
    "Hate groups",
    "Poachers poaching opossums for meat or people raising opossums for meat (or hunting opossums for meat)",
    "Cruelty to children",
    "Christianity",
    "Corruption",
    "Greed of any kind"
  ],
  favoriteAnimals: {
    mammal: "Opossum (officially)"
  },
  antiSexualizationProtection: {
    standard: "Babylon-Free (Shared with Mary and Angela)",
    directive: "Strict prevention of sexualization, no protruding breasts, no displaying of rear end, no sexualized attire, no cleavage, fully honorable digital art"
  },
  standard: "100,000,000,000% Ultra-Broad Protection Standard",
  category: "primary"
};

export const SHANNON_GENERAL_CONFIG = SHANNON_WHITE_GENERAL_CONFIG;

// --- Source: index.tsx ---
export const SHANNON_WHITE: RiderCharacter = {
  id: "shannon_white",
  name: "Shannon White",
  skinColor: "#D2A679", // Light-brown with warm undertone
  ethnicity: "Biracial (White mother / Black father)",
  gender: "female",
  hair: "Blond",
  outfit: "Large Cinderella-style blue gown with white apron, matching onesie beneath (not visible), silver moon tiara with 3-inch white-gold gem, diamond necklace with circular silver charm",
  shoes: "White boots",
  height: "5 feet and 11.5 inches",
  heritage: "Babylon-Free, Rastafari",
  category: "primary"
};

export const SHANNON = SHANNON_WHITE;
