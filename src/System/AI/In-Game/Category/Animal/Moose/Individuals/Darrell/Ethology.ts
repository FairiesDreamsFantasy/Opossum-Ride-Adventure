/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Darrell — Individual Heavy Bull Moose AI Ethology.
 * High frontal momentum (575 kg), strong fence-breaching charge inertia, low sway,
 * and steady ground-gripping drive over rough gravel, dirt, and slate surfaces.
 */

import { IndividualMooseAIProfile, IndividualMooseDecision, IndividualMooseTickContext } from "../types";
import { evaluateAquaticThermoregulationDrive } from "../../Thermodynamics";

export const DARRELL_MOOSE_AI: IndividualMooseAIProfile = {
  id: "darrell",
  name: "Darrell",
  mooseType: "Bull",
  isWildProfile: false,
  shoulderHeightM: 2.05,
  massKg: 575,
  baseTrotSpeed: 6.0,
  maxChargeSpeed: 16.4,
  baseAggression: 0.56,
  acousticSensitivity: 0.52,
  swerveSkill: 0.48,
  leapAgility: 0.45,
  staminaCapacity: 1.18,
  aquaticAffinity: 0.72,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    let desiredLane = ctx.opp.lane;
    let shouldLeapObstacle = false;

    // Darrell prefers to power through wooden fences and only swerves late for immovable stone/rocks
    if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.1) {
      if (ctx.obstacleAhead.type !== "fence") {
        const dir = ctx.nearestHerdForceX >= 0 ? 1 : -1;
        desiredLane = Math.max(-1, Math.min(1, ctx.opp.lane + dir));
        if (desiredLane === ctx.opp.lane) desiredLane = ctx.opp.lane === 0 ? 1 : 0;
      }
    }

    const aquatic = evaluateAquaticThermoregulationDrive(ctx.habitat, ctx.bodyHeatLoad, this.aquaticAffinity);
    if (aquatic.shouldSeekWater && distToPlayer > 32 && ctx.arousal < 0.52) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.45 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? 1 : ctx.opp.lane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquatic.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.14 * ctx.deltaSec
      };
    }

    const proximity = distToPlayer < 80 ? (1 - distToPlayer / 80) : 0;
    const arousalDelta =
      (proximity * 0.45 + ctx.hotspotRisk * 0.25 + ctx.echoReverbFactor * 0.22 - 0.14) * ctx.deltaSec;
    const nextArousal = Math.max(0, Math.min(1, ctx.arousal + arousalDelta));

    if (ctx.stamina < 0.15) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.52 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "snorting",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "snort",
        arousalDelta: -0.16 * ctx.deltaSec
      };
    }

    if (nextArousal >= 0.64 && distToPlayer < 88) {
      return {
        desiredSpeed: this.maxChargeSpeed * (0.80 + nextArousal * 0.20) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: nextArousal > 0.82 ? "ramming" : "charging",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "grunt",
        arousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: nextArousal > 0.44 ? "snorting" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: nextArousal > 0.48 ? "snort" : "none",
      arousalDelta
    };
  }
};
