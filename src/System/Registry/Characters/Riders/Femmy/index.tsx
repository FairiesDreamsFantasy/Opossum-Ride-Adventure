/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Rider Module: Femmy
 */

import { FEMMY_COLORS, FEMMY_GENERAL } from "../../../../../Characters/Riders/Femmy";

// --- Source: General/index.tsx ---
export const FemmyRiderGeneralRegistry = {
  ...FEMMY_GENERAL,
  isBabylonFree: true,
  faith: "Rastafarian",
  category: "primary"
};

// --- Source: POV/index.tsx ---
export const FEMMY_REGISTRY_POV = {
  view: "POV",
  characterId: "femmy",
  cameraHeightOffset: 47,
  eyeLevelOffset: 3.5,
  fieldOfView: 95,
  renderComponent: "FemmyPOV",
  handsSkinColor: FEMMY_COLORS.skin,
  sleevesColor: FEMMY_COLORS.outfitBase,
  sleevePattern: "black_stripes_rainbow_dots"
};

// --- Source: index.tsx ---
export const FemmyRiderRegistry = {
  id: "femmy",
  name: "Femmy",
  gender: "Female",
  ethnicity: "Black",
  height: "3 feet and 11 inches",
  heritage: "Babylon-Free, Rastafari",
  hair: "Red hair",
  eyes: "Green",
  outfit: "Beige onesie with black horizontal stripes and rainbow circles",
  shoes: "Flat yellow shoes",
  category: "advocate",
  General: FemmyRiderGeneralRegistry,
  POV: FEMMY_REGISTRY_POV
};

export default FemmyRiderRegistry;
