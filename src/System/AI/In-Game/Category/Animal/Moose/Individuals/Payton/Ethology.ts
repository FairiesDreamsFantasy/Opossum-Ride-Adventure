/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Payton — Individual Bull Moose AI Ethology.
 * Confirmed Bull Moose (full palmate antlers, 7.0 ft / 1080 lbs / 490 kg).
 * Characterized by territorial rut bellowing, antler-clash readiness in open plains,
 * forests, and mountains, strong burst acceleration, and Female monkey rider coupling.
 */

import { IndividualMooseAIProfile, IndividualMooseDecision, IndividualMooseTickContext } from "../types";
import { evaluateAquaticThermoregulationDrive } from "../../Thermodynamics";

export const PAYTON_MOOSE_AI: IndividualMooseAIProfile = {
  id: "payton",
  name: "Payton",
  mooseType: "Bull",
  isWildProfile: false,
  shoulderHeightM: 2.1336, // 7.0 ft
  massKg: 490, // 1080 lbs
  baseTrotSpeed: 6.8,
  maxChargeSpeed: 18.4,
  baseAggression: 0.62,
  acousticSensitivity: 0.74,
  swerveSkill: 0.68,
  leapAgility: 0.78,
  staminaCapacity: 1.16,
  aquaticAffinity: 0.76,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    const pid = ctx.placeId.toLowerCase();
    const isTerritorialRange =
      pid.includes("plain") || pid.includes("mountain") || pid.includes("forest") || pid.includes("wilderness");

    let desiredLane = ctx.opp.lane;
    let shouldLeapObstacle = false;

    if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.45) {
      if (
        (ctx.obstacleAhead.type === "rock" || ctx.obstacleAhead.type === "triangular_stone_fence") &&
        ctx.stamina > 0.25 &&
        ctx.surface.kineticFrictionMu >= 0.52
      ) {
        shouldLeapObstacle = true;
      } else {
        const pref = ctx.nearestHerdForceX >= 0 ? 1 : -1;
        desiredLane = Math.max(-1, Math.min(1, ctx.opp.lane + pref));
        if (desiredLane === ctx.opp.lane) desiredLane = ctx.opp.lane === 0 ? -1 : 0;
      }
    }

    const aquatic = evaluateAquaticThermoregulationDrive(ctx.habitat, ctx.bodyHeatLoad, this.aquaticAffinity);
    if (aquatic.shouldSeekWater && distToPlayer > 34 && ctx.arousal < 0.52) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.48 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? -1 : ctx.opp.lane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquatic.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "bellow",
        arousalDelta: -0.14 * ctx.deltaSec
      };
    }

    const proximity = distToPlayer < 90 ? (1 - distToPlayer / 90) : 0;
    const territoryBonus = isTerritorialRange ? 0.12 : 0;
    const arousalDelta =
      (proximity * 0.48 + ctx.hotspotRisk * 0.28 + ctx.echoReverbFactor * 0.26 + territoryBonus - 0.14) * ctx.deltaSec;
    const nextArousal = Math.max(0, Math.min(1, ctx.arousal + arousalDelta));

    if (ctx.stamina < 0.15) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.58 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "bellowing",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "bellow",
        arousalDelta: -0.16 * ctx.deltaSec
      };
    }

    if (nextArousal >= 0.62 && distToPlayer < 92) {
      return {
        desiredSpeed: this.maxChargeSpeed * (0.80 + nextArousal * 0.20) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: nextArousal > 0.85 ? "ramming" : "charging",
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
      desiredMooseState: nextArousal > 0.44 ? "bellowing" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: nextArousal > 0.46 ? "bellow" : "none",
      arousalDelta
    };
  }
};
