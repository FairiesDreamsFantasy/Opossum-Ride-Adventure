/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Jared Andrews — Individual Male High-Energy Disruptor Monkey AI Ethology.
 * Authentic profile: 4 ft 10 in (1.47 m), 155 lbs (70.3 kg).
 * Fastest acrobatic sprint & vault cadence, excels in mines, farms, crop fields, and technical terrain.
 */

import {
  IndividualMonkeyAIProfile,
  IndividualMonkeyLooseContext,
  IndividualMonkeyLooseDecision,
  IndividualMonkeyMountedContext,
  IndividualMonkeyMountedDecision
} from "../types";

export const JARED_ANDREWS_MONKEY_AI: IndividualMonkeyAIProfile = {
  id: "jared_andrews",
  name: "Jared Andrews",
  gender: "Male",
  heightM: 1.473, // 4'10"
  massKg: 70.3, // 155 lbs
  agilityScale: 1.72, // Fastest mechanical/acrobatic disruptor
  provocationBias: 0.72,
  gripStrength: 0.88,
  rallyRadiusM: 54,
  desertAdapted: false,

  evaluateMounted(ctx: IndividualMonkeyMountedContext): IndividualMonkeyMountedDecision {
    if (ctx.opp.monkeyBehavior === "tossed" || ctx.opp.monkeyBehavior === "scattered") {
      return {
        desiredBehavior: ctx.opp.monkeyBehavior,
        gripDelta: -0.4 * ctx.deltaSec,
        provocationImpulse: 0,
        vocalKind: "alarm",
        pitchScale: 0.98
      };
    }

    if (ctx.mooseState === "crashed" || ctx.mooseState === "tossing_rider") {
      return {
        desiredBehavior: ctx.biome === "cave_mine" ? "wall_running" : "jumping",
        gripDelta: -0.25 * ctx.deltaSec,
        provocationImpulse: 0.14 * ctx.deltaSec,
        vocalKind: "screech",
        pitchScale: 1.0
      };
    }

    // High-cadence acrobatic leaping & technical flanking on Cow moose
    if (ctx.distanceToPlayer < 80) {
      if (ctx.biome === "cave_mine" || ctx.biome === "mountain_rock") {
        return {
          desiredBehavior: "wall_running",
          gripDelta: 0.04 * ctx.deltaSec,
          provocationImpulse: 0.18 * ctx.deltaSec,
          vocalKind: "pant_hoot",
          pitchScale: 0.99
        };
      }
      return {
        desiredBehavior: Math.sin(ctx.timerSec * 2.2) > 0 ? "jumping" : "chasing",
        gripDelta: 0.06 * ctx.deltaSec,
        provocationImpulse: 0.16 * ctx.deltaSec,
        vocalKind: "hoot",
        pitchScale: 0.98
      };
    }

    return {
      desiredBehavior: "riding_normally",
      gripDelta: 0.22 * ctx.deltaSec,
      provocationImpulse: 0.03 * ctx.deltaSec,
      vocalKind: "none",
      pitchScale: 0.98
    };
  },

  evaluateLoose(ctx: IndividualMonkeyLooseContext): IndividualMonkeyLooseDecision {
    const dist = Math.abs(ctx.z - ctx.playerZ);
    let desiredLane = ctx.lane;

    // Proactive fast-sprint flanking & obstacle-clearing vaults
    if (dist < 28 && ctx.lane === ctx.playerLane) {
      const dir = ctx.troopForceX >= 0 ? 1 : -1;
      desiredLane = Math.max(-1, Math.min(1, ctx.lane + dir));
      if (desiredLane === ctx.lane) desiredLane = ctx.lane === 0 ? 1 : 0;
      return {
        nextState: "acrobatic_swing",
        desiredLane,
        desiredSpeedZ: -6.8,
        desiredHeightOffset: 2.2,
        vocalKind: "pant_hoot",
        pitchScale: 0.99,
        shouldEmitVocal: ctx.stateElapsedMs > 1100
      };
    }

    if (dist < 62) {
      return {
        nextState: "curious_approach",
        desiredLane,
        desiredSpeedZ: 3.6,
        desiredHeightOffset: ctx.biome === "forest_canopy" || ctx.biome === "orchard_grove" ? 2.8 : 0.6,
        vocalKind: "hoot",
        pitchScale: 0.98,
        shouldEmitVocal: ctx.stateElapsedMs > 2600
      };
    }

    return {
      nextState: "roaming_male",
      desiredLane,
      desiredSpeedZ: 2.8,
      desiredHeightOffset: 0,
      vocalKind: "none",
      pitchScale: 0.98,
      shouldEmitVocal: false
    };
  }
};
