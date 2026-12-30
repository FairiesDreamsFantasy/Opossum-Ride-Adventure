/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Colt Gray — Individual Male Monkey AI Ethology.
 * Authentic profile: 4 ft 8 in (1.42 m), 140 lbs (63.5 kg), fugitive troublemaker.
 * High provocation & teasing frequency, erratic dodging bursts, bold balance recovery on Cow moose.
 */

import {
  IndividualMonkeyAIProfile,
  IndividualMonkeyLooseContext,
  IndividualMonkeyLooseDecision,
  IndividualMonkeyMountedContext,
  IndividualMonkeyMountedDecision
} from "../types";

export const COLT_GRAY_MONKEY_AI: IndividualMonkeyAIProfile = {
  id: "colt_gray",
  name: "Colt Gray",
  gender: "Male",
  heightM: 1.422, // 4'8"
  massKg: 63.5, // 140 lbs
  agilityScale: 1.45,
  provocationBias: 0.88,
  gripStrength: 0.78,
  rallyRadiusM: 48,
  desertAdapted: false,

  evaluateMounted(ctx: IndividualMonkeyMountedContext): IndividualMonkeyMountedDecision {
    if (ctx.opp.monkeyBehavior === "tossed" || ctx.opp.monkeyBehavior === "scattered") {
      return {
        desiredBehavior: ctx.opp.monkeyBehavior,
        gripDelta: -0.5 * ctx.deltaSec,
        provocationImpulse: 0,
        vocalKind: "screech",
        pitchScale: 0.94
      };
    }

    // Extreme moose bucking or crash destabilizes grip
    if (ctx.mooseState === "crashed" || ctx.mooseState === "tossing_rider" || ctx.mooseState === "bucking") {
      const nextGrip = ctx.gripStability - 0.55 * ctx.deltaSec;
      if (nextGrip < 0.18) {
        return {
          desiredBehavior: ctx.biome === "cave_mine" ? "wall_running" : "tossed",
          gripDelta: -0.6 * ctx.deltaSec,
          provocationImpulse: 0.12,
          vocalKind: "alarm",
          pitchScale: 0.92
        };
      }
    }

    // Colt loves to provoke his Cow moose when close to the opossum
    if (ctx.distanceToPlayer < 72) {
      if (ctx.biome === "cave_mine" && ctx.mooseIsCharging) {
        return {
          desiredBehavior: "wall_running",
          gripDelta: -0.04 * ctx.deltaSec,
          provocationImpulse: 0.24 * ctx.deltaSec,
          vocalKind: "screech",
          pitchScale: 0.93
        };
      }
      if (ctx.biome === "forest_canopy" || ctx.biome === "orchard_grove") {
        return {
          desiredBehavior: Math.sin(ctx.timerSec * 1.4) > 0.2 ? "climbing" : "teasing",
          gripDelta: 0.08 * ctx.deltaSec,
          provocationImpulse: 0.22 * ctx.deltaSec,
          vocalKind: "pant_hoot",
          pitchScale: 0.91
        };
      }
      return {
        desiredBehavior: ctx.mooseIsCharging ? "teasing" : "jumping",
        gripDelta: -0.05 * ctx.deltaSec,
        provocationImpulse: 0.26 * ctx.deltaSec,
        vocalKind: "screech",
        pitchScale: 0.94
      };
    }

    return {
      desiredBehavior: "riding_normally",
      gripDelta: 0.18 * ctx.deltaSec,
      provocationImpulse: 0.04 * ctx.deltaSec,
      vocalKind: "none",
      pitchScale: 0.94
    };
  },

  evaluateLoose(ctx: IndividualMonkeyLooseContext): IndividualMonkeyLooseDecision {
    const dist = Math.abs(ctx.z - ctx.playerZ);
    let desiredLane = ctx.lane;

    // Erratic fugitive dodge when player approaches on same lane
    if (dist < 22 && ctx.lane === ctx.playerLane) {
      const dodgeDir = ctx.troopForceX >= 0 ? 1 : -1;
      desiredLane = Math.max(-1, Math.min(1, ctx.lane + dodgeDir));
      if (desiredLane === ctx.lane) desiredLane = ctx.lane === 0 ? -1 : 0;
      return {
        nextState: "evasive_leap",
        desiredLane,
        desiredSpeedZ: -5.4,
        desiredHeightOffset: 1.8,
        vocalKind: "screech",
        pitchScale: 0.93,
        shouldEmitVocal: ctx.stateElapsedMs > 900
      };
    }

    if (dist < 55) {
      return {
        nextState: "chattering_tease",
        desiredLane,
        desiredSpeedZ: 2.2 * Math.sin(ctx.z * 0.08),
        desiredHeightOffset: ctx.biome === "forest_canopy" || ctx.biome === "orchard_grove" ? 2.4 : 0.4,
        vocalKind: "pant_hoot",
        pitchScale: 0.92,
        shouldEmitVocal: ctx.stateElapsedMs > 2200
      };
    }

    return {
      nextState: "roaming_male",
      desiredLane,
      desiredSpeedZ: 1.8,
      desiredHeightOffset: 0,
      vocalKind: "none",
      pitchScale: 0.94,
      shouldEmitVocal: false
    };
  }
};
