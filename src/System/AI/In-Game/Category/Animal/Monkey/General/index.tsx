/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { AnimalItem, Opponent } from "../../../../../../../types";
import { SpatialPhysicsWasmEngine } from "../../../../../../Engine/Science/WebAssembly/SpatialPhysicsWasm";
import { MonkeyBehaviorEngine, MonkeyBehaviorState, MonkeyBehaviorConfig } from "../Behaviors";
import { MonkeyAcrobaticsEngine } from "../Acrobatics";
import { MonkeyNavigator, MonkeyNavBounds } from "../Navigation";
import {
  MonkeyBiomeClass,
  MonkeyVocalKind,
  resolveIndividualMonkeyAI
} from "../Individuals";
import { evaluateMooseHabitatThermodynamics } from "../../Moose/Thermodynamics";

export interface MountedMonkeyAITickResult {
  readonly shouldEmitVocal: boolean;
  readonly vocalKind: MonkeyVocalKind;
  readonly pitchScale: number;
  readonly provocationImpulse: number;
  readonly biome: MonkeyBiomeClass;
}

export interface LooseMonkeyAITickResult {
  readonly shouldEmitVocal: boolean;
  readonly vocalKind: MonkeyVocalKind;
  readonly pitchScale: number;
  readonly distanceToPlayer: number;
  readonly biome: MonkeyBiomeClass;
  readonly switchedLane: boolean;
}

function safeNum(val: number, fallback: number): number {
  return Number.isFinite(val) ? val : fallback;
}

/**
 * Classifies any canonical or AI-generated place into a behavioral primate biome.
 */
export function classifyMonkeyBiome(placeId: string, levelName?: string): MonkeyBiomeClass {
  const pid = (placeId || "").trim().toLowerCase();
  const combined = `${pid} ${(levelName || "").trim().toLowerCase()}`;
  const thermal = evaluateMooseHabitatThermodynamics(pid, levelName);

  if (thermal.isDesertOrArid) return "desert_arid";
  if (pid.includes("cave") || pid.includes("mine") || pid.includes("grotto") || pid.includes("cavern")) return "cave_mine";
  if (pid.includes("orchard") || pid.includes("grove")) return "orchard_grove";
  if (pid.includes("forest") || pid.includes("jungle") || pid.includes("taiga") || pid.includes("redwood") || pid.includes("bamboo")) return "forest_canopy";
  if (pid.includes("crop_field") || pid.includes("vegetable_field") || pid.includes("_field")) return "crop_field";
  if (pid.includes("farm")) return "farm_pasture";
  if (pid.includes("mountain") || pid.includes("quarry") || pid.includes("basalt") || pid.includes("gorge")) return "mountain_rock";
  if (thermal.hasAquaticRefuge) return "aquatic_shore";
  if (pid.includes("temple") || pid.includes("city")) return "urban_temple";
  if (combined.includes("plain") || combined.includes("prairie") || combined.includes("meadow")) return "open_plain";
  return "open_plain";
}

export class MonkeyAIController {
  public static Behaviors = MonkeyBehaviorEngine;
  public static Acrobatics = MonkeyAcrobaticsEngine;
  public static Navigation = MonkeyNavigator;
  public static classifyBiome = classifyMonkeyBiome;

  /**
   * Scientific tick loop for standalone 3D monkey instances (preserved backward-compatible API).
   */
  public static updateMonkeyAI(
    monkey: {
      x: number;
      y: number;
      z: number;
      baseSpeed: number;
      direction: 1 | -1;
      behaviorState: MonkeyBehaviorState;
      stateElapsedMs: number;
    },
    player: { x: number; y: number; z: number },
    bounds: MonkeyNavBounds,
    deltaSec: number,
    seed: number
  ) {
    const distToPlayer = Math.sqrt(
      Math.pow(player.x - monkey.x, 2) + Math.pow(player.y - monkey.y, 2) + Math.pow(player.z - monkey.z, 2)
    );

    const { nextState, triggerChatter } = MonkeyBehaviorEngine.evaluateBehaviorState(
      monkey.behaviorState,
      distToPlayer,
      monkey.stateElapsedMs,
      seed
    );

    if (nextState !== monkey.behaviorState) {
      monkey.behaviorState = nextState;
      monkey.stateElapsedMs = 0;
    } else {
      monkey.stateElapsedMs += deltaSec * 1000;
    }

    const { nextX, nextY, nextZ, nextDirection } = MonkeyNavigator.computeNextPosition(
      monkey.x, monkey.y, monkey.z, monkey.baseSpeed, monkey.direction,
      monkey.behaviorState, bounds, deltaSec
    );

    monkey.x = nextX;
    monkey.y = nextY;
    monkey.z = nextZ;
    monkey.direction = nextDirection;

    return {
      monkey,
      triggerChatter
    };
  }

  /**
   * Continuous biomechanical & ethological tick for a mounted monkey riding a moose.
   * Executes the rider's Individual Monkey AI (Colt Gray, Jared Andrews, Kendra Curtis, etc.),
   * couples balance/grip stability to moose charges & bucks, and animates pendulum/ballistic motion.
   */
  public static updateMountedMonkeyAI(
    opp: Opponent,
    playerZ: number,
    placeId: string,
    deltaSec: number,
    levelName?: string
  ): MountedMonkeyAITickResult {
    const dt = Math.max(0.001, Math.min(0.1, safeNum(deltaSec, 0.016)));
    const biome = classifyMonkeyBiome(placeId, levelName);
    const hasRider = Boolean(opp.monkeyName && opp.monkeyName.trim() !== "");

    if (!hasRider) {
      opp.isRiddenByMonkey = false;
      return {
        shouldEmitVocal: false,
        vocalKind: "none",
        pitchScale: 1.0,
        provocationImpulse: 0,
        biome
      };
    }

    opp.isRiddenByMonkey = true;
    const ext = opp as Opponent & {
      monkeyTimer?: number;
      monkeyLocalY?: number;
      monkeyRotation?: number;
      monkeySway?: number;
      monkeyArmSway?: number;
      monkeyFlightTime?: number;
      monkeyGripStability?: number;
      monkeyVocalCooldown?: number;
      mooseArousal?: number;
    };

    if (ext.monkeyTimer === undefined) ext.monkeyTimer = 0;
    if (ext.monkeyLocalY === undefined) ext.monkeyLocalY = 0;
    if (ext.monkeyGripStability === undefined) ext.monkeyGripStability = 1.0;
    if (ext.monkeyVocalCooldown === undefined) ext.monkeyVocalCooldown = 2.0 + (opp.id % 3) * 0.8;

    ext.monkeyTimer += dt;
    const distanceToPlayer = Math.abs(opp.z - playerZ);
    const gender: "Male" | "Female" = opp.monkeyGender || (opp.mooseType === "Bull" ? "Female" : "Male");
    const profile = resolveIndividualMonkeyAI(opp.monkeyName, gender, biome === "desert_arid");

    const decision = profile.evaluateMounted({
      opp,
      deltaSec: dt,
      distanceToPlayer,
      biome,
      mooseSpeed: opp.speed,
      mooseIsCharging: opp.isCharging,
      mooseState: opp.mooseState || "idle",
      gripStability: ext.monkeyGripStability,
      timerSec: ext.monkeyTimer
    });

    ext.monkeyGripStability = Math.max(0, Math.min(1, safeNum(ext.monkeyGripStability + decision.gripDelta, 1.0)));

    // Apply provocation feedback onto the moose's live arousal state
    if (decision.provocationImpulse > 0 && ext.mooseArousal !== undefined && !opp.isAngelica) {
      ext.mooseArousal = Math.min(1, ext.mooseArousal + decision.provocationImpulse);
    }

    // Preserve active tossed flight until landing, otherwise adopt decision
    if (opp.monkeyBehavior !== "tossed" && opp.monkeyBehavior !== "scattered") {
      opp.monkeyBehavior = decision.desiredBehavior;
    }

    // Compute biomechanical acrobatics offsets (pendulum swing, parabolic flip, climb, or ballistic toss)
    if (opp.monkeyBehavior === "tossed") {
      ext.monkeyFlightTime = (ext.monkeyFlightTime || 0) + dt;
      const flightDuration = 1.85;
      const t = ext.monkeyFlightTime;
      if (t < flightDuration) {
        const peakHeight = 148;
        ext.monkeyLocalY = -peakHeight * 4 * (t / flightDuration) * (1 - t / flightDuration);
        ext.monkeyRotation = (ext.monkeyRotation || 0) + dt * 14.5;
        ext.monkeyArmSway = 45;
      } else {
        opp.monkeyBehavior = "scattered";
        ext.monkeyLocalY = 0;
        ext.monkeyRotation = 0;
        ext.monkeyArmSway = 0;
      }
    } else if (opp.monkeyBehavior === "climbing" || opp.monkeyBehavior === "wall_running") {
      const vec = MonkeyAcrobaticsEngine.computeAcrobaticMotion("swing", ext.monkeyTimer * profile.agilityScale * 0.7, {
        x: 0,
        y: 0,
        z: 0
      });
      ext.monkeyLocalY = -18 + Math.sin(ext.monkeyTimer * 8.5) * 9;
      ext.monkeySway = vec.offsetX * 0.14;
      ext.monkeyArmSway = Math.sin(ext.monkeyTimer * 10) * 22;
      ext.monkeyRotation = (vec.rotationDegrees * Math.PI) / 180 * 0.25;
    } else if (opp.monkeyBehavior === "jumping") {
      const vec = MonkeyAcrobaticsEngine.computeAcrobaticMotion("flip", ext.monkeyTimer * 0.8, { x: 0, y: 0, z: 0 });
      ext.monkeyLocalY = -Math.abs(vec.offsetZ);
      ext.monkeyRotation = Math.sin(ext.monkeyTimer * 5.0) * 0.28;
      ext.monkeyArmSway = 26;
    } else if (opp.monkeyBehavior === "teasing" || opp.monkeyBehavior === "surrounding") {
      ext.monkeyLocalY = Math.sin(ext.monkeyTimer * 6.0) * 4 - 4;
      ext.monkeySway = Math.cos(ext.monkeyTimer * 4.5) * 6;
      ext.monkeyArmSway = Math.sin(ext.monkeyTimer * 7.5) * 24;
      ext.monkeyRotation = Math.sin(ext.monkeyTimer * 4.5) * 0.12;
    } else {
      const idleFreq = 1.9 * profile.agilityScale * 0.7;
      ext.monkeyLocalY = Math.sin(ext.monkeyTimer * idleFreq) * 2.2;
      ext.monkeySway = Math.cos(ext.monkeyTimer * idleFreq * 0.75) * 3.0;
      ext.monkeyArmSway = Math.sin(ext.monkeyTimer * idleFreq * 0.55) * 10;
      ext.monkeyRotation = 0;
    }

    ext.monkeyVocalCooldown -= dt;
    let shouldEmitVocal = false;
    if (distanceToPlayer < profile.rallyRadiusM && decision.vocalKind !== "none" && ext.monkeyVocalCooldown <= 0) {
      shouldEmitVocal = true;
      ext.monkeyVocalCooldown = 2.6 + (opp.id % 3) * 0.9;
    }

    return {
      shouldEmitVocal,
      vocalKind: decision.vocalKind,
      pitchScale: decision.pitchScale,
      provocationImpulse: decision.provocationImpulse,
      biome
    };
  }

  /**
   * Continuous live AI tick for loose unmounted monkeys (`species === "monkey"` in `animals[]`).
   * Runs in Crop Fields, Vegetable Fields, Orchards, Farms, Forests, Wilderness, Deserts, and AI-Generated arenas!
   */
  public static updateLooseMonkeyAI(
    animal: AnimalItem,
    allAnimals: AnimalItem[],
    playerZ: number,
    playerLane: number,
    playerY: number,
    placeId: string,
    targetDistance: number,
    deltaSec: number,
    levelName?: string
  ): LooseMonkeyAITickResult {
    const dt = Math.max(0.001, Math.min(0.1, safeNum(deltaSec, 0.016)));
    const kernel = SpatialPhysicsWasmEngine.getKernel();
    const biome = classifyMonkeyBiome(placeId, levelName);

    if (animal.stateElapsedMs === undefined) animal.stateElapsedMs = 0;
    if (animal.patrolOriginZ === undefined) animal.patrolOriginZ = animal.z;
    if (animal.patrolDirection === undefined) animal.patrolDirection = animal.id % 2 === 0 ? 1 : -1;
    if (animal.xOffset === undefined) animal.xOffset = 0;
    if (animal.heightOffset === undefined) animal.heightOffset = 0;

    animal.stateElapsedMs += dt * 1000;

    // Boids inverse-square separation among loose monkeys
    let troopForceX = 0;
    const sepRadiusSq = 36.0; // 6 m
    for (let i = 0; i < allAnimals.length; i++) {
      const other = allAnimals[i];
      if (other.id === animal.id || other.species !== "monkey") continue;
      const dz = animal.z - other.z;
      const dx = (animal.lane - other.lane) * 4.0 + ((animal.xOffset || 0) - (other.xOffset || 0));
      const distSq = dx * dx + dz * dz;
      if (distSq > 0.0001 && distSq < sepRadiusSq) {
        troopForceX += kernel.boids_sep_inv_sq(dx === 0 ? (animal.id > other.id ? 1 : -1) : dx, distSq, sepRadiusSq);
      }
    }

    const isFemale =
      animal.state === "roaming_female" ||
      (animal.name ? animal.name.toLowerCase().includes("kendra") || animal.name.toLowerCase().includes("forager") : animal.id % 2 === 0);
    const gender: "Male" | "Female" = isFemale ? "Female" : "Male";
    const profile = resolveIndividualMonkeyAI(animal.name, gender, biome === "desert_arid");

    const prevLane = animal.lane;
    const decision = profile.evaluateLoose({
      id: animal.id,
      z: animal.z,
      lane: animal.lane,
      xOffset: animal.xOffset,
      heightOffset: animal.heightOffset,
      playerZ,
      playerLane,
      playerY,
      deltaSec: dt,
      biome,
      troopForceX,
      stateElapsedMs: animal.stateElapsedMs,
      currentState: animal.state
    });

    if (decision.nextState !== animal.state) {
      animal.state = decision.nextState;
      animal.stateElapsedMs = 0;
    }

    // Apply lane shift smoothly & track switchedLane
    const targetLane = Math.max(-1, Math.min(1, Math.round(decision.desiredLane)));
    const switchedLane = targetLane !== prevLane;
    animal.lane = targetLane;

    // Keep loose patrol bounded within +/- 38m of patrolOriginZ and strictly within level track
    const minPatrolZ = Math.max(25, animal.patrolOriginZ - 38);
    const maxPatrolZ = Math.min(Math.max(120, targetDistance - 25), animal.patrolOriginZ + 38);

    const effectiveSpeedZ = decision.desiredSpeedZ * animal.patrolDirection;
    animal.z = safeNum(animal.z + effectiveSpeedZ * dt, animal.z);
    if (animal.z <= minPatrolZ) {
      animal.z = minPatrolZ;
      animal.patrolDirection = 1;
    } else if (animal.z >= maxPatrolZ) {
      animal.z = maxPatrolZ;
      animal.patrolDirection = -1;
    }

    // Smooth vertical acrobatic/perch height interpolation
    const heightDiff = decision.desiredHeightOffset - animal.heightOffset;
    animal.heightOffset = Math.max(0, safeNum(animal.heightOffset + heightDiff * Math.min(1, dt * 6.0), 0));

    // Organic lateral weave within lane
    animal.xOffset = Math.max(-1.1, Math.min(1.1, Math.sin(animal.z * 0.25 + animal.id) * 0.45));

    const distanceToPlayer = Math.abs(animal.z - playerZ);
    const shouldEmitVocal = decision.shouldEmitVocal && distanceToPlayer < profile.rallyRadiusM;

    return {
      shouldEmitVocal,
      vocalKind: decision.vocalKind,
      pitchScale: decision.pitchScale,
      distanceToPlayer,
      biome,
      switchedLane
    };
  }
}

