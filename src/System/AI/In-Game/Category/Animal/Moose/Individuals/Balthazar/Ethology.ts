/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Balthazar — Individual 7 ft Gold Bull Moose Villain/Fugitive AI Ethology.
 * High inertial mass (610 kg), elevated burst velocity, cave/mine/mountain tactical agility,
 * proactive obstacle vaulting & antler-feint lane pressure when pursued.
 */

import { IndividualMooseAIProfile, IndividualMooseDecision, IndividualMooseTickContext } from "../types";
import { evaluateAquaticThermoregulationDrive } from "../../Thermodynamics";

export const BALTHAZAR_MOOSE_AI: IndividualMooseAIProfile = {
  id: "balthazar",
  name: "Balthazar",
  mooseType: "Bull",
  isWildProfile: false,
  shoulderHeightM: 2.1336, // Authentic 7.0 ft shoulder height
  massKg: 610,
  baseTrotSpeed: 7.4,
  maxChargeSpeed: 19.2,
  baseAggression: 0.68,
  acousticSensitivity: 0.78,
  swerveSkill: 0.84,
  leapAgility: 0.82,
  staminaCapacity: 1.24,
  aquaticAffinity: 0.58,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    const pid = ctx.placeId.toLowerCase();
    const isFugitiveStronghold =
      pid.includes("mine") || pid.includes("cave") || pid.includes("mountain") || pid.includes("quarry");

    let desiredLane = ctx.opp.lane;
    let shouldLeapObstacle = false;

    // Fugitive tactical obstacle negotiation: vaults rocks or snaps cleanly to open lane
    if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.55) {
      if (
        (ctx.obstacleAhead.type === "rock" || ctx.obstacleAhead.type === "triangular_stone_fence") &&
        ctx.stamina > 0.28 &&
        ctx.surface.kineticFrictionMu >= 0.54
      ) {
        shouldLeapObstacle = true;
      } else {
        const awayFromHerd = ctx.nearestHerdForceX >= 0 ? 1 : -1;
        desiredLane = Math.max(-1, Math.min(1, ctx.opp.lane + awayFromHerd));
        if (desiredLane === ctx.opp.lane) desiredLane = ctx.opp.lane === 0 ? -1 : 0;
      }
    }

    const aquatic = evaluateAquaticThermoregulationDrive(ctx.habitat, ctx.bodyHeatLoad, this.aquaticAffinity);
    if (aquatic.shouldSeekWater && distToPlayer > 36 && ctx.arousal < 0.50) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.5 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? -1 : ctx.opp.lane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquatic.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.12 * ctx.deltaSec
      };
    }

    const proximity = distToPlayer < 95 ? (1 - distToPlayer / 95) : 0;
    const strongholdBoost = isFugitiveStronghold ? 0.20 : 0;
    const arousalDelta =
      (proximity * 0.55 +
        ctx.hotspotRisk * 0.25 +
        ctx.echoReverbFactor * this.acousticSensitivity * 0.35 +
        strongholdBoost -
        0.14) * ctx.deltaSec;
    const nextArousal = Math.max(0, Math.min(1, ctx.arousal + arousalDelta));

    if (ctx.stamina < 0.16) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.62 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "snorting",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "snort",
        arousalDelta: -0.15 * ctx.deltaSec
      };
    }

    if (nextArousal >= 0.60 && distToPlayer < 95) {
      // Tactical flanking: aligns with player lane when closing in from mid-range
      if (!ctx.obstacleAhead && distToPlayer > 16 && distToPlayer < 55 && nextArousal > 0.78) {
        desiredLane = ctx.playerLane;
      }
      return {
        desiredSpeed: this.maxChargeSpeed * (0.82 + nextArousal * 0.18) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: nextArousal > 0.84 ? "charging_wildly" : "ramming",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: nextArousal > 0.82 ? "bellow" : "grunt",
        arousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: nextArousal > 0.42 ? "bellowing" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: nextArousal > 0.48 ? "bellow" : "none",
      arousalDelta
    };
  }
};
