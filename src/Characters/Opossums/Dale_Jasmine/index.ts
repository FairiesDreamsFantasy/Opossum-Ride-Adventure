/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Dale_Jasmine — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 15 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const DALE_JASMINE_COLORS = {
  base: "#E6E6FA", // Lavender
  rosePattern: "#228B22", // Green roses
  skin: "#FFDAB9", // Peach
  nose: "#FFC0CB", // Pink
  tail: "#FFC0CB", // Pink
  paws: "#FFFFFF", // White
  outerEar: "#E6E6FA", // Lavender
  innerEar: "#FFC0CB", // Pink
  eyes: "#90EE90" // Light-Green
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const DALE_JASMINE_GEOMETRY = {
  roseDiameter: 3.777,
  roseSpacing: 3.001,
  tailLengthScale: 1.2,
  earOrientation: "Upright",
  earLength: "Medium-Long"
};

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const DaleJasmineAnimations = {
  Colors: DALE_JASMINE_COLORS,
  Geometry: DALE_JASMINE_GEOMETRY
};

// ============================================================================
// Section: C_Plus_Plus/index.ts
// ============================================================================
export const DaleJasmineRosePatternCPP = {
  patternType: "Green Rose Grid Overlay",
  roseDiameterInches: 3.777,
  spacingInches: 3.001,

  evaluatePatternBounds: (lengthInches: number = 7.1234): { startY: number; endY: number } => {
    return {
      startY: Number((lengthInches * 0.1).toFixed(4)),
      endY: Number((lengthInches * 0.9).toFixed(4))
    };
  }
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const DALE_JASMINE_DIMENSIONS = {
  shoulderHeight: "5 feet and 7.123 inches",
  shoulderHeightInches: 67.123,
  length: 85.48, // Body Length excluding head and tail (7.1234 ft converted to inches)
  width: 38.88,
  headWidth: 37.77,
  headHeight: 44.88,
  tailLengthMultiplier: 1.2, // 20% longer for scale
  furryFace: false,
  roseDiameterInches: 3.777,
  roseSpacingInches: 3.001
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const DALE_JASMINE_PARTS = {
  head: "perched_on_neck (37.77in width, 44.88in height)",
  ears: "upright_lavender_solid_pink_inner_medium_long",
  eyes: "light-green",
  nose: "pink (no nostrils)",
  neck: "perched_on_neck",
  body: "lavender_base_with_green_3.777in_diameter_roses_spaced_by_3.001in",
  fur: "Lavender base coat with evenly spaced green rose pattern (0% furry face coverage)",
  skin: "Peach",
  tail: "pink_20_percent_longer_for_scale",
  legs: "four_legged_substantial",
  paws: "white_paws_pink_pads",
  accessories: [
    "gold_diamond_necklace_with_large_12.5in_horizontal_diamond_charm"
  ]
};

export const DALE_JASMINE_DESCRIPTION = `Dale Jasmine is an opossum of a Jasmine passel. She is Stacey's true syster, rather than sister in law. She is a member of a lunar leardership via the lunar realm. She was once a factory worker where peanuts are mass produced,--before it was shut down after a poisoning scandal, and infection scandal. She has been alerting customers about infected peanuts that are being shipped to supermarkets. That resulted to death of 20,000 people. The owner of a business was sent to prison for 75 years as a life sentence. Dale has been warning the government about the peanut supply issue.
After Dale has switched to a different job, she became a "Babylon-Free" food safety advocate. And she has been preventing capitalism from being prioritized. However; her previous place of employment has their factories torn down into a garden, and her new place of employment has started increasing safety by investing 40% of their earnings to increase safety for factory workers.
Dale doesn't have idren just yet because, she rather wait later on.
Interestingly, her ancesters has chose factory ownership over slave trade because, they believed use of factory machinery reduces labor costs... however; some products what does these factories what their families owned has produced hand-made products with a higher price. They do have parts of her family who joined the military to prevent human trafficking, sex trafficking, and cruelty to children.
Today, Dale is still working at a factory, and she is still a safety advocate.`;

export const description = DALE_JASMINE_DESCRIPTION;

export const parts = DALE_JASMINE_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const DALE_JASMINE_GENERAL = {
  id: OpossumId.DALE_JASMINE,
  name: "Dale Jasmine",
  lastName: "Jasmine",
  passel: "Jasmine Passel",
  gender: "Female",
  sex: "Jill",
  shoulderHeight: "5 feet and 7.123 inches",
  bodyLength: "7.1234 inches",
  bodyWidth: 38.88,
  headWidth: 37.77,
  headHeight: 44.88,
  furColor: "Lavender base with green 3.777-inch diameter roses spaced by 3.001 inches",
  skinTone: "Peach",
  eyeColor: "Light-Green",
  noseColor: "Pink",
  hasNoNostrils: true,
  tailColor: "Pink",
  outerEarColor: "Lavender (solid color)",
  innerEarColor: "Pink",
  pawColor: "White",
  pawPadColor: "Pink",
  furryFace: false,
  babylonFree: true,
  religion: "Rastafari only",
  ethnicity: "Primary White (mother White, father Black)",
  hasElegantChatter: true,
  chatterPitchOffsetVsStacey: 0.00008,
  accessories: [
    "Gold diamond necklace with a large 12.5-inch horizontal diamond charm"
  ],
  sistrenOfStaceyJasmine: true,
  lunarLeadership: true
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Dale Jasmine's unique Elegant Chatter sound sequence using the Web Audio API.
 * Pitch is mathematically tuned to 0.008% higher than Stacey Jasmine.
 */
export function playDaleJasminChatter(ctx: AudioContext, isRetro: boolean = false, dest?: AudioNode) {
  const config = OpossumChatterConfigs[OpossumId.DALE_JASMINE] || {
    pitchOffsetRatio: -0.03642292,
    startFreq: 1278.6822864,
    endFreq: 442.6154064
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
  relativePitchVersusStaceyRatio: number;
}

export const DALE_JASMINE_ACOUSTICS: AcousticVocalProfile = {
  startFrequencyHz: 1278.6822864,
  endFrequencyHz: 442.6154064,
  pitchOffsetRatio: -0.03642292,
  chirpCount: 6,
  chirpSpacingSeconds: 0.08,
  chirpDurationSeconds: 0.04,
  maxVolumeRatio: 0.20,
  waveform: "sawtooth",
  relativePitchVersusStaceyRatio: 0.00008 // +0.008% exactly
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
  return DALE_JASMINE_ACOUSTICS.startFrequencyHz + t * (DALE_JASMINE_ACOUSTICS.endFrequencyHz - DALE_JASMINE_ACOUSTICS.startFrequencyHz);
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

export const DALE_JASMINE_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  trotFrequencyHz: 1.85,
  dutyFactor: 0.55,
  strideLengthMeters: 1.45,
  massKg: 175.5,
  suspensionSpringConstantK: 32500.0,
  suspensionDampingConstantC: 1750.0
};

export function evaluateDaleGaitState(timeSeconds: number) {
  const phase = (timeSeconds * DALE_JASMINE_KINEMATIC_CONSTANTS.trotFrequencyHz * 2 * Math.PI) % (2 * Math.PI);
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
  massKg: number = DALE_JASMINE_KINEMATIC_CONSTANTS.massKg,
  k: number = DALE_JASMINE_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = DALE_JASMINE_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function generateDaleRoseLattice(
  widthInches: number = 38.88,
  lengthInches: number = 7.1234
): { baseColor: string; roseColor: string; roseBounds: { xMin: number; xMax: number; yMin: number; yMax: number } } {
  return {
    baseColor: "#E6E6FA", // Lavender
    roseColor: "#228B22", // Green roses
    roseBounds: {
      xMin: -widthInches * 0.45,
      xMax: widthInches * 0.45,
      yMin: lengthInches * 0.1,
      yMax: lengthInches * 0.9
    }
  };
}

export function getDaleTailControlPoints(tailLengthInches: number = 28.0): Array<[number, number]> {
  return [
    [0, 0],
    [tailLengthInches * 0.4, 4.0],
    [tailLengthInches * 0.8, -3.5],
    [tailLengthInches, 1.5]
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

export const DALE_JASMINE_MORPHOMETRICS: MorphometricProfile = {
  shoulderHeightInches: 67.123,
  shoulderHeightFormatted: "5 feet and 7.123 inches",
  bodyLengthInches: 7.1234, // Body Length excluding head and tail
  bodyWidthInches: 38.88,
  headWidthInches: 37.77,
  headHeightInches: 44.88,
  tailLengthMultiplier: 1.2, // 20% longer for scale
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

export const DALE_JASMINE_LORE: LoreProfile = {
  fullName: "Dale Jasmine",
  gender: "Jill (Female)",
  passel: "Jasmine Passel",
  heritage: "Jasmine Family Lineage (True Syster of Stacey)",
  religion: "Rastafari only",
  ethnicity: "Primary White (Mother White, Father Black)",
  vocation: "Lunar Leadership Member & Food Safety Advocate",
  babylonFree: true,
  interests: [
    "Food safety auditing",
    "Preventing capitalism prioritization",
    "Military history",
    "Anti-trafficking operations",
    "Industrial safety"
  ],
  narrativeHistory:
    "Dale Jasmine is an opossum of a Jasmine passel and Stacey's true syster. Once a factory worker in a peanut facility, she brought a major poisoning scandal to light, leading to significant government reforms. After the facility was converted into a garden, Dale transitioned to becoming a dedicated food safety advocate, ensuring that corporate greed never supersedes worker or consumer safety. Her ancestors chose industrial ownership over exploitative trade, believing in the value of honorable labor and machine-assisted precision.",
  ecosystemRole:
    "Standing 5 feet 7.123 inches at the shoulder with a lavender coat and green rose pattern, Dale Jasmine serves as a member of the Lunar Leadership, monitoring supply chains and protecting the realm's food integrity."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface DaleJasmineUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof DALE_JASMINE_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateDaleGaitState;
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
    roseLattice: typeof generateDaleRoseLattice;
    tailControlPoints: typeof getDaleTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const DALE_JASMINE_UNITS: DaleJasmineUnitsPackage = {
  UnitI_Morphometrics: DALE_JASMINE_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: DALE_JASMINE_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateDaleGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: DALE_JASMINE_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    roseLattice: generateDaleRoseLattice,
    tailControlPoints: getDaleTailControlPoints
  },
  UnitV_Lore: DALE_JASMINE_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const DaleJasmineOpossum = {
  id: OpossumId.DALE_JASMINE,
  name: "Dale Jasmine",
  color: "Lavender with green rose pattern",
  width: DALE_JASMINE_DIMENSIONS.width,
  length: DALE_JASMINE_DIMENSIONS.length,
  headWidth: DALE_JASMINE_DIMENSIONS.headWidth,
  headHeight: DALE_JASMINE_DIMENSIONS.headHeight,
  shoulderHeight: DALE_JASMINE_DIMENSIONS.shoulderHeight,
  noseColor: "Pink",
  eyeColor: "Light-Green",
  tailColor: "Pink",
  innerEarColor: "Pink",
  gender: "Female" as const,
  headOrientation: "perched on top of her neck",
  description: description,
  playChatter: playDaleJasminChatter,
  Units: DALE_JASMINE_UNITS,
  General: DALE_JASMINE_GENERAL,
  Parts: parts
};

export default DaleJasmineOpossum;
