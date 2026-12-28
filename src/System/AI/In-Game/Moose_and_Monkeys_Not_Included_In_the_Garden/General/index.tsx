/**
 * Scientific rules for arena opponent & wildlife habitat filtering.
 * - Peaceful Gardens & Sanctuaries: Neither moose nor monkeys are allowed.
 * - Manor Interiors (floor_foyer, stone_corridor, stone_room, generic): Wild moose & monkeys excluded.
 * - Deserts & Very Hot AI-Generated Climates (`Moose-Free_Desert`): Moose are ALWAYS excluded
 *   due to Alces alces thermodynamic hyperthermia, while desert-adapted loose monkeys ARE allowed.
 * - All Temperate, Boreal, Mountain, Cave, Mine, Orchard, Farm, Field, Aquatic, and cool AI Arenas:
 *   Full moose & monkey habitats with active opossum-chatter hotspot dynamics.
 */

import { PlaceResolver } from "../../../../Engine/Resolver";
import { evaluateMooseHabitatThermodynamics } from "../../Category/Animal/Moose/Thermodynamics";

export const MOOSE_ALLOWED_PLACES = [
  "forest",
  "mountains",
  "cave",
  "plain",
  "farm",
  "crop_field",
  "vegetable_field",
  "the_grand_orchard",
  "quarry",
  "temple",
  "city",
  "gold_mine"
] as const;

export type AllowedMoosePlace = typeof MOOSE_ALLOWED_PLACES[number];

const MANOR_INTERIOR_PLACES = new Set([
  "floor_foyer",
  "stone_corridor",
  "stone_room",
  "generic"
]);

/**
 * Validates whether Moose (*Alces alces*) may inhabit a given place or AI-generated arena.
 * Strictly excludes peaceful sanctuaries, indoor manor rooms, deserts, and very hot climates.
 */
export function isMooseAllowedInPlace(placeId: string, levelName?: string, customSurfaceType?: string): boolean {
  if (!placeId) return false;
  const normalized = placeId.toLowerCase().trim();

  if (MANOR_INTERIOR_PLACES.has(normalized)) return false;
  if (!PlaceResolver.isEnemyAllowed(normalized)) return false;

  const thermal = evaluateMooseHabitatThermodynamics(normalized, levelName, customSurfaceType);
  return thermal.allowMoose;
}

/**
 * Validates whether Monkeys (mounted or loose arid/wild primates) may inhabit a given place.
 * Excludes peaceful sanctuaries and manor interiors, while permitting desert-adapted monkeys in deserts.
 */
export function isMonkeyAllowedInPlace(placeId: string, levelName?: string, customSurfaceType?: string): boolean {
  if (!placeId) return false;
  const normalized = placeId.toLowerCase().trim();

  if (MANOR_INTERIOR_PLACES.has(normalized)) return false;
  if (!PlaceResolver.isEnemyAllowed(normalized)) return false;

  const thermal = evaluateMooseHabitatThermodynamics(normalized, levelName, customSurfaceType);
  return thermal.allowMoose || thermal.allowDesertMonkeys;
}

/**
 * Backward-compatible validator for arenas supporting mounted monkeys riding moose.
 * Enforces garden sanctuary exclusion, manor exclusion, AND Moose-Free Desert / hot-climate exclusion.
 */
export function isMooseAndMonkeysAllowedInPlace(placeId: string, levelName?: string, customSurfaceType?: string): boolean {
  return isMooseAllowedInPlace(placeId, levelName, customSurfaceType);
}

/**
 * Checks if a specific level within an allowed arena supports active moose hotspot reactions.
 * Covers ALL valid moose habitats (Forest, Mountains, Cave, Mines, Orchards, Farms, Crop/Vegetable Fields,
 * Plains, Wilderness, Quarry, Aquatic biomes, and non-desert/non-hot AI-Generated arenas).
 */
export function isMooseHotspotLevel(placeId: string, levelId: number, levelName?: string): boolean {
  if (!placeId || levelId <= 0) return false;
  const normalized = placeId.toLowerCase().trim();
  return isMooseAllowedInPlace(normalized, levelName);
}

