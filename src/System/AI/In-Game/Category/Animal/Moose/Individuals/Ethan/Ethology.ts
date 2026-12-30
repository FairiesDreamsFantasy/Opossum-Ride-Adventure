/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Ethan — Individual Agile Flanking Bull Moose AI Ethology.
 * High acoustic echo responsiveness in caves/mines, early predictive lane shifts,
 * and brisk athletic acceleration.
 */

import { IndividualMooseAIProfile, IndividualMooseDecision, IndividualMooseTickContext } from "../types";
import { evaluateAquaticThermoregulationDrive } from "../../Thermodynamics";

export const ETHAN_MOOSE_AI: IndividualMooseAIProfile = {
  id: "ethan",
  name: "Ethan",
  mooseType: "Bull",
  isWildProfile: false,
  shoulderHeightM: 1.98,
  massKg: 520,
  baseTrotSpeed: 6.6,
  maxChargeSpeed: 17.8,
  baseAggression: 0.52,
  acousticSensitivity: 0.86,
  swerveSkill: 0.84,
  leapAgility: 0.72,
  staminaCapacity: 1.12,
  aquaticAffinity: 0.74,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    let desiredLane = ctx.opp.lane;
    let shouldLeapObstacle = false;

    if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.6) {
      if (
        (ctx.obstacleAhead.type === "rock" || ctx.obstacleAhead.type === "triangular_stone_fence") &&
        ctx.arousal > 0.65 &&
        ctx.stamina > 0.3
      ) {
        shouldLeapObstacle = true;
      } else {
        const preferred = ctx.nearestHerdForceX >= 0 ? 1 : -1;
        desiredLane = Math.max(-1, Math.min(1, ctx.opp.lane + preferred));
        if (desiredLane === ctx.opp.lane) desiredLane = ctx.opp.lane === 0 ? -1 : 0;
      }
    }

    const aquatic = evaluateAquaticThermoregulationDrive(ctx.habitat, ctx.bodyHeatLoad, this.aquaticAffinity);
    if (aquatic.shouldSeekWater && distToPlayer > 30 && ctx.arousal < 0.48) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.48 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? -1 : ctx.opp.lane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquatic.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.15 * ctx.deltaSec
      };
    }

    const proximity = distToPlayer < 88 ? (1 - distToPlayer / 88) : 0;
    const echoSurge = ctx.echoReverbFactor * this.acousticSensitivity * 0.42;
    const arousalDelta = (proximity * 0.42 + ctx.hotspotRisk * 0.28 + echoSurge - 0.15) * ctx.deltaSec;
    const nextArousal = Math.max(0, Math.min(1, ctx.arousal + arousalDelta));

    if (ctx.stamina < 0.14) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.55 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "snorting",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "snort",
        arousalDelta: -0.18 * ctx.deltaSec
      };
    }

    if (nextArousal >= 0.62 && distToPlayer < 92) {
      return {
        desiredSpeed: this.maxChargeSpeed * (0.78 + nextArousal * 0.22) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: nextArousal > 0.85 ? "charging_wildly" : "charging",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: nextArousal > 0.78 ? "bellow" : "grunt",
        arousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: nextArousal > 0.45 ? "bellowing" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: nextArousal > 0.48 ? "bellow" : "none",
      arousalDelta
    };
  }
};
