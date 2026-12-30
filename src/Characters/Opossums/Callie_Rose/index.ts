/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Callie_Rose — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 16 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const CALLIE_ROSE_COLORS = {
  bodyBase: "#eab308", // Yellowish-gold base
  circlePattern: "#2563eb", // Blue circle
  circleBorder: "#4338ca", // Indigo border
  outerEar: "#eab308", // Yellowish-gold
  innerEar: "#b45309", // Red-gold
  skin: "#d2b48c", // Tan with warm undertone
  eyes: "#16a34a", // Green
  nose: "#b45309", // Red-gold
  tailBase: "#b45309", // Red-gold
  paws: "#78350f", // Bronze
  pawPads: "#b45309", // Red-gold
  tiara: "#2563eb", // Blue
  tiaraGem: "#10b981", // Emerald green
  necklaceChain: "#7c3aed", // Violet
  necklaceCharm: "#f97316" // Orange
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const CALLIE_ROSE_DIMENSIONS = {
  shoulderHeight: "5 feet, 11.444401003 inches",
  shoulderHeightInches: 71.444401003,
  length: 95.88880003001, // 7 feet, 11.88880003001 inches
  width: 40.5,
  headWidth: 38.5,
  headHeight: 44.5,
  fullHeadHeight: 57.85,
  tailLength: 28.5,
  furryFace: false,
  earScaleFactor: 1.05,
  earLengthFactor: 1.30
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const CALLIE_ROSE_GEOMETRY = {
  body: {
    width: CALLIE_ROSE_DIMENSIONS.width,
    length: CALLIE_ROSE_DIMENSIONS.length,
    circleDiameter: 4.5,
    borderCm: 1.8,
    spacing: 3.0
  },
  head: {
    width: CALLIE_ROSE_DIMENSIONS.headWidth,
    height: CALLIE_ROSE_DIMENSIONS.headHeight,
    orientation: "perched_on_neck"
  },
  ears: {
    orientation: "upright",
    scaleFactor: CALLIE_ROSE_DIMENSIONS.earScaleFactor,
    lengthFactor: CALLIE_ROSE_DIMENSIONS.earLengthFactor
  },
  tail: {
    length: CALLIE_ROSE_DIMENSIONS.tailLength
  }
};

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const CallieRoseAnimations = {
  colors: CALLIE_ROSE_COLORS,
  geometry: CALLIE_ROSE_GEOMETRY
};

// ============================================================================
// Section: C_Plus_Plus/index.ts
// ============================================================================
export const CallieRoseCircleGeometryCPP = {
  circleDiameterInches: 4.5,

  computeCircleAreaSqInches: (): number => {
    const r = CallieRoseCircleGeometryCPP.circleDiameterInches / 2.0;
    return Number((Math.PI * r * r).toFixed(4));
  }
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const CALLIE_ROSE_PARTS = {
  head: "perched_on_neck (38.5in width, 44.5in height)",
  snout: "standard_rose_proportion",
  ears: "upright_yellowish_gold (30% longer, 5% larger scale)",
  eyes: "green",
  nose: "red_gold",
  neck: "perched_on_neck",
  body: "yellowish_gold_blue_circles_indigo_border (40.5in width, 95.8888in length, 71.4444in shoulder height)",
  fur: "Yellowish-gold base coat with 4.5-inch blue circles surrounded by 1.8cm indigo borders spaced 3in apart",
  skin: "Tan with warm undertone (0% furry face coverage)",
  tail: "red_gold",
  legs: "four_legged_substantial",
  paws: "bronze_paws_red_gold_pads",
  accessories: [
    "white_gold_brass_circular_reading_glasses",
    "blue_tiara_6in_vertical_emerald_gem",
    "violet_diamond_necklace_3.5in_orange_circular_charm"
  ]
};

export const CALLIE_ROSE_DESCRIPTION = `Callie Rose is a distinguished large jill opossum of the Rose passel, standing 5 feet, 11.444401003 inches at the shoulder. Sister-in-law to Daisy Rose, Callie is an industrial safety whistleblower and independent factory owner producing 100% Babylon-Free goods. She wears circular reading glasses made of white gold mixed with brass, a blue tiara featuring a 6-inch vertical oval emerald, and a violet diamond necklace with a 3.5-inch circular orange charm. Her yellowish-gold coat is patterned with 4.5-inch blue circles with indigo borders, and her elegant chatter pitch is 0.05% lower than Daisy Rose.`;

export const description = CALLIE_ROSE_DESCRIPTION;

export const parts = CALLIE_ROSE_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const CALLIE_ROSE_GENERAL = {
  id: OpossumId.CALLIE_ROSE,
  name: "Callie Rose",
  lastName: "Rose",
  passel: "Rose Passel",
  gender: "Female",
  sex: "Jill",
  shoulderHeight: "5 feet, 11.444401003 inches",
  bodyLength: "7 feet, 11.88880003001 inches",
  bodyWidth: 40.5,
  headWidth: 38.5,
  headHeight: 44.5,
  furColor: "Yellowish-gold base with 4.5-inch blue circles surrounded by 1.8cm indigo borders",
  skinTone: "Tan with warm undertone",
  eyeColor: "Green",
  noseColor: "Red Gold",
  tailColor: "Red Gold",
  outerEarColor: "Yellowish-Gold",
  innerEarColor: "Red-Gold",
  pawColor: "Bronze",
  pawPadColor: "Red Gold",
  furryFace: false,
  babylonFree: true,
  religion: "Rastafari",
  ethnicity: "White",
  hasElegantChatter: true,
  chatterPitchOffsetVsDaisy: -0.0005,
  accessories: [
    "Circular white gold & brass reading glasses",
    "Blue tiara with 6-inch vertical oval emerald gem",
    "Violet diamond necklace with 3.5-inch circular orange charm"
  ]
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Callie Rose's unique Elegant Chatter sound sequence using the Web Audio API.
 * High-speed, crystal-clear dual-harmonic sweeps with formant filtering and anti-clicking attack ramp.
 */
export function playCallieRoseChatter(ctx: AudioContext, isRetro: boolean = false, dest?: AudioNode) {
  const config = OpossumChatterConfigs[OpossumId.CALLIE_ROSE] || {
    pitchOffsetRatio: -0.0355,
    startFreq: 1279.86,
    endFreq: 443.03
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
export const CallieRoseSounds = {
  playChatter: playCallieRoseChatter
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
  relativePitchVersusDaisyRatio: number;
}

export const CALLIE_ROSE_ACOUSTICS: AcousticVocalProfile = {
  startFrequencyHz: 1279.86,
  endFrequencyHz: 443.03,
  pitchOffsetRatio: -0.0355, // 0.05% lower than Daisy Rose (-0.035 - 0.0005)
  chirpCount: 6,
  chirpSpacingSeconds: 0.08,
  chirpDurationSeconds: 0.04,
  maxVolumeRatio: 0.20,
  waveform: "sawtooth",
  relativePitchVersusDaisyRatio: -0.0005 // -0.05% exactly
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
  return CALLIE_ROSE_ACOUSTICS.startFrequencyHz + t * (CALLIE_ROSE_ACOUSTICS.endFrequencyHz - CALLIE_ROSE_ACOUSTICS.startFrequencyHz);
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

export const CALLIE_ROSE_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  trotFrequencyHz: 1.56,
  dutyFactor: 0.58,
  strideLengthMeters: 2.84,
  massKg: 192.4,
  suspensionSpringConstantK: 35800.0,
  suspensionDampingConstantC: 1860.0
};

export function evaluateCallieGaitState(timeSeconds: number) {
  const phase = (timeSeconds * CALLIE_ROSE_KINEMATIC_CONSTANTS.trotFrequencyHz * 2 * Math.PI) % (2 * Math.PI);
  const verticalDisplacementMeters = 0.040 * Math.sin(phase);
  const pitchAngleRadians = 0.020 * Math.cos(phase);
  return { phase, verticalDisplacementMeters, pitchAngleRadians };
}

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 1.814): number {
  const g = 9.80665;
  return (velocityMs * velocityMs) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  y: number,
  v: number,
  dt: number,
  massKg: number = CALLIE_ROSE_KINEMATIC_CONSTANTS.massKg,
  k: number = CALLIE_ROSE_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = CALLIE_ROSE_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function generateCallieCircleLattice(
  widthInches: number = 40.5,
  lengthInches: number = 95.88880003001,
  circleDiameterInches: number = 4.5,
  spacingInches: number = 3.0
): Array<{ x: number; y: number; circleDiameter: number; indigoBorderCm: number }> {
  const lattice: Array<{ x: number; y: number; circleDiameter: number; indigoBorderCm: number }> = [];
  const stepX = circleDiameterInches + spacingInches;
  const stepY = circleDiameterInches + spacingInches;

  for (let x = -widthInches / 2 + circleDiameterInches / 2; x <= widthInches / 2; x += stepX) {
    for (let y = circleDiameterInches / 2; y <= lengthInches; y += stepY) {
      lattice.push({
        x,
        y,
        circleDiameter: circleDiameterInches,
        indigoBorderCm: 1.8
      });
    }
  }

  return lattice;
}

export function getCallieTailControlPoints(tailLengthInches: number = 28.5): Array<[number, number]> {
  return [
    [0, 0],
    [tailLengthInches * 0.35, 3.2],
    [tailLengthInches * 0.70, -2.8],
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
  earScaleFactor: number;
  earLengthFactor: number;
  furryFace: boolean;
}

export const CALLIE_ROSE_MORPHOMETRICS: MorphometricProfile = {
  shoulderHeightInches: 71.444401003,
  shoulderHeightFormatted: "5 feet, 11.444401003 inches",
  bodyLengthInches: 95.88880003001, // 7 feet, 11.88880003001 inches
  fullBodyLengthInches: 138.88880003001,
  bodyWidthInches: 40.5,
  headWidthInches: 38.5,
  headHeightInches: 44.5,
  fullHeadHeightInches: 57.85, // 30% longer ears
  tailLengthInches: 28.5,
  massKg: 192.4,
  maxRiderHeightFormatted: "5 feet and 11 inches",
  earScaleFactor: 1.05, // 5% larger for scale
  earLengthFactor: 1.30, // 30% longer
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

export const CALLIE_ROSE_LORE: LoreProfile = {
  fullName: "Callie Rose",
  gender: "Jill (Female)",
  passel: "Rose Passel",
  heritage: "Rose Family Lineage",
  religion: "Rastafari",
  ethnicity: "White",
  vocation: "Factory Owner & Industrial Safety Whistleblower",
  babylonFree: true,
  interests: [
    "Employment",
    "Traveling",
    "Technology",
    "Computer science (treating AI as a tool)",
    "Gaming",
    "Arcades",
    "Gardening",
    "Farming",
    "Zoology",
    "Artistry"
  ],
  narrativeHistory:
    "Callie Rose is a jill opossum of the Rose passel and sister-in-law to Daisy Rose. Formerly employed as a freezer technician at a manufacturing plant, Callie consistently applied scientific analysis to fix refrigeration systems. When fraudulent owners acquired the factory and compromised safety to prioritize capital over human life, Callie alerted employees of an impending explosion. Her warning enabled a complete evacuation before the blast wiped out the plant and led to the arrest of the fraudulent owners for financial crime. Staying hidden to protect herself from retaliatory attacks, Callie eventually founded her own factory where 100% Babylon-Free goods are produced safely and ethically.",
  ecosystemRole:
    "Standing 5 feet 11.444401003 inches at the shoulder with circular white gold & brass reading glasses, a 6-inch vertical emerald tiara, and a violet diamond necklace, Callie Rose embodies industrial safety and scientific whistleblower courage."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface CallieRoseUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof CALLIE_ROSE_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateCallieGaitState;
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
    circleLattice: typeof generateCallieCircleLattice;
    tailControlPoints: typeof getCallieTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const CALLIE_ROSE_UNITS: CallieRoseUnitsPackage = {
  UnitI_Morphometrics: CALLIE_ROSE_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: CALLIE_ROSE_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateCallieGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: CALLIE_ROSE_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    circleLattice: generateCallieCircleLattice,
    tailControlPoints: getCallieTailControlPoints
  },
  UnitV_Lore: CALLIE_ROSE_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const CallieRoseOpossum = {
  id: OpossumId.CALLIE_ROSE,
  name: "Callie Rose",
  color: "Yellowish-gold base with 4.5-inch blue circles surrounded by indigo borders",
  width: CALLIE_ROSE_DIMENSIONS.width,
  length: CALLIE_ROSE_DIMENSIONS.length,
  headWidth: CALLIE_ROSE_DIMENSIONS.headWidth,
  headHeight: CALLIE_ROSE_DIMENSIONS.headHeight,
  shoulderHeight: CALLIE_ROSE_DIMENSIONS.shoulderHeight,
  noseColor: "Red Gold",
  eyeColor: "Green",
  tailColor: "Red Gold",
  innerEarColor: "Red-Gold",
  gender: "Female" as const,
  headOrientation: "perched on top of her neck",
  description: description,
  playChatter: playCallieRoseChatter,
  Units: CALLIE_ROSE_UNITS,
  General: CALLIE_ROSE_GENERAL,
  Parts: parts
};

export default CallieRoseOpossum;
