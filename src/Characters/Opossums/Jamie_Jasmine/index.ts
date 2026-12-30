/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Jamie_Jasmine — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 15 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const JAMIE_JASMINE_COLORS = {
  base: "#C0C0C0", // Silver
  skin: "#D2B48C", // Tan
  nose: "#FF4500", // Red-Orange
  tail: "#FF4500", // Red-Orange
  paws: "#FFD700", // Gold
  outerEar: "#C0C0C0", // Silver
  innerEar: "#FF4500", // Red-Orange
  eyes: "#4B0082" // Indigo
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const JAMIE_JASMINE_GEOMETRY = {
  tailLengthScale: 1.2,
  earOrientation: "Upright",
  earLength: "Long"
};

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const JamieJasmineAnimations = {
  Colors: JAMIE_JASMINE_COLORS,
  Geometry: JAMIE_JASMINE_GEOMETRY
};

// ============================================================================
// Section: C_Plus_Plus/index.ts
// ============================================================================
export const JamieJasmineSilverKernelCPP = {
  reflectivityModel: "Metallic Silver IEEE-754 Precision",
  silverToneHex: "#C0C0C0",

  evaluateReflectivity: (incidenceAngle: number): number => {
    // 64-bit precision silver reflectivity coefficient
    return Math.cos(incidenceAngle) * 0.888800000000;
  }
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const JAMIE_JASMINE_DIMENSIONS = {
  shoulderHeight: "5 feet and 7.123 inches",
  shoulderHeightInches: 67.123,
  length: 85.48, // Body Length excluding head and tail (7.1234 ft converted to inches)
  width: 38.88,
  headWidth: 37.77,
  headHeight: 44.88,
  tailLengthMultiplier: 1.2, // 20% longer for scaled opossum
  furryFace: false
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const JAMIE_JASMINE_PARTS = {
  head: "perched_on_neck (37.77in width, 44.88in height)",
  ears: "upright_silver_outer_red_orange_inner_long",
  eyes: "indigo",
  nose: "red-orange (no nostrils)",
  neck: "perched_on_neck",
  body: "silver_metallic_tone_substantial",
  fur: "Solid silver coat (0% furry face coverage)",
  skin: "Tan",
  tail: "red-orange_20_percent_longer_for_scale",
  legs: "four_legged_substantial",
  paws: "gold_paws_red_orange_pads",
  accessories: []
};

export const JAMIE_JASMINE_DESCRIPTION = `Jamie Jasmine is a silver opossum of a Jasmine passel of opossums. She is a triplet sistren of Qi and Dale Jasmine. She is a known weather scientist who study weater patterns, forestry, and ecosystems around the world. She has also partnered with poacher hunters by being a specialized decoy who bring ALL of the poaching to light. She has also fought cruelty to children, and help protect idren against exploitation caused by crooks who were involved in sex trafficking and sex tourism.
When she's off duty... she travels to Jamaica, and help with other communities. She has been supporting communities that are helpful.
Today, she is a poacher hunter because, most of her family has joined the military.`;

export const description = JAMIE_JASMINE_DESCRIPTION;

export const parts = JAMIE_JASMINE_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const JAMIE_JASMINE_GENERAL = {
  id: OpossumId.JAMIE_JASMINE,
  name: "Jamie Jasmine",
  lastName: "Jasmine",
  passel: "Jasmine Passel",
  gender: "Female",
  sex: "Jill",
  shoulderHeight: "5 feet and 7.123 inches",
  bodyLength: "7.1234 inches",
  bodyWidth: 38.88,
  headWidth: 37.77,
  headHeight: 44.88,
  furColor: "Silver",
  skinTone: "Tan",
  eyeColor: "Indigo",
  noseColor: "Red-Orange",
  hasNoNostrils: true,
  tailColor: "Red-Orange",
  outerEarColor: "Silver",
  innerEarColor: "Red-Orange",
  pawColor: "Gold",
  pawPadColor: "Red-Orange",
  earOrientation: "Upright",
  earLength: "Long",
  furryFace: false,
  babylonFree: true,
  religion: "Rastafari only",
  ethnicity: "Primary White (mother White, father Black)",
  hasElegantChatter: true,
  chatterPitchOffsetVsQi: 0.00008,
  accessories: [],
  sistrenOfStaceyJasmine: true,
  tripletOfDaleAndQiJasmine: true
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Jamie Jasmine's unique Elegant Chatter sound sequence using the Web Audio API.
 * Pitch is mathematically tuned to 0.008% higher than Qi Jasmine.
 */
export function playJamieJasminChatter(ctx: AudioContext, isRetro: boolean = false, dest?: AudioNode) {
  const config = OpossumChatterConfigs[OpossumId.JAMIE_JASMINE] || {
    pitchOffsetRatio: -0.03632292,
    startFreq: 1278.810156674532,
    endFreq: 442.659668648825
  };

  const output = dest || ctx.destination;
  playCraftedOpossumElegantChatterA(
    ctx,
    output,
    isRetro,
    config.pitchOffsetRatio,
    config.startFreq,
    config.endFreq
  );
}

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
export interface AcousticVocalProfile {
  startFrequencyHz: number;
  endFrequencyHz: number;
  pitchOffsetRatio: number;
  chirpCount: number;
  chirpSpacingSeconds: number;
  chirpDurationSeconds: number;
  maxVolumeRatio: number;
  waveform: "sawtooth" | "square";
  relativePitchVersusQiRatio: number;
}

export const JAMIE_JASMINE_ACOUSTICS: AcousticVocalProfile = {
  startFrequencyHz: 1278.8101567,
  endFrequencyHz: 442.6596686,
  pitchOffsetRatio: -0.03632292,
  chirpCount: 6,
  chirpSpacingSeconds: 0.08,
  chirpDurationSeconds: 0.04,
  maxVolumeRatio: 0.20,
  waveform: "sawtooth",
  relativePitchVersusQiRatio: 0.00008 // +0.008% exactly
};

export function calculateBiquadBandpassCoefficients(centerFreqHz: number, qFactor: number, sampleRateHz: number = 44100) {
  const w0 = (2 * Math.PI * centerFreqHz) / sampleRateHz;
  const alpha = Math.sin(w0) / (2 * qFactor);
  const b0 = alpha;
  const b1 = 0;
  const b2 = -alpha;
  const a0 = 1 + alpha;
  const a1 = -2 * Math.cos(w0);
  const a2 = 1 - alpha;
  return {
    b0: b0 / a0,
    b1: b1 / a0,
    b2: b2 / a0,
    a1: a1 / a0,
    a2: a2 / a0
  };
}

export function evaluateChirpFrequency(progressRatio: number): number {
  const t = Math.max(0, Math.min(1, progressRatio));
  return JAMIE_JASMINE_ACOUSTICS.startFrequencyHz + t * (JAMIE_JASMINE_ACOUSTICS.endFrequencyHz - JAMIE_JASMINE_ACOUSTICS.startFrequencyHz);
}

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
export interface QuadrupedKinematicConstants {
  trotFrequencyHz: number;
  dutyFactor: number;
  strideLengthMeters: number;
  massKg: number;
  suspensionSpringConstantK: number;
  suspensionDampingConstantC: number;
}

export const JAMIE_JASMINE_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  trotFrequencyHz: 1.85,
  dutyFactor: 0.55,
  strideLengthMeters: 1.45,
  massKg: 175.5,
  suspensionSpringConstantK: 32500.0,
  suspensionDampingConstantC: 1750.0
};

export function evaluateJamieGaitState(timeSeconds: number) {
  const phase = (timeSeconds * JAMIE_JASMINE_KINEMATIC_CONSTANTS.trotFrequencyHz * 2 * Math.PI) % (2 * Math.PI);
  const verticalDisplacementMeters = 0.035 * Math.sin(phase);
  const pitchAngleRadians = 0.015 * Math.cos(phase);
  return { phase, verticalDisplacementMeters, pitchAngleRadians };
}

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 1.705): number {
  const g = 9.80665;
  return (velocityMs * velocityMs) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  y: number,
  v: number,
  dt: number,
  massKg: number = JAMIE_JASMINE_KINEMATIC_CONSTANTS.massKg,
  k: number = JAMIE_JASMINE_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = JAMIE_JASMINE_KINEMATIC_CONSTANTS.suspensionDampingConstantC
) {
  const f = (yVal: number, vVal: number) => (-k * yVal - c * vVal) / massKg;
  const k1v = f(y, v);
  const k1y = v;
  const k2v = f(y + 0.5 * dt * k1y, v + 0.5 * dt * k1v);
  const k2y = v + 0.5 * dt * k1v;
  const k3v = f(y + 0.5 * dt * k2y, v + 0.5 * dt * k2v);
  const k3y = v + 0.5 * dt * k2v;
  const k4v = f(y + dt * k3y, v + dt * k3v);
  const k4y = v + dt * k3v;
  const nextY = y + (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
  const nextV = v + (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
  return { nextY, nextV };
}

// ============================================================================
// Section: Units/Unit_IV_Geometry.ts
// ============================================================================
export function evaluateCubicBezier2D(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  const x = uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0];
  const y = uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1];
  return [x, y];
}

export function evaluateCubicBezierDerivative(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const u = 1 - t;
  const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return [dx, dy];
}

export function calculateBezierCurvature(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): number {
  const [dx, dy] = evaluateCubicBezierDerivative(p0, p1, p2, p3, t);
  const u = 1 - t;
  const ddx = 6 * u * (p2[0] - 2 * p1[0] + p0[0]) + 6 * t * (p3[0] - 2 * p2[0] + p1[0]);
  const ddy = 6 * u * (p2[1] - 2 * p1[1] + p0[0]) + 6 * t * (p3[1] - 2 * p2[1] + p1[1]);
  const numerator = Math.abs(dx * ddy - dy * ddx);
  const denominator = Math.pow(dx * dx + dy * dy, 1.5);
  return denominator === 0 ? 0 : numerator / denominator;
}

export function getJamieTailControlPoints(tailLengthInches: number = 28.0): Array<[number, number]> {
  return [
    [0, 0],
    [tailLengthInches * 0.45, 5.0],
    [tailLengthInches * 0.85, -4.5],
    [tailLengthInches, 2.0]
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
export interface MorphometricProfile {
  shoulderHeightInches: number;
  shoulderHeightFormatted: string;
  bodyLengthInches: number;
  bodyWidthInches: number;
  headWidthInches: number;
  headHeightInches: number;
  tailLengthMultiplier: number;
  furryFace: boolean;
}

export const JAMIE_JASMINE_MORPHOMETRICS: MorphometricProfile = {
  shoulderHeightInches: 67.123,
  shoulderHeightFormatted: "5 feet and 7.123 inches",
  bodyLengthInches: 7.1234,
  bodyWidthInches: 38.88,
  headWidthInches: 37.77,
  headHeightInches: 44.88,
  tailLengthMultiplier: 1.2,
  furryFace: false
};

// ============================================================================
// Section: Units/Unit_V_Lore_Ecosystem.ts
// ============================================================================
export interface LoreProfile {
  fullName: string;
  gender: string;
  passel: string;
  heritage: string;
  religion: string;
  ethnicity: string;
  vocation: string;
  babylonFree: boolean;
  interests: string[];
  narrativeHistory: string;
  ecosystemRole: string;
}

export const JAMIE_JASMINE_LORE: LoreProfile = {
  fullName: "Jamie Jasmine",
  gender: "Jill (Female)",
  passel: "Jasmine Passel",
  heritage: "Jasmine Family Lineage (Triplet of Dale & Qi)",
  religion: "Rastafari only",
  ethnicity: "Primary White (Mother White, Father Black)",
  vocation: "Weather Scientist & Specialized Anti-Poaching Decoy",
  babylonFree: true,
  interests: [
    "Meteorology",
    "Ecosystem mapping",
    "Forestry",
    "Anti-trafficking operations",
    "Community support"
  ],
  narrativeHistory:
    "Jamie Jasmine is a silver-coated jill within the Jasmine passel. She is a specialized weather scientist studying global weather patterns and ecosystem health. Using her unique metallic coat as a tactical advantage, she often serves as a specialized decoy for poacher hunters, bringing criminal networks to light. She is deeply committed to protecting children from exploitation and supporting community-building initiatives in Jamaica during her off-duty travels.",
  ecosystemRole:
    "Standing 5 feet 7.123 inches at the shoulder with a solid silver coat, Jamie Jasmine monitors atmospheric changes and coordinates with ground-based protectors to maintain the safety of the natural realm."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface JamieJasmineUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof JAMIE_JASMINE_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateJamieGaitState;
    froudeNumber: typeof calculateFroudeNumber;
    suspensionRK4: typeof integrateSuspensionRK4;
  };
  UnitIII_Acoustics: {
    profile: AcousticVocalProfile;
    biquadCoefficients: typeof calculateBiquadBandpassCoefficients;
    chirpEvaluator: typeof evaluateChirpFrequency;
  };
  UnitIV_Geometry: {
    evaluateSpline: typeof evaluateCubicBezier2D;
    splineDerivative: typeof evaluateCubicBezierDerivative;
    curvature: typeof calculateBezierCurvature;
    tailControlPoints: typeof getJamieTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const JAMIE_JASMINE_UNITS: JamieJasmineUnitsPackage = {
  UnitI_Morphometrics: JAMIE_JASMINE_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: JAMIE_JASMINE_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateJamieGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: JAMIE_JASMINE_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    tailControlPoints: getJamieTailControlPoints
  },
  UnitV_Lore: JAMIE_JASMINE_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const JamieJasmineOpossum = {
  id: OpossumId.JAMIE_JASMINE,
  name: "Jamie Jasmine",
  color: "Silver",
  width: JAMIE_JASMINE_DIMENSIONS.width,
  length: JAMIE_JASMINE_DIMENSIONS.length,
  headWidth: JAMIE_JASMINE_DIMENSIONS.headWidth,
  headHeight: JAMIE_JASMINE_DIMENSIONS.headHeight,
  shoulderHeight: JAMIE_JASMINE_DIMENSIONS.shoulderHeight,
  noseColor: "Red-Orange",
  eyeColor: "Indigo",
  tailColor: "Red-Orange",
  innerEarColor: "Red-Orange",
  gender: "Female" as const,
  headOrientation: "perched on top of her neck",
  description: description,
  playChatter: playJamieJasminChatter,
  Units: JAMIE_JASMINE_UNITS,
  General: JAMIE_JASMINE_GENERAL,
  Parts: parts
};

export default JamieJasmineOpossum;
