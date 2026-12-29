/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Monkey Registry Module: Jared_Andrews
 */

// --- Source: General/index.tsx ---
export const JaredAndrewsRegistryGeneral = {
  characterId: "jared_andrews",
  name: "Jared Andrews",
  gender: "Male",
  species: "Monkey",
  troop: "Andrews",
  stature: "5 feet 0 inches",
  statureInches: 60,
  skinTone: "White",
  hairColor: "Blonde",
  eyeColor: "Brown",
  attire: "Red shirt, khaki shorts, sneakers",
  role: "Andrews Troop Scout"
};

// --- Source: index.tsx ---
export const JaredAndrewsRegistry = {
  id: "jared_andrews",
  name: "Jared Andrews",
  troop: "Andrews",
  category: "Monkeys",
  general: JaredAndrewsRegistryGeneral,
  timestamp: new Date().toISOString()
};
