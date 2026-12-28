/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Rebecca — Individual Agile White-Coat Cow Moose AI Ethology.
 * Specializes in orchard, grove, and forest brush weaving with proactive obstacle evasion,
 * lower aggression baseline, and nimble lateral stride recovery.
 */

import { IndividualMooseAIProfile, IndividualMooseDecision, IndividualMooseTickContext } from "../types";
import { evaluateAquaticThermoregulationDrive } from "../../Thermodynamics";

export const REBECCA_MOOSE_AI: IndividualMooseAIProfile = {
  id: "rebecca",
  name: "Rebecca",
  mooseType: "Cow",
  isWildProfile: false,
  shoulderHeightM: 1.95,
  massKg: 430,
  baseTrotSpeed: 5.9,
  maxChargeSpeed: 15.4,
  baseAggression: 0.34,
  acousticSensitivity: 0.76,
  swerveSkill: 0.92,
  leapAgility: 0.78,
  staminaCapacity: 1.10,
  aquaticAffinity: 0.80,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    let desiredLane = ctx.opp.lane;
    let shouldLeapObstacle = false;

    // Rebecca detects obstacles early and weaves cleanly around them
    if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.8) {
      const pref = ctx.nearestHerdForceX >= 0 ? 1 : -1;
      desiredLane = Math.max(-1, Math.min(1, ctx.opp.lane + pref));
      if (desiredLane === ctx.opp.lane) desiredLane = ctx.opp.lane === 0 ? -1 : 0;
    }

    const aquatic = evaluateAquaticThermoregulationDrive(ctx.habitat, ctx.bodyHeatLoad, this.aquaticAffinity);
    if (aquatic.shouldSeekWater && distToPlayer > 24 && ctx.arousal < 0.48) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.45 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? -1 : ctx.opp.lane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquatic.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.18 * ctx.deltaSec
      };
    }

    const proximity = distToPlayer < 75 ? (1 - distToPlayer / 75) : 0;
    const arousalDelta =
      (proximity * 0.34 + ctx.hotspotRisk * 0.24 + ctx.echoReverbFactor * 0.28 - 0.17) * ctx.deltaSec;
    const nextArousal = Math.max(0, Math.min(1, ctx.arousal + arousalDelta));

    if (ctx.stamina < 0.16) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.50 * ctx.surface.strideDamping,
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

    if (nextArousal >= 0.70 && distToPlayer < 82) {
      return {
        desiredSpeed: this.maxChargeSpeed * (0.76 + nextArousal * 0.24) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "charging",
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
      desiredMooseState: nextArousal > 0.48 ? "snorting" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: nextArousal > 0.50 ? "snort" : "none",
      arousalDelta
    };
  }
};
