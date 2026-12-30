/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Jack Opossum Registry Module: Safford_Chin
 */

import { SaffordChinOpossum } from "../../../../../../../Characters/Opossums/Safford_Chin";

// --- Source: Description/index.tsx ---
export const SAFFORD_CHIN_REGISTRY_DESCRIPTION = `Safford is an opossum who is part of a "Chin" passel. His interest is employment and finance... and he's been seeking jobs for the past 4 years, after there was a factory explosion in Kansas, due to a greedy owners who only choose capitalism over safety. However; as he took a bus to seek a different job... he saw the results, after a serious explosion. Maybe this factory has been mass-producing products. Today, Safford works as a builder as an only job.`;

// --- Source: General/index.tsx ---
export const SaffordChinRegistryGeneral = {
  id: "safford_chin",
  name: "Safford Chin",
  colorName: "Light-Blue",
  bodyFurColor: "#93C5FD",
  outerEarColor: "#8B4513",
  innerEarColor: "#8B4513",
  eyeColor: "#B5651D",
  noseColor: "#000000",
  tailColor: "#000000",
  sex: "Jack",
  gender: "Male",
  shoulderHeightInches: 46.0000088,
  bodyWidthInches: 28.5,
  bodyLengthInches: 72.0,
  headWidthInches: 27.0,
  headHeightInches: 28.0,
  headPosture: "Conventional like real opossums",
  hasElegantChatter: false,
  voiceSystem: "Opossum-like bark",
  category: "compact" as const,
  isCrafted: true,
  earOrientation: "upright" as const,
  furryFace: true,
  furryFacePercentage: 2.0,
  pawColor: "#000000",
  pawPadColor: "#000000",
  skinColor: "Cream",
  religion: "Buddhism only",
  ethnicity: "White",
  kinship: "Jalissa Chin's brother-in-law",
  resemblancePercentage: 90.2
};

// --- Source: index.tsx ---
export const SaffordChinCompactCraftedEntry = {
  general: SaffordChinRegistryGeneral,
  description: SAFFORD_CHIN_REGISTRY_DESCRIPTION,
  character: SaffordChinOpossum
};

export default SaffordChinCompactCraftedEntry;
