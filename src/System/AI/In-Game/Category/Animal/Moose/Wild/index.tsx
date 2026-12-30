/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Dedicated Wild Unnamed Moose AI (`WildMooseAI`).
 * Models authentic unmounted wild Alces alces ethology:
 * - Heightened predator-misidentification vigilance toward large crafted opossums
 * - Aquatic thermoregulation (swimming/wading in lakes, rivers, oceans, wetlands)
 * - Submerged underwater plant browsing & tabanid horse-fly evasion
 * - Predictive obstacle evasion, burst charges with stamina decay, and territorial warning displays
 */

import {
  IndividualMooseAIProfile,
  IndividualMooseDecision,
  IndividualMooseTickContext
} from "../Individuals/types";
import { evaluateAquaticThermoregulationDrive } from "../Thermodynamics";

export function createWildMooseAIProfile(mooseType: "Bull" | "Cow"): IndividualMooseAIProfile {
  const isBull = mooseType === "Bull";

  return {
    id: isBull ? "wild_bull_moose" : "wild_cow_moose",
    name: "", // STRICT MANDATE: Wild unnamed moose carry NO name
    mooseType,
    isWildProfile: true,
    shoulderHeightM: isBull ? 2.08 : 1.88,
    massKg: isBull ? 545 : 405,
    baseTrotSpeed: isBull ? 6.4 : 5.9,
    maxChargeSpeed: isBull ? 17.5 : 15.2,
    baseAggression: isBull ? 0.54 : 0.36,
    acousticSensitivity: isBull ? 0.72 : 0.84,
    swerveSkill: isBull ? 0.58 : 0.76,
    leapAgility: isBull ? 0.64 : 0.74,
    staminaCapacity: isBull ? 1.08 : 1.02,
    aquaticAffinity: isBull ? 0.86 : 0.92,

    evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
      const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
      const aquaticDrive = evaluateAquaticThermoregulationDrive(
        ctx.habitat,
        ctx.bodyHeatLoad,
        this.aquaticAffinity
      );

      let desiredLane = ctx.opp.lane;
      let shouldLeapObstacle = false;

      // 1. Predictive obstacle navigation (no blind collisions)
      if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.35) {
        const canLeap =
          (ctx.obstacleAhead.type === "rock" || ctx.obstacleAhead.type === "triangular_stone_fence") &&
          ctx.surface.kineticFrictionMu >= 0.52 &&
          ctx.stamina > 0.25;

        if (canLeap && (ctx.arousal > 0.55 || this.leapAgility > 0.7)) {
          shouldLeapObstacle = true;
        } else {
          // Choose safest open lane biased by Boids herd separation
          const preferredDir = ctx.nearestHerdForceX >= 0 ? 1 : -1;
          const candidate = Math.max(-1, Math.min(1, ctx.opp.lane + preferredDir));
          desiredLane = candidate === ctx.opp.lane ? (ctx.opp.lane === 0 ? 1 : 0) : candidate;
        }
      } else if (Math.abs(ctx.nearestHerdForceX) > 0.35 && distToPlayer > 18) {
        // Herd separation to prevent moose overlapping
        desiredLane = Math.max(-1, Math.min(1, ctx.opp.lane + Math.sign(ctx.nearestHerdForceX)));
      }

      // 2. Aquatic thermoregulation, submerged plant foraging, and horse-fly refuge
      if (aquaticDrive.shouldSeekWater && distToPlayer > 28 && ctx.arousal < 0.55) {
        // Move laterally toward shoreline/water lanes (-1 or +1) where shallow water sits
        if (ctx.opp.lane === 0) {
          desiredLane = (ctx.opp.id % 2 === 0) ? -1 : 1;
        }
        return {
          desiredSpeed: this.baseTrotSpeed * 0.42 * ctx.surface.strideDamping,
          desiredLane,
          desiredMooseState: "idle",
          shouldCharge: false,
          shouldLeapObstacle: false,
          shouldSwimOrWade: true,
          submergedForaging: aquaticDrive.submergedForagingActive,
          vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
          arousalDelta: -0.14 * ctx.deltaSec,
          narrativeHint: aquaticDrive.submergedForagingActive
            ? `A wild ${mooseType} Moose wades into the ${ctx.habitat.aquaticBodyType} to cool off, browse underwater plants, and keep away horse flies.`
            : `A wild ${mooseType} Moose cools down in the ${ctx.habitat.aquaticBodyType} away from horse flies.`
        };
      }

      // 3. Predator-misidentification arousal (crafted opossum scale + acoustic echo + hotspot risk)
      const proximityStimulus = distToPlayer < 85 ? (1 - distToPlayer / 85) : 0;
      const echoStimulus = ctx.echoReverbFactor * this.acousticSensitivity * 0.35;
      const flyIrritation = ctx.habitat.horseFlyPressure * 0.14;
      const netArousalDelta =
        (proximityStimulus * (0.34 + this.baseAggression * 0.42) +
          ctx.hotspotRisk * 0.28 +
          echoStimulus +
          flyIrritation -
          0.16) * ctx.deltaSec;

      const effectiveArousal = Math.max(0, Math.min(1, ctx.arousal + netArousalDelta));

      // 4. Exhausted recovery after intense burst charge
      if (ctx.stamina < 0.14) {
        return {
          desiredSpeed: this.baseTrotSpeed * 0.48 * ctx.surface.strideDamping,
          desiredLane,
          desiredMooseState: isBull ? "snorting" : "mooing",
          shouldCharge: false,
          shouldLeapObstacle,
          shouldSwimOrWade: ctx.surface.isAquaticFooting,
          submergedForaging: false,
          vocalIntent: isBull ? "snort" : "moo",
          arousalDelta: -0.18 * ctx.deltaSec
        };
      }

      // 5. High-arousal wild charge or defensive ramming
      if (effectiveArousal >= 0.68 && distToPlayer < 95) {
        const chargeSpeed = (this.maxChargeSpeed * (0.78 + effectiveArousal * 0.22)) * ctx.surface.strideDamping;
        // Wild bulls tend to charge fiercely down the player's corridor; wild cows balance intimidation and flanking
        if (distToPlayer > 14 && distToPlayer < 65 && !ctx.obstacleAhead && isBull && effectiveArousal > 0.8) {
          desiredLane = ctx.playerLane;
        }
        return {
          desiredSpeed: chargeSpeed,
          desiredLane,
          desiredMooseState: effectiveArousal > 0.86 ? "charging_wildly" : "charging",
          shouldCharge: true,
          shouldLeapObstacle,
          shouldSwimOrWade: false,
          submergedForaging: false,
          vocalIntent: isBull ? (effectiveArousal > 0.85 ? "bellow" : "grunt") : "snort",
          arousalDelta: netArousalDelta
        };
      }

      // 6. Medium arousal: alert territorial snort/bellow warning
      if (effectiveArousal >= 0.44 && distToPlayer < 70) {
        return {
          desiredSpeed: this.baseTrotSpeed * 0.72 * ctx.surface.strideDamping,
          desiredLane,
          desiredMooseState: isBull ? "bellowing" : "snorting",
          shouldCharge: false,
          shouldLeapObstacle,
          shouldSwimOrWade: ctx.surface.isAquaticFooting,
          submergedForaging: false,
          vocalIntent: isBull ? "bellow" : "snort",
          arousalDelta: netArousalDelta
        };
      }

      // 7. Calm natural wild trot/browse
      return {
        desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: ctx.surface.isAquaticFooting,
        submergedForaging: false,
        vocalIntent: "none",
        arousalDelta: netArousalDelta
      };
    }
  };
}

export const WildBullMooseAI = createWildMooseAIProfile("Bull");
export const WildCowMooseAI = createWildMooseAIProfile("Cow");
