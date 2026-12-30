/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Arena Registry Mirror: Cave
 */

import { CAVE_ARENA_DESCRIPTION } from "../../../../Arena/Cave";

// --- Source: Description/index.ts ---
export const CaveArenaRegistryDescription = CAVE_ARENA_DESCRIPTION;

// --- Source: index.tsx ---
export const CaveRegistry = {
  id: "arena_cave",
  metadata: {
    name: "Glowing Synth Forest Cave",
    description: "A subterranean passage filled with bioluminescent fungi and neon crystals."
  },
  Description: CaveArenaRegistryDescription,
  environment: {
    ambientLight: "#0a1a0a",
    fogDensity: 0.15,
    echoFactor: 0.8,
    reverbProfile: "Large Cave"
  },
  dimensions: {
    width: 2000,
    height: 800,
    depth: 5000
  }
};

export default CaveRegistry;
