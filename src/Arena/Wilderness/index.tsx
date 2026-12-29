/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Wilderness Arena Module: Wilderness
 * Retains all 5 biome folders, 36 sub-arena folders, native polyglot kernels, and README.md.
 */

// --- Source: C_Plus_Plus.ts ---
export class WildernessAcousticsCPP {
  public static calculateReverbDecay(altitudeMeters: number, roughness: number): number {
    return Math.max(0.2, 3.5 * (1.0 - altitudeMeters / 5000.0) * (1.0 + roughness * 0.5));
  }
}

// --- Source: C_Sharp.ts ---
export class WildernessStateMachineCSharp {
  private biomeState: string = "EXPLORING_WILDERNESS";
  public updateBiome(altitude: number): string {
    if (altitude > 3000) this.biomeState = "ALPINE_PEAK";
    else if (altitude < 200) this.biomeState = "DESERT_OR_BASIN";
    else this.biomeState = "FOREST_OR_PLAIN";
    return this.biomeState;
  }
}

// --- Source: Python.ts ---
export class WildernessTerrainModelPython {
  public static calculateErosion(slopeRad: number, rainfallMm: number): number {
    return Math.max(0.01, Math.sin(slopeRad) * rainfallMm * 0.045);
  }
}

// --- Source: Rust.ts ---
export class WildernessBufferPoolRust {
  private cache: Float64Array[] = [];
  public getBuffer(): Float64Array {
    return this.cache.pop() || new Float64Array(2048);
  }
  public returnBuffer(buf: Float64Array): void {
    if (this.cache.length < 32) this.cache.push(buf);
  }
}

// --- Source: index.tsx (Explicit biome & sub-arena re-exports to prevent cross-biome helper symbol collisions) ---
export {
  DESERT_ARENA_DESCRIPTION,
  DesertArena,
  ObsidianErgSubArena,
  SaltPanBasinSubArena,
  RedSandstoneMesaSubArena,
  OasisPalmWadiSubArena,
  QuartzSingingDunesSubArena,
  ChalkBadlandsSubArena,
  CanyonArroyoSubArena
} from "./Desert";

export {
  FOREST_ARENA_DESCRIPTION,
  ForestArena,
  OldGrowthRedwoodSubArena,
  PineNeedleRidgeSubArena,
  MossyRainforestSubArena,
  AutumnMapleHollowSubArena,
  BorealSpruceTaigaSubArena,
  BambooMistGroveSubArena,
  CypressBayouTrailSubArena
} from "./Forest";

export {
  PLAIN_ARENA_DESCRIPTION,
  PlainArena,
  TallgrassPrairieSubArena,
  SagebrushSteppeSubArena,
  GoldenSavannahSubArena,
  WildflowerMeadowSubArena,
  CoastalMoorlandSubArena,
  WindsweptTundraSubArena,
  PampasFloodplainSubArena
} from "./Plain";

export {
  MOUNTAINS_ARENA_DESCRIPTION,
  MountainsArena,
  GlacialIceRidgeSubArena,
  BasaltVolcanicCrestSubArena,
  AlpineSnowSaddleSubArena,
  SlateSwitchbackPassSubArena,
  LimestoneKarstCragSubArena,
  TimberlineMeadowSpurSubArena,
  CloudGorgeLedgeSubArena
} from "./Mountains";

export {
  WildernessCaveArena,
  LimestoneDripstoneGrottoSubArena,
  GraniteRiftCavernSubArena,
  GlacialIceCavernSubArena,
  BasaltLavaTubeSubArena,
  KarstMarbleCathedralSubArena,
  DarkSlateFissureSubArena,
  SubterraneanRiverBedSubArena,
  EchoSiltHollowSubArena
} from "./Cave";
