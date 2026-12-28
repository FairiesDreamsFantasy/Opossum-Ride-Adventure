/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Susanna-Belili — Individual Endurance Cow Moose AI Ethology.
 * High stamina capacity, strong affinity for aquatic cooling & underwater macrophyte foraging
 * (lakes, rivers, oceans, wetlands), steady pacing, and fierce protective trampling when provoked.
 */

import { IndividualMooseAIProfile, IndividualMooseDecision, IndividualMooseTickContext } from "../types";
import { evaluateAquaticThermoregulationDrive } from "../../Thermodynamics";

export const SUSANNA_BELILI_MOOSE_AI: IndividualMooseAIProfile = {
  id: "susanna_belili",
  name: "Susanna-Belili",
  mooseType: "Cow",
  isWildProfile: false,
  shoulderHeightM: 2.02,
  massKg: 455,
  baseTrotSpeed: 6.1,
  maxChargeSpeed: 16.0,
  baseAggression: 0.45,
  acousticSensitivity: 0.70,
  swerveSkill: 0.78,
  leapAgility: 0.68,
  staminaCapacity: 1.28, // High aerobic endurance
  aquaticAffinity: 0.94, // Strongest swimmer & submerged macrophyte forager

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    let desiredLane = ctx.opp.lane;
    let shouldLeapObstacle = false;

    if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.5) {
      if (ctx.obstacleAhead.type === "rock" && ctx.arousal > 0.65 && ctx.stamina > 0.3) {
        shouldLeapObstacle = true;
      } else {
        const pref = ctx.nearestHerdForceX >= 0 ? 1 : -1;
        desiredLane = Math.max(-1, Math.min(1, ctx.opp.lane + pref));
        if (desiredLane === ctx.opp.lane) desiredLane = ctx.opp.lane === 0 ? 1 : 0;
      }
    }

    const aquatic = evaluateAquaticThermoregulationDrive(ctx.habitat, ctx.bodyHeatLoad, this.aquaticAffinity);
    if (aquatic.shouldSeekWater && distToPlayer > 22 && ctx.arousal < 0.56) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.50 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? 1 : ctx.opp.lane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquatic.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "moo",
        arousalDelta: -0.15 * ctx.deltaSec,
        narrativeHint: aquatic.submergedForagingActive
          ? `Susanna-Belili swims into the ${ctx.habitat.aquaticBodyType} to cool off, eat underwater plants, and escape horse flies.`
          : undefined
      };
    }

    const proximity = distToPlayer < 84 ? (1 - distToPlayer / 84) : 0;
    const arousalDelta =
      (proximity * 0.42 + ctx.hotspotRisk * 0.25 + ctx.echoReverbFactor * 0.25 - 0.15) * ctx.deltaSec;
    const nextArousal = Math.max(0, Math.min(1, ctx.arousal + arousalDelta));

    if (ctx.stamina < 0.14) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.56 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "mooing",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "moo",
        arousalDelta: -0.16 * ctx.deltaSec
      };
    }

    if (nextArousal >= 0.65 && distToPlayer < 88) {
      return {
        desiredSpeed: this.maxChargeSpeed * (0.78 + nextArousal * 0.22) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: nextArousal > 0.84 ? "trampling" : "charging",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: nextArousal > 0.80 ? "grunt" : "snort",
        arousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: nextArousal > 0.46 ? "mooing" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: nextArousal > 0.48 ? "moo" : "none",
      arousalDelta
    };
  }
};
