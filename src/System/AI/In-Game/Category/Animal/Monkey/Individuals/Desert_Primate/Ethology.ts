/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Arid / Desert-Adapted Primate AI Ethology (`DesertPrimateAI`).
 * Scientifically grounded in desert-dwelling primates (Papio hamadryas & Erythrocebus patas):
 * - High cursorial sprint speeds across low-friction sand/gravel dunes
 * - Rock-outcrop & shade-refuge perching to manage solar radiation
 * - Loose troop foraging & sentinel alarm barks in Moose-Free Desert arenas
 */

import {
  IndividualMonkeyAIProfile,
  IndividualMonkeyLooseContext,
  IndividualMonkeyLooseDecision,
  IndividualMonkeyMountedContext,
  IndividualMonkeyMountedDecision
} from "../types";

export function createDesertPrimateAIProfile(gender: "Male" | "Female"): IndividualMonkeyAIProfile {
  const isFemale = gender === "Female";

  return {
    id: isFemale ? "desert_primate_female" : "desert_primate_male",
    name: isFemale ? "Desert Forager" : "Desert Sentinel",
    gender,
    heightM: isFemale ? 0.62 : 0.78, // Cursorial patas / hamadryas desert primate proportions
    massKg: isFemale ? 11.5 : 18.0,
    agilityScale: 1.88, // Patas monkeys are among the fastest terrestrial primates (~55 km/h burst)
    provocationBias: 0.45,
    gripStrength: 0.80,
    rallyRadiusM: 68, // Open desert acoustic sightline
    desertAdapted: true,

    evaluateMounted(ctx: IndividualMonkeyMountedContext): IndividualMonkeyMountedDecision {
      // Desert primates operate primarily as unmounted troops in Moose-Free Deserts,
      // but remain biomechanically safe if evaluated in hybrid contexts.
      return {
        desiredBehavior: ctx.distanceToPlayer < 45 ? "jumping" : "riding_normally",
        gripDelta: 0.1 * ctx.deltaSec,
        provocationImpulse: 0.08 * ctx.deltaSec,
        vocalKind: ctx.distanceToPlayer < 45 ? "alarm" : "none",
        pitchScale: isFemale ? 1.18 : 0.94
      };
    },

    evaluateLoose(ctx: IndividualMonkeyLooseContext): IndividualMonkeyLooseDecision {
      const dist = Math.abs(ctx.z - ctx.playerZ);
      let desiredLane = ctx.lane;

      // High-speed cursorial desert evasion across sand dunes & rock shelves
      if (dist < 26 && ctx.lane === ctx.playerLane) {
        const awayDir = ctx.troopForceX >= 0 ? 1 : -1;
        desiredLane = Math.max(-1, Math.min(1, ctx.lane + awayDir));
        if (desiredLane === ctx.lane) desiredLane = ctx.lane === 0 ? 1 : 0;
        return {
          nextState: "evasive_leap",
          desiredLane,
          desiredSpeedZ: -7.4, // Rapid patas-like sand sprint burst
          desiredHeightOffset: 1.9, // Bounding over hot sand/rocks
          vocalKind: "alarm",
          pitchScale: isFemale ? 1.16 : 0.90,
          shouldEmitVocal: ctx.stateElapsedMs > 1000
        };
      }

      // Sentinel rock-perching & arid troop chatter when player enters mid-range
      if (dist < 64) {
        const rockPerchHeight = 0.8 + Math.abs(Math.sin(ctx.z * 0.12)) * 1.4;
        return {
          nextState: "chattering_tease",
          desiredLane,
          desiredSpeedZ: 2.6 * (ctx.id % 2 === 0 ? 1 : -1),
          desiredHeightOffset: rockPerchHeight,
          vocalKind: isFemale ? "coo" : "pant_hoot",
          pitchScale: isFemale ? 1.14 : 0.92,
          shouldEmitVocal: ctx.stateElapsedMs > 2300
        };
      }

      // Shade-seeking foraging pace across arid dunes & wadis
      return {
        nextState: isFemale ? "roaming_female" : "roaming_male",
        desiredLane,
        desiredSpeedZ: 2.4,
        desiredHeightOffset: 0,
        vocalKind: "none",
        pitchScale: isFemale ? 1.14 : 0.92,
        shouldEmitVocal: false
      };
    }
  };
}

export const DesertFemalePrimateAI = createDesertPrimateAIProfile("Female");
export const DesertMalePrimateAI = createDesertPrimateAIProfile("Male");
