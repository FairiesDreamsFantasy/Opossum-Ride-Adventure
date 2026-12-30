/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Orchard Arena Module: The_Grand_Orchard
 */

// --- Source: Description/index.ts ---
export const THE_GRAND_ORCHARD_DESCRIPTION = {
  id: "the_grand_orchard",
  name: "The Grand Orchard",
  shortDescription: "An expansive fruit and nut agricultural grove situated beneath a towering concrete rail viaduct.",
  longDescription: "An expansive agricultural landscape comprising cherry, almond, apple, olive, and walnut groves. A 50-foot-wide elevated railway viaduct crosses overhead, resting on massive concrete pillars that create dramatic acoustic shadows.",
  surfaceType: "orchard turf and packed clay lanes",
  footstepSound: "turf thud and dried grass crunch",
  reverbProfile: "High canopy with overhead viaduct reflections",
  colorBase: "#166534",
  ambientNoise: "soft rustling leaves and distant elevated transit hum",
  accessibilityInfo: "Spacious tree rows spaced 20 feet apart. The overhead viaduct provides distinct reverberant acoustic landmarks."
};

// --- Source: General/index.tsx ---
export const TheGrandOrchardArena = {
  id: "the_grand_orchard",
  name: "The Grand Orchard",
  description: "A sprawling estate of cherry, almond, apple, and olive groves with fancy farmer estates and an elevated electric train.",
  longDescription: "You are standing in a vast, professionally maintained orchard. To the north, a massive 50-foot wide elevated train track sits on concrete pillars 30 feet high, where a whisper-quiet electric train glides past. The air is filled with the scent of blossoming fruit trees and the distant hum of high-tech farming equipment.",
  accessibilityInfo: "The terrain is flat soil and gravel. The elevated track creates a distinct overhead acoustic shadow. Fancy stone-built farmer houses are scattered every 500 meters.",
  surfaceType: "soil and gravel",
  footstepSound: "dirt crunch",
  colorBase: "#65a30d", // Lime green base
  ambientNoise: "whisper-quiet electric train hum and rustling leaves",
  lightingLevel: 1.0,
  skyColor: "#0c4a6e",
  horizonColor: "#0ea5e9",
  frameColor: "#166534",
  groundColor: "#365314",
  fireflyColor: "rgba(255, 255, 255, 0.4)"
};

// --- Source: index.tsx ---
export const TheGrandOrchardSubArena = {
  ...TheGrandOrchardArena
};
