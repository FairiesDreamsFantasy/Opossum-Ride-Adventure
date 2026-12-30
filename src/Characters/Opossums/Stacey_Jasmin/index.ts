/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Stacey_Jasmin — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 16 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const STACEY_JASMIN_COLORS = {
  bodyBase: "#7e22ce", // Purple base
  saddlePattern: "#eab308", // Yellow saddle
  outerEar: "#7e22ce", // Purple
  innerEar: "#db2777", // Dark-Pink
  skin: "#eab308", // Tan with yellowish undertone
  eyes: "#312e81", // Indigo
  nose: "#db2777", // Dark-Pink
  tailBase: "#db2777", // Dark-Pink
  paws: "#f97316", // Yellow-Orange
  pawPads: "#db2777", // Dark-Pink
  tiara: "#e2e8f0", // White Gold
  tiaraGem: "#eab308" // Yellow moon gem
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const STACEY_JASMIN_DIMENSIONS = {
  shoulderHeight: "5 feet, 8.999 inches",
  shoulderHeightInches: 68.999,
  length: 95.9988, // 7.9999 feet
  width: 38.5,
  headWidth: 36.0,
  headHeight: 43.0,
  fullHeadHeight: 53.0,
  tailLength: 28.0,
  furryFace: false,
  furThicknessPercent: 135
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const STACEY_JASMIN_GEOMETRY = {
  body: {
    width: STACEY_JASMIN_DIMENSIONS.width,
    length: STACEY_JASMIN_DIMENSIONS.length,
    furThicknessPercent: 135
  },
  head: {
    width: STACEY_JASMIN_DIMENSIONS.headWidth,
    height: STACEY_JASMIN_DIMENSIONS.headHeight,
    orientation: "perched_on_neck"
  },
  ears: {
    orientation: "upright"
  },
  tail: {
    length: STACEY_JASMIN_DIMENSIONS.tailLength
  }
};

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const StaceyJasminAnimations = {
  colors: STACEY_JASMIN_COLORS,
  geometry: STACEY_JASMIN_GEOMETRY
};

// ============================================================================
// Section: C_Plus_Plus/index.ts
// ============================================================================
export const StaceyJasminBeaglePatternCPP = {
  saddlePatternType: "Yellow Beagle Saddle Overlay",

  evaluatePatternBounds: (lengthInches: number = 95.9988): { startY: number; endY: number } => {
    return {
      startY: Number((lengthInches * 0.25).toFixed(4)),
      endY: Number((lengthInches * 0.70).toFixed(4))
    };
  }
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const STACEY_JASMIN_PARTS = {
  head: "perched_on_neck (36in width, 43in height)",
  snout: "standard_jasmine_proportion",
  ears: "upright_purple_dark_pink_inner",
  eyes: "indigo",
  nose: "dark-pink (no nostrils)",
  neck: "perched_on_neck",
  body: "purple_base_yellow_saddle_beagle_pattern (38.5in width, 95.9988in length, 68.999in shoulder height)",
  fur: "Purple base coat with yellow saddle (beagle pattern, 35% thicker fur)",
  skin: "Tan with yellowish undertone (0% furry face coverage)",
  tail: "dark-pink",
  legs: "four_legged_substantial",
  paws: "yellow_orange_paws_dark_pink_pads",
  accessories: [
    "white_gold_tiara_circular_yellow_moon_gem"
  ]
};

export const STACEY_JASMIN_DESCRIPTION = `Stacey Jasmin is a vibrant large jill opossum of the Jasmine passel, standing 5 feet, 8.999 inches at the shoulder. Partner to Agape Rose, Stacey manages a physical record store for non-digital communities and works actively as an anti-poaching advocate, climate change awareness supporter, and child/family safety defender. She wears a White Gold Tiara featuring a circular yellow moon gem at its center. Her purple coat features a yellow saddle beagle pattern with 35% thicker fur, and her elegant chatter pitch is 0.10% lower than Callie Rose.`;

export const description = STACEY_JASMIN_DESCRIPTION;

export const parts = STACEY_JASMIN_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const STACEY_JASMIN_GENERAL = {
  id: OpossumId.STACEY_JASMIN,
  name: "Stacey Jasmin",
  lastName: "Jasmin",
  passel: "Jasmine Passel",
  gender: "Female",
  sex: "Jill",
  shoulderHeight: "5 feet, 8.999 inches",
  bodyLength: "7.9999 feet",
  bodyWidth: 38.5,
  headWidth: 36.0,
  headHeight: 43.0,
  furColor: "Purple base with yellow saddle (beagle pattern, 35% thicker fur)",
  skinTone: "Tan with yellowish undertone",
  eyeColor: "Indigo",
  noseColor: "Dark-Pink",
  tailColor: "Dark-Pink",
  outerEarColor: "Purple",
  innerEarColor: "Dark-Pink",
  pawColor: "Yellow-Orange",
  pawPadColor: "Dark-Pink",
  furryFace: false,
  babylonFree: true,
  religion: "Rastafari",
  ethnicity: "White",
  hasElegantChatter: true,
  chatterPitchOffsetVsCallie: -0.0010,
  accessories: [
    "White Gold Tiara with circular yellow moon gem"
  ]
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Stacey Jasmin's unique Elegant Chatter sound sequence using the Web Audio API.
 * High-speed, crystal-clear dual-harmonic sweeps with formant filtering and anti-clicking attack ramp.
 */
export function playStaceyJasminChatter(ctx: AudioContext, isRetro: boolean = false, dest?: AudioNode) {
  const config = OpossumChatterConfigs[OpossumId.STACEY_JASMIN] || {
    pitchOffsetRatio: -0.0365,
    startFreq: 1278.58,
    endFreq: 442.58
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
// Section: Sounds/index.tsx
// ============================================================================
export const StaceyJasminSounds = {
  playChatter: playStaceyJasminChatter
};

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
  relativePitchVersusCallieRatio: number;
}

export const STACEY_JASMIN_ACOUSTICS: AcousticVocalProfile = {
  startFrequencyHz: 1278.58,
  endFrequencyHz: 442.58,
  pitchOffsetRatio: -0.0365, // 0.10% lower than Callie Rose (-0.0355 - 0.0010)
  chirpCount: 6,
  chirpSpacingSeconds: 0.08,
  chirpDurationSeconds: 0.04,
  maxVolumeRatio: 0.20,
  waveform: "sawtooth",
  relativePitchVersusCallieRatio: -0.0010 // -0.10% exactly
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
  return STACEY_JASMIN_ACOUSTICS.startFrequencyHz + t * (STACEY_JASMIN_ACOUSTICS.endFrequencyHz - STACEY_JASMIN_ACOUSTICS.startFrequencyHz);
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

export const STACEY_JASMIN_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  trotFrequencyHz: 1.54,
  dutyFactor: 0.58,
  strideLengthMeters: 2.78,
  massKg: 185.2,
  suspensionSpringConstantK: 35200.0,
  suspensionDampingConstantC: 1840.0
};

export function evaluateStaceyGaitState(timeSeconds: number) {
  const phase = (timeSeconds * STACEY_JASMIN_KINEMATIC_CONSTANTS.trotFrequencyHz * 2 * Math.PI) % (2 * Math.PI);
  const verticalDisplacementMeters = 0.038 * Math.sin(phase);
  const pitchAngleRadians = 0.019 * Math.cos(phase);
  return { phase, verticalDisplacementMeters, pitchAngleRadians };
}

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 1.752): number {
  const g = 9.80665;
  return (velocityMs * velocityMs) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  y: number,
  v: number,
  dt: number,
  massKg: number = STACEY_JASMIN_KINEMATIC_CONSTANTS.massKg,
  k: number = STACEY_JASMIN_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = STACEY_JASMIN_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function generateStaceyBeagleSaddleLattice(
  widthInches: number = 38.5,
  lengthInches: number = 95.9988
): { baseColor: string; saddleColor: string; saddleBounds: { xMin: number; xMax: number; yMin: number; yMax: number } } {
  return {
    baseColor: "#7e22ce", // Purple base
    saddleColor: "#eab308", // Yellow saddle
    saddleBounds: {
      xMin: -widthInches * 0.4,
      xMax: widthInches * 0.4,
      yMin: lengthInches * 0.25,
      yMax: lengthInches * 0.75
    }
  };
}

export function getStaceyTailControlPoints(tailLengthInches: number = 28.0): Array<[number, number]> {
  return [
    [0, 0],
    [tailLengthInches * 0.35, 3.0],
    [tailLengthInches * 0.70, -2.5],
    [tailLengthInches, 1.0]
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
export interface MorphometricProfile {
  shoulderHeightInches: number;
  shoulderHeightFormatted: string;
  bodyLengthInches: number;
  fullBodyLengthInches: number;
  bodyWidthInches: number;
  headWidthInches: number;
  headHeightInches: number;
  fullHeadHeightInches: number;
  tailLengthInches: number;
  massKg: number;
  maxRiderHeightFormatted: string;
  furThicknessPercent: number;
  furryFace: boolean;
}

export const STACEY_JASMIN_MORPHOMETRICS: MorphometricProfile = {
  shoulderHeightInches: 68.999,
  shoulderHeightFormatted: "5 feet, 8.999 inches",
  bodyLengthInches: 95.9988, // 7.9999 feet
  fullBodyLengthInches: 135.9988,
  bodyWidthInches: 38.5,
  headWidthInches: 36.0,
  headHeightInches: 43.0,
  fullHeadHeightInches: 53.0,
  tailLengthInches: 28.0,
  massKg: 185.2,
  maxRiderHeightFormatted: "5 feet and 9 inches",
  furThicknessPercent: 135, // 35% thicker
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

export const STACEY_JASMIN_LORE: LoreProfile = {
  fullName: "Stacey Jasmin",
  gender: "Jill (Female)",
  passel: "Jasmine Passel",
  heritage: "Jasmine Family Lineage",
  religion: "Rastafari",
  ethnicity: "White",
  vocation: "Record Store Manager & Community Safety Advocate",
  babylonFree: true,
  interests: [
    "Studying stars at night",
    "Space",
    "Climate change awareness",
    "Supporting poacher hunters",
    "Gardening"
  ],
  narrativeHistory:
    "Stacey Jasmin is a jill opossum of the Jasmine passel who partnered with Agape Rose following a series of night poaching incidents and illegal trade attempts. A firm non-violence advocate, Stacey works at a physical record store catering to non-digital communities and vinyl music enthusiasts. She has assisted law enforcement in tracking down illegal cartels responsible for urban chaos and worked to support individuals recovering from substance abuse. Stacey actively combats anti-opossum pseudoscience, advocates for child protection, and works to end family violence and parental greed behind closed doors.",
  ecosystemRole:
    "Standing 5 feet 8.999 inches at the shoulder with a purple coat, yellow saddle, 35% thicker fur, and a white gold tiara with a circular yellow moon gem, Stacey Jasmin is a dedicated nocturnal protector and community guardian."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface StaceyJasminUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof STACEY_JASMIN_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateStaceyGaitState;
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
    saddleLattice: typeof generateStaceyBeagleSaddleLattice;
    tailControlPoints: typeof getStaceyTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const STACEY_JASMIN_UNITS: StaceyJasminUnitsPackage = {
  UnitI_Morphometrics: STACEY_JASMIN_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: STACEY_JASMIN_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateStaceyGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: STACEY_JASMIN_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    saddleLattice: generateStaceyBeagleSaddleLattice,
    tailControlPoints: getStaceyTailControlPoints
  },
  UnitV_Lore: STACEY_JASMIN_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const StaceyJasminOpossum = {
  id: OpossumId.STACEY_JASMIN,
  name: "Stacey Jasmin",
  color: "Purple base with yellow saddle beagle pattern",
  width: STACEY_JASMIN_DIMENSIONS.width,
  length: STACEY_JASMIN_DIMENSIONS.length,
  headWidth: STACEY_JASMIN_DIMENSIONS.headWidth,
  headHeight: STACEY_JASMIN_DIMENSIONS.headHeight,
  shoulderHeight: STACEY_JASMIN_DIMENSIONS.shoulderHeight,
  noseColor: "Dark-Pink",
  eyeColor: "Indigo",
  tailColor: "Dark-Pink",
  innerEarColor: "Dark-Pink",
  gender: "Female" as const,
  headOrientation: "perched on top of her neck",
  description: description,
  playChatter: playStaceyJasminChatter,
  Units: STACEY_JASMIN_UNITS,
  General: STACEY_JASMIN_GENERAL,
  Parts: parts
};

export default StaceyJasminOpossum;
