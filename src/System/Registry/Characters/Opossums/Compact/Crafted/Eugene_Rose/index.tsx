/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Jack Opossum Registry Module: Eugene_Rose
 */

import { EugeneRoseOpossum } from "../../../../../../../Characters/Opossums/Eugene_Rose";

// --- Source: Description/index.tsx ---
export const EUGENE_ROSE_REGISTRY_DESCRIPTION = `Eugene Rose is a light-gray compact jack opossum from the Rose passel with a shoulder height of 3 feet and 10.00932 inches, body length of 6 feet, peach skin, pink nose, dark-gray outer ears, pink inner ears, green eyes, white paws, and a full furry face. Raised by his mother alongside large Rose passel members, Eugene developed growth restrictions in early youth due to lactose intolerance. Reaching 2 feet 5 inches at age 8 and maturing at 3 feet 10.1 inches, Eugene embraced science, Japanese culture, writing, anime, gaming, and farming. He proudly operates amusement park opossum rides so that idren, dwarfs, and small riders can enjoy riding experiences. Eugene maintains an 89.9% resemblance to real-world opossums while remaining a dedicated Rastafari/Shintoist member of the Rose passel.`;

// --- Source: General/index.tsx ---
export const EugeneRoseRegistryGeneral = {
  id: "eugene_rose",
  name: "Eugene Rose",
  colorName: "Light-Gray",
  bodyFurColor: "#9CA3AF",
  outerEarColor: "#374151",
  innerEarColor: "#EC4899",
  eyeColor: "#10B981",
  noseColor: "#EC4899",
  tailColor: "#EC4899",
  sex: "Jack",
  gender: "Male",
  shoulderHeightInches: 46.00932,
  bodyWidthInches: 28,
  bodyLengthInches: 72,
  headPosture: "Standard",
  hasElegantChatter: false,
  category: "compact" as const,
  isCrafted: true,
  earOrientation: "upright" as const,
  furryFace: true,
  pawColor: "#FFFFFF",
  pawPadColor: "#FFEDD5",
  resemblancePercentage: 89.9
};

// --- Source: index.tsx ---
export const EugeneRoseCompactCraftedEntry = {
  general: EugeneRoseRegistryGeneral,
  description: EUGENE_ROSE_REGISTRY_DESCRIPTION,
  character: EugeneRoseOpossum
};

export default EugeneRoseCompactCraftedEntry;
