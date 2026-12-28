/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Scientific Moose (*Alces alces*) Thermodynamics, Arid Exclusion & Aquatic Thermoregulation Engine.
 * Enforces `MooseFreeDesertEntry` across canonical deserts AND hot AI-generated arenas,
 * while modeling aquatic cooling (lakes, rivers, oceans, wetlands), submerged macrophyte browsing,
 * and tabanid (horse-fly) evasion in water.
 */

import { MooseFreeDesertEntry } from "../../../../Moose-Free_Desert";
import { PlaceResolver } from "../../../../../../Engine/Resolver";

export interface MooseThermalHabitatAssessment {
  readonly placeId: string;
  readonly ambientTempC: number;
  readonly upperCriticalTempC: number; // ~14°C summer UCT for Alces alces
  readonly criticalThermalMaxC: number; // ~35°C acute hyperthermia onset
  readonly isDesertOrArid: boolean;
  readonly isHotClimate: boolean;
  readonly allowMoose: boolean;
  readonly allowDesertMonkeys: boolean;
  readonly exclusionReason: string | null;
  readonly hasAquaticRefuge: boolean;
  readonly aquaticBodyType: "none" | "lake" | "river" | "ocean" | "wetland" | "stream";
  readonly aquaticCoolingFactor: number; // 0 = dry, up to 1.0 = full water immersion (~25x air convective cooling)
  readonly horseFlyPressure: number; // 0..1 tabanid biting fly intensity on land
  readonly submergedMacrophyteDensity: number; // 0..1 edible aquatic plant availability
  readonly thermalStressIndex: number; // 0 (cool/comfortable) .. 1 (severe thermal stress)
  readonly knowledgeReference: typeof MooseFreeDesertEntry;
}

const DESERT_AND_ARID_TOKENS = [
  "desert",
  "sahara",
  "mojave",
  "gobi",
  "kalahari",
  "atacama",
  "sonora",
  "namib",
  "dune",
  "dunes",
  "erg",
  "salt_pan",
  "saltpan",
  "mesa",
  "wadi",
  "badlands",
  "arroyo",
  "arid",
  "oasis",
  "cactus",
  "sand_sea",
  "sandstorm",
  "red_rock_desert"
] as const;

const EXTREME_HEAT_TOKENS = [
  "volcano",
  "volcanic",
  "lava",
  "magma",
  "inferno",
  "scorching",
  "scorch",
  "sunbaked",
  "heatwave",
  "furnace",
  "caldera",
  "blistering",
  "thermal_vent",
  "boiling",
  "hot_spring_desert",
  "equatorial_heat",
  "sweltering",
  "torrid",
  "sizzling",
  "baked",
  "pyroclastic"
] as const;

const AQUATIC_BODY_RULES: ReadonlyArray<{
  tokens: readonly string[];
  body: "lake" | "river" | "ocean" | "wetland" | "stream";
  cooling: number;
  macrophytes: number;
  tempOffsetC: number;
}> = [
  {
    tokens: ["ocean", "sea", "coast", "coastal", "beach", "bay", "fjord", "estuary", "tidal", "lagoon", "shore"],
    body: "ocean",
    cooling: 0.96,
    macrophytes: 0.72,
    tempOffsetC: -4.0
  },
  {
    tokens: ["lake", "pond", "loch", "reservoir", "basin", "kettle_lake"],
    body: "lake",
    cooling: 0.94,
    macrophytes: 0.92,
    tempOffsetC: -3.5
  },
  {
    tokens: ["river", "floodplain", "delta", "rapids", "riverbank", "waterway"],
    body: "river",
    cooling: 0.90,
    macrophytes: 0.85,
    tempOffsetC: -3.0
  },
  {
    tokens: ["bayou", "marsh", "swamp", "wetland", "bog", "fen", "mire", "rice_field", "rice"],
    body: "wetland",
    cooling: 0.82,
    macrophytes: 0.95,
    tempOffsetC: -1.5
  },
  {
    tokens: ["stream", "creek", "brook", "waterfall", "spring", "taiga", "forest_stream"],
    body: "stream",
    cooling: 0.75,
    macrophytes: 0.78,
    tempOffsetC: -2.5
  }
];

const COLD_CLIMATE_TOKENS = [
  "snow",
  "ice",
  "glacial",
  "glacier",
  "tundra",
  "arctic",
  "alpine",
  "taiga",
  "frost",
  "winter",
  "timberline",
  "mountain",
  "mountains",
  "pine",
  "boreal"
] as const;

/**
 * Evaluates real thermodynamic & ecological constraints for Alces alces in any canonical or AI-generated place.
 */
export function evaluateMooseHabitatThermodynamics(
  placeId: string,
  levelName?: string,
  customSurfaceType?: string
): MooseThermalHabitatAssessment {
  const pid = (placeId || "").trim().toLowerCase();
  const combinedText = `${pid} ${(levelName || "").trim().toLowerCase()}`;
  const resolved = PlaceResolver.resolvePlace(pid, levelName);
  const surface = (customSurfaceType || resolved?.surfaceType || "dirt").toLowerCase();

  const matchesDesertToken = DESERT_AND_ARID_TOKENS.some((t) => combinedText.includes(t));
  const matchesExtremeHeatToken = EXTREME_HEAT_TOKENS.some((t) => combinedText.includes(t));

  // Distinguish hot sandy desert from cool ocean/lake shore sand
  const hasAquaticMatch = AQUATIC_BODY_RULES.find((rule) =>
    rule.tokens.some((t) => combinedText.includes(t))
  );
  const isCold = COLD_CLIMATE_TOKENS.some((t) => combinedText.includes(t));

  const isSandWithoutWater = surface === "sand" && !hasAquaticMatch && !isCold;
  const isDesertOrArid = matchesDesertToken || isSandWithoutWater;
  const isHotClimate = matchesExtremeHeatToken || isDesertOrArid;

  // Estimate biome ambient air temperature (°C) using physical climatology bands
  let ambientTempC = 14.0;
  if (matchesExtremeHeatToken) {
    ambientTempC = 44.0;
  } else if (isDesertOrArid) {
    ambientTempC = 41.0;
  } else if (pid.includes("cave") || pid.includes("mine") || pid.includes("grotto") || pid.includes("cavern")) {
    ambientTempC = 10.5; // Subterranean geothermal equilibrium
  } else if (isCold) {
    ambientTempC = 4.0;
  } else if (pid.includes("forest") || pid.includes("redwood") || pid.includes("maple")) {
    ambientTempC = 15.0; // Shaded forest canopy
  } else if (pid.includes("orchard") || pid.includes("grove")) {
    ambientTempC = 18.0;
  } else if (pid.includes("farm") || pid.includes("crop_field") || pid.includes("vegetable_field") || pid.includes("_field")) {
    ambientTempC = 20.0;
  } else if (pid.includes("plain") || pid.includes("prairie") || pid.includes("meadow") || pid.includes("steppe")) {
    ambientTempC = 21.0;
  } else if (pid.includes("savannah") || pid.includes("savanna")) {
    ambientTempC = 32.0; // Hot tropical grassland — triggers hot-climate exclusion for Alces alces
  } else if (pid.includes("quarry") || pid.includes("canyon")) {
    ambientTempC = 22.0;
  } else if (pid.includes("temple") || pid.includes("city")) {
    ambientTempC = 19.0;
  }

  if (hasAquaticMatch && !isDesertOrArid && !matchesExtremeHeatToken) {
    ambientTempC += hasAquaticMatch.tempOffsetC;
  }

  const upperCriticalTempC = 14.0; // Renecker & Hudson (1986) summer UCT for Alces alces
  const criticalThermalMaxC = 30.0; // Sustained ambient limit without deep cold-water refugia

  const exceedsThermalCeiling = ambientTempC >= criticalThermalMaxC;
  const allowMoose = !isDesertOrArid && !matchesExtremeHeatToken && !exceedsThermalCeiling;

  // Desert-adapted primates (hamadryas baboons, patas monkeys) thrive in arid/desert habitats,
  // though volcanic/lava/magma hazards remain uninhabitable even for them.
  const allowDesertMonkeys = isDesertOrArid && !matchesExtremeHeatToken;

  let exclusionReason: string | null = null;
  if (!allowMoose) {
    exclusionReason = isDesertOrArid
      ? `${MooseFreeDesertEntry.title}: Ambient ${ambientTempC.toFixed(1)}°C exceeds Alces alces upper critical temperature (${upperCriticalTempC}°C), causing acute hyperthermia.`
      : `Hot-Climate Exclusion: Ambient ${ambientTempC.toFixed(1)}°C exceeds moose sustainable thermal budget (${criticalThermalMaxC}°C).`;
  }

  // Horse-fly (Tabanidae) activity peaks in warm (16°C–28°C), open or humid woodland/wetland biomes
  let horseFlyPressure = 0;
  if (allowMoose && !pid.includes("cave") && !pid.includes("mine") && ambientTempC >= 13.0) {
    const tempFactor = Math.max(0, Math.min(1, (ambientTempC - 13.0) / 13.0));
    const humidityBoost = hasAquaticMatch ? 0.35 : (pid.includes("forest") || pid.includes("farm") ? 0.2 : 0.1);
    horseFlyPressure = Math.max(0, Math.min(1, tempFactor * 0.7 + humidityBoost));
  }

  const thermalStressIndex = Math.max(
    0,
    Math.min(1, (ambientTempC - upperCriticalTempC) / (criticalThermalMaxC - upperCriticalTempC))
  );

  return {
    placeId: pid,
    ambientTempC,
    upperCriticalTempC,
    criticalThermalMaxC,
    isDesertOrArid,
    isHotClimate: isHotClimate || exceedsThermalCeiling,
    allowMoose,
    allowDesertMonkeys,
    exclusionReason,
    hasAquaticRefuge: Boolean(hasAquaticMatch),
    aquaticBodyType: hasAquaticMatch ? hasAquaticMatch.body : "none",
    aquaticCoolingFactor: hasAquaticMatch ? hasAquaticMatch.cooling : 0,
    horseFlyPressure,
    submergedMacrophyteDensity: hasAquaticMatch ? hasAquaticMatch.macrophytes : 0,
    thermalStressIndex,
    knowledgeReference: MooseFreeDesertEntry
  };
}

/**
 * Computes whether a moose should seek aquatic immersion (swimming/wading in lakes, rivers, oceans)
 * to dissipate metabolic heat, consume underwater plants, and escape horse flies.
 */
export function evaluateAquaticThermoregulationDrive(
  habitat: MooseThermalHabitatAssessment,
  bodyHeatLoad: number, // 0..1 accumulated metabolic heat from running/charging
  aquaticAffinity: number // 0..1 individual moose preference
): {
  shouldSeekWater: boolean;
  coolingRatePerSec: number;
  submergedForagingActive: boolean;
  horseFlyReliefFactor: number;
  driveScore: number;
} {
  if (!habitat.hasAquaticRefuge) {
    return {
      shouldSeekWater: false,
      coolingRatePerSec: 0.04, // Normal evaporative panting/nasal cooling on dry land
      submergedForagingActive: false,
      horseFlyReliefFactor: 0,
      driveScore: 0
    };
  }

  // Combined biological drive: thermal dissipation + biting horse-fly evasion + aquatic plant nutrition
  const thermalDrive = Math.min(1, habitat.thermalStressIndex * 0.60 + bodyHeatLoad * 0.75);
  const flyDrive = habitat.horseFlyPressure * 0.55;
  const forageDrive = habitat.submergedMacrophyteDensity * 0.55 * aquaticAffinity;
  const driveScore = Math.min(1, thermalDrive * 0.55 + flyDrive * 0.30 + forageDrive * 0.30 + aquaticAffinity * 0.15);

  const shouldSeekWater = driveScore >= 0.48;
  // Water conducts heat ~25x faster than air; immersion drops metabolic heat load rapidly and removes horse flies
  const coolingRatePerSec = shouldSeekWater ? 0.22 * habitat.aquaticCoolingFactor : 0.05;
  const submergedForagingActive = shouldSeekWater && habitat.submergedMacrophyteDensity >= 0.6;
  const horseFlyReliefFactor = shouldSeekWater ? 0.95 : 0;

  return {
    shouldSeekWater,
    coolingRatePerSec,
    submergedForagingActive,
    horseFlyReliefFactor,
    driveScore
  };
}
