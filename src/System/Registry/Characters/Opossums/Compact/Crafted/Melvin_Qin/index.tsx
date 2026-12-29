/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Jack Opossum Registry Module: Melvin_Qin
 */

import { MelvinQinOpossum } from "../../../../../../../Characters/Opossums/Melvin_Qin";

// --- Source: Description/index.tsx ---
export const MELVIN_QIN_REGISTRY_DESCRIPTION = `Melvin is a small opossum who is part of a "Qin" passel. He is a true Japanese/American opossum who has his family who established a new home in Texas to spread Japanese culture with a meaningful purpose. He is also Amara's brother in law. Melvin has been studying USA for a while, and he's born and raised in USA! He does a collection of model vehicles for a scientific study.`;

// --- Source: General/index.tsx ---
export const MelvinQinRegistryGeneral = {
  id: "melvin_qin",
  name: "Melvin Qin",
  colorName: "Light-tan",
  bodyFurColor: "#D2B48C",
  outerEarColor: "#DC2626",
  innerEarColor: "#8B4513",
  eyeColor: "#006400",
  noseColor: "#8B4513",
  tailColor: "#8B4513",
  sex: "Jack",
  gender: "Male",
  shoulderHeightInches: 42.0,
  bodyWidthInches: 34.0,
  bodyLengthInches: 68.0,
  headWidthInches: 32.0,
  headHeightInches: 30.0,
  headPosture: "Standard natural orientation",
  hasElegantChatter: false,
  voiceSystem: "Realistic opossum bark",
  category: "compact" as const,
  isCrafted: true,
  earOrientation: "Downward, side oriented like a dog of certain breed",
  furryFace: true,
  furryFacePercentage: 50.0,
  pawColor: "#FFFFFF",
  pawPadColor: "#FFEDD5",
  skinColor: "Peach with a yellowish hue",
  religion: "Shintoism only",
  ethnicity: "Japanese/American",
  kinship: "Amara Qin's brother-in-law",
  resemblancePercentage: 91.5
};

// --- Source: index.tsx ---
export const MelvinQinCompactCraftedEntry = {
  general: MelvinQinRegistryGeneral,
  description: MELVIN_QIN_REGISTRY_DESCRIPTION,
  character: MelvinQinOpossum
};

export default MelvinQinCompactCraftedEntry;
