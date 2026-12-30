/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Kendra Curtis — Individual Female Faction Commander Monkey AI Ethology.
 * Authentic profile: 6 ft 10 in (2.08 m), 175 lbs (79.4 kg), Female (mounts Bull moose).
 * Higher center-of-mass balance dynamics, wide-radius commanding troop-rally vocalizations,
 * territorial blockade positioning, and disciplined intimidation when riding Bull moose.
 */

import {
  IndividualMonkeyAIProfile,
  IndividualMonkeyLooseContext,
  IndividualMonkeyLooseDecision,
  IndividualMonkeyMountedContext,
  IndividualMonkeyMountedDecision
} from "../types";

export const KENDRA_CURTIS_MONKEY_AI: IndividualMonkeyAIProfile = {
  id: "kendra_curtis",
  name: "Kendra Curtis",
  gender: "Female",
  heightM: 2.083, // 6'10"
  massKg: 79.4, // 175 lbs
  agilityScale: 1.32,
  provocationBias: 0.84,
  gripStrength: 0.74, // Taller center of mass makes severe moose bucking riskier
  rallyRadiusM: 88, // Wide commanding troop-rally radius
  desertAdapted: false,

  evaluateMounted(ctx: IndividualMonkeyMountedContext): IndividualMonkeyMountedDecision {
    if (ctx.opp.monkeyBehavior === "tossed" || ctx.opp.monkeyBehavior === "scattered") {
      return {
        desiredBehavior: ctx.opp.monkeyBehavior,
        gripDelta: -0.5 * ctx.deltaSec,
        provocationImpulse: 0,
        vocalKind: "alarm",
        pitchScale: 1.18
      };
    }

    // Taller center of mass amplifies destabilization torque during violent bucking/crashes
    if (ctx.mooseState === "crashed" || ctx.mooseState === "bucking" || ctx.mooseState === "tossing_rider") {
      const nextGrip = ctx.gripStability - 0.68 * ctx.deltaSec;
      if (nextGrip < 0.22) {
        return {
          desiredBehavior: "tossed",
          gripDelta: -0.7 * ctx.deltaSec,
          provocationImpulse: 0.15,
          vocalKind: "alarm",
          pitchScale: 1.22
        };
      }
    }

    // Commanding blockade & rally behavior on Bull moose (Payton, Ethan, Darrell, Balthazar)
    if (ctx.distanceToPlayer < this.rallyRadiusM) {
      return {
        desiredBehavior: ctx.mooseIsCharging ? "surrounding" : "teasing",
        gripDelta: -0.02 * ctx.deltaSec,
        provocationImpulse: 0.28 * ctx.deltaSec, // Strongly drives Bull moose territoriality
        vocalKind: ctx.mooseIsCharging ? "alarm" : "hoot",
        pitchScale: 1.15
      };
    }

    return {
      desiredBehavior: "riding_normally",
      gripDelta: 0.16 * ctx.deltaSec,
      provocationImpulse: 0.05 * ctx.deltaSec,
      vocalKind: "none",
      pitchScale: 1.14
    };
  },

  evaluateLoose(ctx: IndividualMonkeyLooseContext): IndividualMonkeyLooseDecision {
    const dist = Math.abs(ctx.z - ctx.playerZ);
    let desiredLane = ctx.lane;

    // Faction commander holds ground longer to blockade, then steps briskly aside at close quarters
    if (dist < 14 && ctx.lane === ctx.playerLane) {
      desiredLane = ctx.lane === 0 ? (ctx.troopForceX >= 0 ? 1 : -1) : 0;
      return {
        nextState: "evasive_leap",
        desiredLane,
        desiredSpeedZ: -4.2,
        desiredHeightOffset: 1.4,
        vocalKind: "alarm",
        pitchScale: 1.18,
        shouldEmitVocal: ctx.stateElapsedMs > 1000
      };
    }

    if (dist < 70) {
      return {
        nextState: "chattering_tease",
        desiredLane,
        desiredSpeedZ: 1.2,
        desiredHeightOffset: 0.2,
        vocalKind: "hoot",
        pitchScale: 1.15,
        shouldEmitVocal: ctx.stateElapsedMs > 2400
      };
    }

    return {
      nextState: "roaming_female",
      desiredLane,
      desiredSpeedZ: 1.5,
      desiredHeightOffset: 0,
      vocalKind: "none",
      pitchScale: 1.14,
      shouldEmitVocal: false
    };
  }
};
