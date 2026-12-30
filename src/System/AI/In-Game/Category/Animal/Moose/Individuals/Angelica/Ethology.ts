/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Angelica — Individual Cow Moose AI Ethology.
 * Specializes in Amara Qin companion kinetics, non-hostile grooming/cleaning stance,
 * and synchronized City circus pacing when ridden without Amara.
 */

import { IndividualMooseAIProfile, IndividualMooseDecision, IndividualMooseTickContext } from "../types";

export const ANGELICA_MOOSE_AI: IndividualMooseAIProfile = {
  id: "angelica",
  name: "Angelica",
  mooseType: "Cow",
  isWildProfile: false,
  shoulderHeightM: 1.92,
  massKg: 420,
  baseTrotSpeed: 4.0,
  maxChargeSpeed: 7.5, // Non-hostile gentle cow moose
  baseAggression: 0.05,
  acousticSensitivity: 0.35,
  swerveSkill: 0.92,
  leapAgility: 0.50,
  staminaCapacity: 1.15,
  aquaticAffinity: 0.65,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    // Amara Qin companion cleaning rule — completely calm on right lane (1)
    if (ctx.opp.isCleaning || ctx.selectedOpossumId === "amara_qin") {
      return {
        desiredSpeed: 0,
        desiredLane: 1,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "none",
        arousalDelta: -0.3 * ctx.deltaSec
      };
    }

    // City circus pacing — maintains rhythmic lead distance ahead of the player
    const isCityCircus = ctx.placeId.toLowerCase().includes("city") && ctx.selectedOpossumId !== "amara_qin";
    let desiredLane = ctx.opp.lane;
    if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.5) {
      desiredLane = ctx.opp.lane === 0 ? 1 : 0;
    }

    if (isCityCircus) {
      const targetZ = ctx.playerZ + 60;
      const zError = targetZ - ctx.opp.z;
      const matchSpeed = Math.max(2.0, Math.min(12.0, Math.abs(ctx.playerSpeed) + zError * 0.25));
      return {
        desiredSpeed: matchSpeed * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "none",
        arousalDelta: -0.2 * ctx.deltaSec
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: "idle",
      shouldCharge: false,
      shouldLeapObstacle: false,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: "none",
      arousalDelta: -0.15 * ctx.deltaSec
    };
  }
};
