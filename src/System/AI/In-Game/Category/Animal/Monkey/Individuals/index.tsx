/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Registry & Resolver for Individual Monkey AI Modules.
 * Resolves Colt Gray, Jared Andrews, Kendra Curtis, Desert Primates, and deterministic
 * biome-aware individualized profiles for every named or loose monkey.
 */

import { IndividualMonkeyAIProfile } from "./types";
import { COLT_GRAY_MONKEY_AI } from "./Colt_Gray";
import { JARED_ANDREWS_MONKEY_AI } from "./Jared_Andrews";
import { KENDRA_CURTIS_MONKEY_AI } from "./Kendra_Curtis";
import { DesertFemalePrimateAI, DesertMalePrimateAI } from "./Desert_Primate";
import { getDeterministicSeed } from "../../../../../../Utilities/General";

export * from "./types";
export { COLT_GRAY_MONKEY_AI } from "./Colt_Gray";
export { JARED_ANDREWS_MONKEY_AI } from "./Jared_Andrews";
export { KENDRA_CURTIS_MONKEY_AI } from "./Kendra_Curtis";
export { DesertFemalePrimateAI, DesertMalePrimateAI, createDesertPrimateAIProfile } from "./Desert_Primate";

export const INDIVIDUAL_MONKEY_AI_REGISTRY: Readonly<Record<string, IndividualMonkeyAIProfile>> = {
  colt: COLT_GRAY_MONKEY_AI,
  "colt gray": COLT_GRAY_MONKEY_AI,
  colt_gray: COLT_GRAY_MONKEY_AI,
  jared: JARED_ANDREWS_MONKEY_AI,
  "jared andrews": JARED_ANDREWS_MONKEY_AI,
  jared_andrews: JARED_ANDREWS_MONKEY_AI,
  kendra: KENDRA_CURTIS_MONKEY_AI,
  "kendra curtis": KENDRA_CURTIS_MONKEY_AI,
  kendra_curtis: KENDRA_CURTIS_MONKEY_AI,
  "desert forager": DesertFemalePrimateAI,
  "desert sentinel": DesertMalePrimateAI
};

const dynamicMonkeyCache = new Map<string, IndividualMonkeyAIProfile>();

export function resolveIndividualMonkeyAI(
  monkeyName: string | undefined,
  gender: "Male" | "Female",
  isDesertBiome: boolean = false
): IndividualMonkeyAIProfile {
  const normalized = (monkeyName || "").trim().toLowerCase();

  if (normalized && INDIVIDUAL_MONKEY_AI_REGISTRY[normalized]) {
    return INDIVIDUAL_MONKEY_AI_REGISTRY[normalized];
  }

  if (isDesertBiome) {
    return gender === "Female" ? DesertFemalePrimateAI : DesertMalePrimateAI;
  }

  const cacheKey = `${normalized || "loose"}:${gender}`;
  const cached = dynamicMonkeyCache.get(cacheKey);
  if (cached) return cached;

  const seed = getDeterministicSeed(normalized || `loose_${gender}`);
  const variance = ((seed % 100) / 100) - 0.5;
  const template = gender === "Female" ? KENDRA_CURTIS_MONKEY_AI : COLT_GRAY_MONKEY_AI;

  const derived: IndividualMonkeyAIProfile = {
    ...template,
    id: `monkey_${normalized ? normalized.replace(/[^a-z0-9]+/g, "_") : gender.toLowerCase()}`,
    name: monkeyName || (gender === "Female" ? "Wild Female Monkey" : "Wild Male Monkey"),
    gender,
    agilityScale: Math.max(1.1, Math.min(1.85, template.agilityScale + variance * 0.24)),
    provocationBias: Math.max(0.35, Math.min(0.92, template.provocationBias + variance * 0.22)),
    gripStrength: Math.max(0.60, Math.min(0.94, template.gripStrength + variance * 0.16)),
    rallyRadiusM: Math.round(template.rallyRadiusM + variance * 14)
  };

  dynamicMonkeyCache.set(cacheKey, derived);
  return derived;
}
