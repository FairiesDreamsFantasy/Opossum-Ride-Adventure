/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Shared Scientific Biomechanics & Ethology Interfaces for Individual Monkey AI Modules.
 * Supports BOTH mounted riders (coupled to moose kinematics) and loose roaming primates
 * across Forests, Orchards, Farms, Crop/Vegetable Fields, Caves/Mines, Mountains, Plains,
 * Deserts, Wilderness, and AI-Generated arenas.
 */

import { Opponent } from "../../../../../../../types";

export type MonkeyVocalKind = "screech" | "hoot" | "pant_hoot" | "alarm" | "coo" | "none";

export type MonkeyBiomeClass =
  | "forest_canopy"
  | "orchard_grove"
  | "crop_field"
  | "farm_pasture"
  | "cave_mine"
  | "mountain_rock"
  | "desert_arid"
  | "open_plain"
  | "aquatic_shore"
  | "urban_temple";

export interface IndividualMonkeyMountedContext {
  readonly opp: Opponent;
  readonly deltaSec: number;
  readonly distanceToPlayer: number;
  readonly biome: MonkeyBiomeClass;
  readonly mooseSpeed: number;
  readonly mooseIsCharging: boolean;
  readonly mooseState: NonNullable<Opponent["mooseState"]>;
  readonly gripStability: number; // 0..1 rider balance stability
  readonly timerSec: number;
}

export interface IndividualMonkeyMountedDecision {
  readonly desiredBehavior: NonNullable<Opponent["monkeyBehavior"]>;
  readonly gripDelta: number;
  readonly provocationImpulse: number; // Adds arousal to mount when teasing
  readonly vocalKind: MonkeyVocalKind;
  readonly pitchScale: number;
}

export interface IndividualMonkeyLooseContext {
  readonly id: number;
  readonly z: number;
  readonly lane: number;
  readonly xOffset: number;
  readonly heightOffset: number;
  readonly playerZ: number;
  readonly playerLane: number;
  readonly playerY: number;
  readonly deltaSec: number;
  readonly biome: MonkeyBiomeClass;
  readonly troopForceX: number; // Boids separation from nearby loose monkeys
  readonly stateElapsedMs: number;
  readonly currentState: string;
}

export interface IndividualMonkeyLooseDecision {
  readonly nextState: string;
  readonly desiredLane: number;
  readonly desiredSpeedZ: number;
  readonly desiredHeightOffset: number;
  readonly vocalKind: MonkeyVocalKind;
  readonly pitchScale: number;
  readonly shouldEmitVocal: boolean;
}

export interface IndividualMonkeyAIProfile {
  readonly id: string;
  readonly name: string;
  readonly gender: "Male" | "Female";
  readonly heightM: number;
  readonly massKg: number;
  readonly agilityScale: number;
  readonly provocationBias: number; // 0..1 tendency to tease moose & opossum
  readonly gripStrength: number; // 0..1 resistance to being tossed during moose bucks/charges
  readonly rallyRadiusM: number; // Social vocalization reach
  readonly desertAdapted: boolean;
  readonly evaluateMounted: (ctx: IndividualMonkeyMountedContext) => IndividualMonkeyMountedDecision;
  readonly evaluateLoose: (ctx: IndividualMonkeyLooseContext) => IndividualMonkeyLooseDecision;
}
