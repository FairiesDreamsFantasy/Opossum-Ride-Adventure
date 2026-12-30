/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Monkey Registry Module: Colt_Gray
 */

// --- Source: General/index.tsx ---
export const ColtGrayRegistryGeneral = {
  characterId: "colt_gray",
  name: "Colt Gray",
  gender: "Male",
  species: "Monkey",
  troop: "Gray",
  stature: "4 feet 10 inches",
  statureInches: 58,
  skinTone: "Black",
  hairColor: "Dark Brown",
  eyeColor: "Brown",
  attire: "Blue jeans, leather jacket, boots",
  role: "Gray Troop Scout"
};

// --- Source: index.tsx ---
export const ColtGrayRegistry = {
  id: "colt_gray",
  name: "Colt Gray",
  troop: "Gray",
  category: "Monkeys",
  general: ColtGrayRegistryGeneral,
  timestamp: new Date().toISOString()
};
