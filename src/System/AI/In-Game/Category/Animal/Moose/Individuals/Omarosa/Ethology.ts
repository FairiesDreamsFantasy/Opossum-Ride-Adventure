/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Omarosa — Individual Cow Moose AI Ethology.
 * Confirmed Cow Moose (no antlers, 7.0 ft / 1050 lbs / 476 kg).
 * Characterized by rapid braking traction, sharp protective warning snorts & moos,
 * responsive cornering agility, and dynamic Male monkey rider coupling.
 */

import { IndividualMooseAIProfile, IndividualMooseDecision, IndividualMooseTickContext } from "../types";
import { evaluateAquaticThermoregulationDrive } from "../../Thermodynamics";

export const OMAROSA_MOOSE_AI: IndividualMooseAIProfile = {
  id: "omarosa",
  name: "Omarosa",
  mooseType: "Cow",
  isWildProfile: false,
  shoulderHeightM: 2.1336, // 7.0 ft
  massKg: 476, // 1050 lbs
  baseTrotSpeed: 6.2,
  maxChargeSpeed: 15.8,
  baseAggression: 0.42,
  acousticSensitivity: 0.80,
  swerveSkill: 0.86,
  leapAgility: 0.72,
  staminaCapacity: 1.08,
  aquaticAffinity: 0.84,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    let desiredLane = ctx.opp.lane;
    let shouldLeapObstacle = false;

    // Omarosa uses sharp braking & agile swerving around rocks/fences
    if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.55) {
      if (ctx.obstacleAhead.type === "rock" && ctx.arousal > 0.72 && ctx.stamina > 0.32) {
        shouldLeapObstacle = true;
      } else {
        const pref = ctx.nearestHerdForceX >= 0 ? 1 : -1;
        desiredLane = Math.max(-1, Math.min(1, ctx.opp.lane + pref));
        if (desiredLane === ctx.opp.lane) desiredLane = ctx.opp.lane === 0 ? 1 : 0;
      }
    }

    const aquatic = evaluateAquaticThermoregulationDrive(ctx.habitat, ctx.bodyHeatLoad, this.aquaticAffinity);
    if (aquatic.shouldSeekWater && distToPlayer > 26 && ctx.arousal < 0.50) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.46 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? 1 : ctx.opp.lane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquatic.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "moo",
        arousalDelta: -0.16 * ctx.deltaSec
      };
    }

    const proximity = distToPlayer < 82 ? (1 - distToPlayer / 82) : 0;
    const arousalDelta =
      (proximity * 0.40 + ctx.hotspotRisk * 0.25 + ctx.echoReverbFactor * this.acousticSensitivity * 0.30 - 0.16) * ctx.deltaSec;
    const nextArousal = Math.max(0, Math.min(1, ctx.arousal + arousalDelta));

    if (ctx.stamina < 0.16) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.52 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "mooing",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "moo",
        arousalDelta: -0.18 * ctx.deltaSec
      };
    }

    if (nextArousal >= 0.66 && distToPlayer < 85) {
      return {
        desiredSpeed: this.maxChargeSpeed * (0.76 + nextArousal * 0.24) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: nextArousal > 0.85 ? "trampling" : "charging",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "snort",
        arousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: nextArousal > 0.46 ? "mooing" : (nextArousal > 0.36 ? "snorting" : "idle"),
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: nextArousal > 0.48 ? "moo" : "none",
      arousalDelta
    };
  }
};
