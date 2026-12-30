/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Jacinta_Opossum — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 15 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const JACINTA_OPOSSUM_COLORS = {
  base: "#FF0000", // Red
  skin: "#FFDAB9", // Peach
  nose: "#FF4500", // Red-Orange
  tail: "#FFC0CB", // Pink
  paws: "#FFFFFF", // White
  outerEar: "#FF0000", // Red
  innerEar: "#FFC0CB", // Pink
  eyes: "#006400" // Dark-Green
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const JACINTA_OPOSSUM_GEOMETRY = {
  earOrientation: "Upright",
  earLength: "Standard",
  headOrientation: "Perched on top of her neck"
};

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const JacintaOpossumAnimations = {
  Colors: JACINTA_OPOSSUM_COLORS,
  Geometry: JACINTA_OPOSSUM_GEOMETRY
};

// ============================================================================
// Section: C_Plus_Plus/index.ts
// ============================================================================
export const JacintaOpossumRedKernelCPP = {
  pigmentModel: "Deep Red Solid Pigment IEEE-754",
  redHex: "#FF0000",

  evaluateLuminance: (exposure: number): number => {
    // 64-bit precision red luminance mapping
    return exposure * 0.777000000000;
  }
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const JACINTA_OPOSSUM_DIMENSIONS = {
  shoulderHeight: "5 feet and 3 inches",
  shoulderHeightInches: 63,
  length: 86, // Same as Melissa Opossum
  width: 36,
  headWidth: 36,
  headHeight: 35,
  furryFace: false
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const JACINTA_OPOSSUM_PARTS = {
  head: "perched_on_neck (36in width, 35in height)",
  ears: "upright_red_outer_pink_inner_standard_length",
  eyes: "dark-green",
  nose: "red-orange (no nostrils)",
  neck: "perched_on_neck",
  body: "red_coat_substantial",
  fur: "Solid red fur coat (0% furry face coverage, same as Melissa)",
  skin: "Peach",
  tail: "pink",
  legs: "four_legged_substantial",
  paws: "white_paws_red_orange_pads",
  accessories: []
};

export const JACINTA_OPOSSUM_DESCRIPTION = `Jacinta Opossum is a crafted jill opossum sharing the Opossum passel. She is the twin sistren of Camryn Opossum, and in-law of Melissa and Ashley Opossum. Jacinta is a skilled gardener, scientist, and poacher hunter dedicated to wildlife preservation and sustainable land stewardship. Her fur is a brilliant solid red with matching red outer ears and contrasting pink inner ears, standing gracefully at 5 feet and 3 inches shoulder height. Her elegant chatter has a vibrant pitch exactly 1% higher than Melissa Opossum.`;

export const description = JACINTA_OPOSSUM_DESCRIPTION;

export const parts = JACINTA_OPOSSUM_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const JACINTA_OPOSSUM_GENERAL = {
  id: OpossumId.JACINTA_OPOSSUM,
  name: "Jacinta Opossum",
  lastName: "Opossum",
  passel: "Opossum Passel",
  gender: "Female",
  sex: "Jill",
  shoulderHeight: "5 feet and 3 inches",
  bodyLength: "86 inches",
  bodyWidth: 36,
  headWidth: 36,
  headHeight: 35,
  furColor: "Red",
  skinTone: "Peach",
  eyeColor: "Dark-Green",
  noseColor: "Red-Orange",
  hasNoNostrils: true,
  tailColor: "Pink",
  outerEarColor: "Red",
  innerEarColor: "Pink",
  pawColor: "White",
  pawPadColor: "Red-Orange",
  earOrientation: "Upright",
  earLength: "Standard",
  headOrientation: "Perched on top of her neck",
  furryFace: false,
  babylonFree: true,
  religion: "Rastafari",
  ethnicity: "White / Caucasian (same as Melissa)",
  hasElegantChatter: true,
  chatterPitchOffsetVsMelissa: 0.01,
  accessories: [],
  twinSistrenOfCamryn: true,
  inLawsOfMelissaAndAshley: true
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Jacinta Opossum's unique Elegant Chatter sound sequence using the Web Audio API.
 * Pitch is mathematically tuned to 1.0% higher than Melissa Opossum.
 */
export function playJacintaOpossumChatter(ctx: AudioContext, isRetro: boolean = false, dest?: AudioNode) {
  const config = OpossumChatterConfigs[OpossumId.JACINTA_OPOSSUM] || {
    pitchOffsetRatio: 0.010000000000,
    startFreq: 1313.000000000000,
    endFreq: 454.500000000000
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
  relativePitchVersusMelissaRatio: number;
}

export const JACINTA_OPOSSUM_ACOUSTICS: AcousticVocalProfile = {
  startFrequencyHz: 1313.0,
  endFrequencyHz: 454.5,
  pitchOffsetRatio: 0.01,
  chirpCount: 6,
  chirpSpacingSeconds: 0.08,
  chirpDurationSeconds: 0.04,
  maxVolumeRatio: 0.20,
  waveform: "sawtooth",
  relativePitchVersusMelissaRatio: 0.01 // +1.0% exactly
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
  return JACINTA_OPOSSUM_ACOUSTICS.startFrequencyHz + t * (JACINTA_OPOSSUM_ACOUSTICS.endFrequencyHz - JACINTA_OPOSSUM_ACOUSTICS.startFrequencyHz);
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

export const JACINTA_OPOSSUM_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  trotFrequencyHz: 1.82,
  dutyFactor: 0.6,
  strideLengthMeters: 1.42,
  massKg: 168.0,
  suspensionSpringConstantK: 31000.0,
  suspensionDampingConstantC: 1650.0
};

export function evaluateJacintaGaitState(timeSeconds: number) {
  const phase = (timeSeconds * JACINTA_OPOSSUM_KINEMATIC_CONSTANTS.trotFrequencyHz * 2 * Math.PI) % (2 * Math.PI);
  const verticalDisplacementMeters = 0.03 * Math.sin(phase);
  const pitchAngleRadians = 0.012 * Math.cos(phase);
  return { phase, verticalDisplacementMeters, pitchAngleRadians };
}

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 1.6): number {
  const g = 9.80665;
  return (velocityMs * velocityMs) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  y: number,
  v: number,
  dt: number,
  massKg: number = JACINTA_OPOSSUM_KINEMATIC_CONSTANTS.massKg,
  k: number = JACINTA_OPOSSUM_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = JACINTA_OPOSSUM_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function getJacintaTailControlPoints(tailLengthInches: number = 25.8): Array<[number, number]> {
  return [
    [0, 0],
    [tailLengthInches * 0.35, 2.5],
    [tailLengthInches * 0.75, -2.0],
    [tailLengthInches, 0.5]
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

export const JACINTA_OPOSSUM_MORPHOMETRICS: MorphometricProfile = {
  shoulderHeightInches: 63,
  shoulderHeightFormatted: "5 feet and 3 inches",
  bodyLengthInches: 86,
  bodyWidthInches: 36,
  headWidthInches: 36,
  headHeightInches: 35,
  tailLengthMultiplier: 1.0,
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

export const JACINTA_OPOSSUM_LORE: LoreProfile = {
  fullName: "Jacinta Opossum",
  gender: "Jill (Female)",
  passel: "Opossum Passel",
  heritage: "Opossum Family Lineage (Twin of Camryn)",
  religion: "Rastafari",
  ethnicity: "White / Caucasian",
  vocation: "Gardener, Scientist & Poacher Hunter",
  babylonFree: true,
  interests: [
    "Botany",
    "Soil science",
    "Wildlife preservation",
    "Anti-poaching tactical training",
    "Sustainable land stewardship"
  ],
  narrativeHistory:
    "Jacinta Opossum is a brilliant scientist and skilled gardener sharing the Opossum passel. Alongside her twin sister Camryn, she is dedicated to wildlife preservation and defending fragile ecosystems against illegal exploitation. As an in-law to Melissa and Ashley Opossum, Jacinta contributes to the passel's security by monitoring the growth of protective barrier vegetation and coordinating with local poacher hunters to ensure the safety of all forest kin.",
  ecosystemRole:
    "Standing 5 feet 3 inches at the shoulder with a solid red coat, Jacinta Opossum manages the sanctuary's botanical integrity while serving as a vigilant protector against environmental incursions."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface JacintaOpossumUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof JACINTA_OPOSSUM_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateJacintaGaitState;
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
    tailControlPoints: typeof getJacintaTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const JACINTA_OPOSSUM_UNITS: JacintaOpossumUnitsPackage = {
  UnitI_Morphometrics: JACINTA_OPOSSUM_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: JACINTA_OPOSSUM_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateJacintaGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: JACINTA_OPOSSUM_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    tailControlPoints: getJacintaTailControlPoints
  },
  UnitV_Lore: JACINTA_OPOSSUM_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const JacintaOpossum = {
  id: OpossumId.JACINTA_OPOSSUM,
  name: "Jacinta Opossum",
  color: "Red",
  width: JACINTA_OPOSSUM_DIMENSIONS.width,
  length: JACINTA_OPOSSUM_DIMENSIONS.length,
  headWidth: JACINTA_OPOSSUM_DIMENSIONS.headWidth,
  headHeight: JACINTA_OPOSSUM_DIMENSIONS.headHeight,
  shoulderHeight: JACINTA_OPOSSUM_DIMENSIONS.shoulderHeight,
  noseColor: "Red-Orange",
  eyeColor: "Dark-Green",
  tailColor: "Pink",
  innerEarColor: "Pink",
  gender: "Female" as const,
  headOrientation: "perched on top of her neck",
  description: description,
  playChatter: playJacintaOpossumChatter,
  Units: JACINTA_OPOSSUM_UNITS,
  General: JACINTA_OPOSSUM_GENERAL,
  Parts: parts
};

export default JacintaOpossum;
