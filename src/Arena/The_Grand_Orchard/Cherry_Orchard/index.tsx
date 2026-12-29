/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Orchard Sub-Arena Module: Cherry_Orchard
 */

import { PlaceDefinition } from "../../index";

// --- Source: C_Plus_Plus/index.ts ---
/**
 * Opossum Ride Adventure - Cherry Orchard Train Track Acoustic Shadow Kernel
 * Native C++ High-Precision Subarena Bridge
 */
export const CherryOrchardAcousticsCPP = {
  trackElevationFeet: 50.0,
  pillarSpacingFeet: 40.0,

  computeTrackAcousticShadowAtten: (distanceFromPillarMeters: number): number => {
    const shadowRatio = Math.min(1.0, distanceFromPillarMeters / 15.0);
    return Number((0.65 + shadowRatio * 0.35).toFixed(4));
  }
};

// --- Source: index.tsx ---
export const CherryOrchardSubArena: PlaceDefinition = {
  id: "cherry_orchard",
  name: "The Cherry Blossom Orchard",
  description: "A delicate sub-arena featuring rows of blossoming cherry trees with pink petals covering the soil.",
  longDescription: "You are walking through a dense grove of cherry trees. The ground is a soft, pink carpet of fallen petals. The air is sweet and still, occasionally broken by the gentle hum of the overhead electric train on its 50-foot wide elevated track.",
  accessibilityInfo: "The terrain is soft soil covered in light petals. Tree rows are tight but navigable. Fancy white-stone farmer houses are visible to the east.",
  surfaceType: "petal-covered soil",
  footstepSound: "soft petal crunch",
  colorBase: "#fce7f3", // Pink base
  ambientNoise: "soft rustling and distant train hum"
};
