/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Canonical Data-Driven Arena Descriptor Registry
 * Centralizes arena metadata, acoustics, kinetic friction, sound category, and wildlife rules
 * so new future arenas can be registered in one single place without editing 20 separate files.
 */

import { SpatialPhysicsWasmEngine } from "../System/Engine/Science/WebAssembly/SpatialPhysicsWasm";

export type CanonicalArenaCategory =
  | "meditation"
  | "orchard"
  | "farm"
  | "manor"
  | "cave"
  | "wilderness"
  | "temple"
  | "outdoor"
  | "custom";

export interface CanonicalArenaAcoustics {
  readonly volumeM3: number;
  readonly surfaceAreaM2: number;
  readonly meanAbsorptionAlpha: number;
  readonly recommendedWetness: number;
  readonly earlyDelayMs: readonly [number, number, number, number];
}

export interface CanonicalArenaPhysics {
  readonly kineticFrictionMu: number;
  readonly staticFrictionMu: number;
  readonly windResistanceFactor: number;
}

export interface CanonicalArenaWildlifeRules {
  readonly allowMooseAndMonkeys: boolean;
  readonly allowFeralPigs: boolean;
  readonly baseFeralPigDensity: number;
}

export interface CanonicalArenaDescriptor {
  readonly id: string;
  readonly indexKey: string;
  readonly displayName: string;
  readonly category: CanonicalArenaCategory;
  readonly aliases: readonly string[];
  readonly acoustics: CanonicalArenaAcoustics;
  readonly physics: CanonicalArenaPhysics;
  readonly wildlife: CanonicalArenaWildlifeRules;
}

const BUILTIN_CANONICAL_ARENAS: readonly CanonicalArenaDescriptor[] = [
  {
    id: "garden",
    indexKey: "Garden",
    displayName: "Garden",
    category: "meditation",
    aliases: ["garden", "zen_stone_garden", "botanical_maze", "butterfly_sanctuary", "orchid_glasshouse", "edible_berry_garden"],
    acoustics: { volumeM3: 32000, surfaceAreaM2: 9600, meanAbsorptionAlpha: 0.62, recommendedWetness: 0.26, earlyDelayMs: [8.4, 14.1, 21.6, 31.4] },
    physics: { kineticFrictionMu: 0.78, staticFrictionMu: 0.86, windResistanceFactor: 0.14 },
    wildlife: { allowMooseAndMonkeys: false, allowFeralPigs: true, baseFeralPigDensity: 0.35 }
  },
  {
    id: "forest",
    indexKey: "Forest",
    displayName: "Forest",
    category: "wilderness",
    aliases: ["forest", "jungle", "taiga", "bayou", "redwood", "maple", "bamboo"],
    acoustics: { volumeM3: 24000, surfaceAreaM2: 8800, meanAbsorptionAlpha: 0.48, recommendedWetness: 0.32, earlyDelayMs: [11.5, 19.2, 28.9, 41.0] },
    physics: { kineticFrictionMu: 0.72, staticFrictionMu: 0.82, windResistanceFactor: 0.18 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.55 }
  },
  {
    id: "plain",
    indexKey: "Plain",
    displayName: "Plain",
    category: "wilderness",
    aliases: ["plain", "prairie", "steppe", "savannah", "meadow", "moorland", "tundra", "floodplain"],
    acoustics: { volumeM3: 48000, surfaceAreaM2: 12000, meanAbsorptionAlpha: 0.68, recommendedWetness: 0.22, earlyDelayMs: [9.0, 16.0, 25.0, 38.0] },
    physics: { kineticFrictionMu: 0.74, staticFrictionMu: 0.83, windResistanceFactor: 0.28 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.5 }
  },
  {
    id: "mountains",
    indexKey: "Mountains",
    displayName: "Mountains",
    category: "wilderness",
    aliases: ["mountains", "glacial", "basalt", "alpine", "karst", "timberline", "gorge"],
    acoustics: { volumeM3: 75000, surfaceAreaM2: 11200, meanAbsorptionAlpha: 0.24, recommendedWetness: 0.44, earlyDelayMs: [26.0, 48.0, 74.0, 118.0] },
    physics: { kineticFrictionMu: 0.64, staticFrictionMu: 0.76, windResistanceFactor: 0.36 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.45 }
  },
  {
    id: "cave",
    indexKey: "Cave",
    displayName: "Cave",
    category: "cave",
    aliases: ["cave", "grotto", "rift", "vault", "lava_tube", "fissure", "cavern"],
    acoustics: { volumeM3: 42000, surfaceAreaM2: 7600, meanAbsorptionAlpha: 0.08, recommendedWetness: 0.56, earlyDelayMs: [28.4, 46.7, 71.2, 108.5] },
    physics: { kineticFrictionMu: 0.68, staticFrictionMu: 0.79, windResistanceFactor: 0.06 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.4 }
  },
  {
    id: "desert",
    indexKey: "Desert",
    displayName: "Desert",
    category: "wilderness",
    aliases: ["desert", "erg", "salt_pan", "mesa", "wadi", "dunes", "badlands", "arroyo"],
    acoustics: { volumeM3: 68000, surfaceAreaM2: 9400, meanAbsorptionAlpha: 0.22, recommendedWetness: 0.46, earlyDelayMs: [34.0, 62.5, 95.0, 142.0] },
    physics: { kineticFrictionMu: 0.58, staticFrictionMu: 0.69, windResistanceFactor: 0.32 },
    wildlife: { allowMooseAndMonkeys: false, allowFeralPigs: true, baseFeralPigDensity: 0.35 }
  },
  {
    id: "farm",
    indexKey: "Farm",
    displayName: "Farm",
    category: "farm",
    aliases: ["farm", "chicken_farm", "goat_farm", "sheep_farm", "duck_farm", "goose_farm", "horse_farm", "cattle_farm"],
    acoustics: { volumeM3: 36000, surfaceAreaM2: 10000, meanAbsorptionAlpha: 0.58, recommendedWetness: 0.28, earlyDelayMs: [10.0, 17.5, 27.0, 39.5] },
    physics: { kineticFrictionMu: 0.76, staticFrictionMu: 0.85, windResistanceFactor: 0.2 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.6 }
  },
  {
    id: "crop_field",
    indexKey: "Crop_Field",
    displayName: "Crop Field",
    category: "farm",
    aliases: ["crop_field", "vegetable_field", "wheat", "corn", "barley", "rice", "oats", "carrot", "potato", "tomato"],
    acoustics: { volumeM3: 38000, surfaceAreaM2: 10500, meanAbsorptionAlpha: 0.64, recommendedWetness: 0.25, earlyDelayMs: [9.5, 16.8, 25.4, 36.2] },
    physics: { kineticFrictionMu: 0.71, staticFrictionMu: 0.8, windResistanceFactor: 0.22 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.65 }
  },
  {
    id: "temple",
    indexKey: "Temple",
    displayName: "Temple",
    category: "temple",
    aliases: ["temple", "courtyard", "sanctuary", "shrine", "rainbow_passage", "golden_chamber", "jade_gallery"],
    acoustics: { volumeM3: 54000, surfaceAreaM2: 10200, meanAbsorptionAlpha: 0.28, recommendedWetness: 0.41, earlyDelayMs: [19.4, 33.1, 49.8, 76.2] },
    physics: { kineticFrictionMu: 0.82, staticFrictionMu: 0.9, windResistanceFactor: 0.08 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.3 }
  },
  {
    id: "the_grand_orchard",
    indexKey: "The_Grand_Orchard",
    displayName: "The Grand Orchard",
    category: "orchard",
    aliases: ["orchard", "grove", "cherry_orchard", "almond_grove", "apple_grove", "olive_grove", "walnut_grove"],
    acoustics: { volumeM3: 30000, surfaceAreaM2: 9200, meanAbsorptionAlpha: 0.56, recommendedWetness: 0.3, earlyDelayMs: [10.4, 17.8, 27.1, 39.0] },
    physics: { kineticFrictionMu: 0.77, staticFrictionMu: 0.85, windResistanceFactor: 0.16 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.45 }
  },
  {
    id: "quarry",
    indexKey: "Quarry",
    displayName: "Quarry",
    category: "outdoor",
    aliases: ["quarry"],
    acoustics: { volumeM3: 68000, surfaceAreaM2: 9400, meanAbsorptionAlpha: 0.22, recommendedWetness: 0.46, earlyDelayMs: [34.0, 62.5, 95.0, 142.0] },
    physics: { kineticFrictionMu: 0.74, staticFrictionMu: 0.84, windResistanceFactor: 0.24 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.45 }
  },
  {
    id: "gold_mine",
    indexKey: "Gold_Mine",
    displayName: "Gold Mine",
    category: "cave",
    aliases: ["gold_mine", "simulated_gold_mine"],
    acoustics: { volumeM3: 42000, surfaceAreaM2: 7600, meanAbsorptionAlpha: 0.08, recommendedWetness: 0.56, earlyDelayMs: [28.4, 46.7, 71.2, 108.5] },
    physics: { kineticFrictionMu: 0.69, staticFrictionMu: 0.8, windResistanceFactor: 0.05 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.4 }
  },
  {
    id: "silver_mine",
    indexKey: "Silver_Mine",
    displayName: "Silver Mine",
    category: "cave",
    aliases: ["silver_mine", "simulated_silver_mine"],
    acoustics: { volumeM3: 42000, surfaceAreaM2: 7600, meanAbsorptionAlpha: 0.08, recommendedWetness: 0.56, earlyDelayMs: [28.4, 46.7, 71.2, 108.5] },
    physics: { kineticFrictionMu: 0.69, staticFrictionMu: 0.8, windResistanceFactor: 0.05 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.4 }
  },
  {
    id: "emerald_mine",
    indexKey: "Emerald_Mine",
    displayName: "Emerald Mine",
    category: "cave",
    aliases: ["emerald_mine", "simulated_emerald_mine"],
    acoustics: { volumeM3: 42000, surfaceAreaM2: 7600, meanAbsorptionAlpha: 0.08, recommendedWetness: 0.56, earlyDelayMs: [28.4, 46.7, 71.2, 108.5] },
    physics: { kineticFrictionMu: 0.69, staticFrictionMu: 0.8, windResistanceFactor: 0.05 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.4 }
  },
  {
    id: "diamond_mine",
    indexKey: "Diamond_Mine",
    displayName: "Diamond Mine",
    category: "cave",
    aliases: ["diamond_mine", "simulated_diamond_mine"],
    acoustics: { volumeM3: 42000, surfaceAreaM2: 7600, meanAbsorptionAlpha: 0.08, recommendedWetness: 0.56, earlyDelayMs: [28.4, 46.7, 71.2, 108.5] },
    physics: { kineticFrictionMu: 0.69, staticFrictionMu: 0.8, windResistanceFactor: 0.05 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.4 }
  },
  {
    id: "salt_mine",
    indexKey: "Salt_Mine",
    displayName: "Salt Mine",
    category: "cave",
    aliases: ["salt_mine", "simulated_salt_mine"],
    acoustics: { volumeM3: 42000, surfaceAreaM2: 7600, meanAbsorptionAlpha: 0.09, recommendedWetness: 0.54, earlyDelayMs: [28.4, 46.7, 71.2, 108.5] },
    physics: { kineticFrictionMu: 0.66, staticFrictionMu: 0.77, windResistanceFactor: 0.05 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.4 }
  },
  {
    id: "floor_foyer",
    indexKey: "Floor_Foyer",
    displayName: "Manor Foyer",
    category: "manor",
    aliases: ["foyer", "hallway", "corridor", "stone_room", "manor"],
    acoustics: { volumeM3: 18500, surfaceAreaM2: 4900, meanAbsorptionAlpha: 0.14, recommendedWetness: 0.44, earlyDelayMs: [14.2, 23.8, 37.5, 52.1] },
    physics: { kineticFrictionMu: 0.84, staticFrictionMu: 0.92, windResistanceFactor: 0.02 },
    wildlife: { allowMooseAndMonkeys: false, allowFeralPigs: false, baseFeralPigDensity: 0.0 }
  }
];

const arenaMap = new Map<string, CanonicalArenaDescriptor>();
for (const descriptor of BUILTIN_CANONICAL_ARENAS) {
  arenaMap.set(descriptor.id.toLowerCase(), descriptor);
}

/**
 * Registers a brand-new arena dynamically in O(1) without editing hardcoded switches.
 */
export function registerCanonicalArena(descriptor: CanonicalArenaDescriptor): void {
  const key = descriptor.id.trim().toLowerCase();
  if (!key) return;
  arenaMap.set(key, descriptor);
}

/**
 * Resolves any arena ID (built-in, alias, or newly registered custom arena) deterministically.
 */
export function resolveCanonicalArena(placeId: string): CanonicalArenaDescriptor {
  const normalized = (placeId || "garden").trim().toLowerCase();
  const exact = arenaMap.get(normalized);
  if (exact) return exact;

  for (const descriptor of arenaMap.values()) {
    for (const alias of descriptor.aliases) {
      if (normalized.includes(alias.toLowerCase())) {
        return descriptor;
      }
    }
  }
  return arenaMap.get("garden")!;
}

/**
 * Computes live Sabine RT60 reverberation time for any registered arena via the compiled WebAssembly kernel.
 */
export function computeArenaSabineRT60Wasm(placeId: string): number {
  const arena = resolveCanonicalArena(placeId);
  const wasm = SpatialPhysicsWasmEngine.getKernel();
  return wasm.sabine_rt60(
    arena.acoustics.volumeM3,
    arena.acoustics.surfaceAreaM2,
    arena.acoustics.meanAbsorptionAlpha
  );
}

export function listCanonicalArenas(): CanonicalArenaDescriptor[] {
  return Array.from(arenaMap.values());
}

export function listCanonicalArenaIndexKeys(): string[] {
  return Array.from(arenaMap.values())
    .filter((a) => a.id !== "floor_foyer")
    .map((a) => a.indexKey);
}
