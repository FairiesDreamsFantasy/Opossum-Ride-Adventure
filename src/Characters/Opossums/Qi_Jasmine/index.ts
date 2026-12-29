/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Qi_Jasmine — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 15 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const QI_JASMINE_COLORS = {
  base: "#0000FF", // Blue
  circlePattern: "#228B22", // Green circles
  skin: "#FFDAB9", // Peach
  nose: "#FFC0CB", // Pink
  tail: "#FFC0CB", // Pink
  paws: "#FFFF00", // Yellow
  outerEar: "#0000FF", // Blue
  innerEar: "#FFC0CB", // Pink
  eyes: "#ADD8E6" // Light-Blue
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const QI_JASMINE_GEOMETRY = {
  circleDiameter: 4.8,
  circleSpacing: 1.88,
  earOrientation: "Upright",
  earLength: "Standard"
};

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const QiJasmineAnimations = {
  Colors: QI_JASMINE_COLORS,
  Geometry: QI_JASMINE_GEOMETRY
};

// ============================================================================
// Section: C_Plus_Plus/index.ts
// ============================================================================
export const QiJasmineCirclePatternCPP = {
  patternType: "Green Circle Grid Overlay",
  circleDiameterInches: 4.8,
  spacingInches: 1.88,

  evaluatePatternBounds: (lengthInches: number = 7.1234): { startY: number; endY: number } => {
    return {
      startY: Number((lengthInches * 0.15).toFixed(4)),
      endY: Number((lengthInches * 0.85).toFixed(4))
    };
  }
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const QI_JASMINE_DIMENSIONS = {
  shoulderHeight: "5 feet and 7.123 inches",
  shoulderHeightInches: 67.123,
  length: 85.48, // Body Length excluding head and tail (7.1234 ft converted to inches)
  width: 38.88,
  headWidth: 37.77,
  headHeight: 44.88,
  furryFace: false,
  circleDiameterInches: 4.8,
  circleSpacingInches: 1.88
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const QI_JASMINE_PARTS = {
  head: "perched_on_neck (37.77in width, 44.88in height)",
  ears: "upright_blue_pink_inner_standard_length",
  eyes: "light-blue",
  nose: "pink (no nostrils)",
  neck: "perched_on_neck",
  body: "blue_base_with_green_4.8in_diameter_circles_spaced_by_1.88in",
  fur: "Blue base coat with evenly spaced green circular pattern (0% furry face coverage)",
  skin: "Peach",
  tail: "pink",
  legs: "four_legged_substantial",
  paws: "yellow_paws_pink_pads",
  accessories: [
    "silver_diamond_necklace_with_circular_11.5in_diameter_diamond_charm"
  ]
};

export const QI_JASMINE_DESCRIPTION = `Qi Jasmine is an opossum who is part of a Jasmine passel, a triplet sistren of Dale Jasmine, and sister of Stacey Jasmine. She is a known partner who fight poachers, and help other poacher hunters who protect animals from being poached. During her early times of her employment; she has captured over 444 poachers in just one week. She has also became a technician who converted old mobile phones into devices used by poacher hunters who track down poachers, prevent trafficking of ivory, rhino horms, and turtle eggs. She has been helping to end trade of turtle meat, and help end the trade of pangolin meat. Even she protected her own kin from being poached (applies to ordinary opossums via real world)!
Qi hasn't started working at a factory yet because, she dedicated her life, fighting poachers, and protecting endangered species by 99.9% daily. Like her triplet sister; her family members has joined the military, fighting poachers.
Qi likes traveling to China, but she is aware of dictators who cause problems. And she predicted the dictatorship will collapse. That's when she takes a trip to Japan to take a break from her duty as a poacher hunter.
Not just she fought poachers, she also fought drug cartels, human traffickers, sex traffickers, and gun traffickers. She also helped the government convert seized weapons into playground equipment for idren and adults, gardening tools, and even farming tools. She has once helped scuttled a ship that belonged to traffickers who were end up in USA's secure prison on the face of the planet for their rest of their lives!
Today, she is still fighting poachers each day, and she doesn't have idren just yet.`;

export const description = QI_JASMINE_DESCRIPTION;

export const parts = QI_JASMINE_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const QI_JASMINE_GENERAL = {
  id: OpossumId.QI_JASMINE,
  name: "Qi Jasmine",
  lastName: "Jasmine",
  passel: "Jasmine Passel",
  gender: "Female",
  sex: "Jill",
  shoulderHeight: "5 feet and 7.123 inches",
  bodyLength: "7.1234 inches",
  bodyWidth: 38.88,
  headWidth: 37.77,
  headHeight: 44.88,
  furColor: "Blue base with green 4.8-inch diameter circles spaced by 1.88 inches",
  skinTone: "Peach",
  eyeColor: "Light-Blue",
  noseColor: "Pink",
  hasNoNostrils: true,
  tailColor: "Pink",
  outerEarColor: "Blue",
  innerEarColor: "Pink",
  pawColor: "Yellow",
  pawPadColor: "Pink",
  furryFace: false,
  babylonFree: true,
  religion: "Rastafari only",
  ethnicity: "Primary White (mother White, father Black)",
  hasElegantChatter: true,
  chatterPitchOffsetVsDale: 0.00002,
  accessories: [
    "Silver Diamond necklace with a circular diamond charm that is 11.5 inches in diameter"
  ],
  sistrenOfStaceyJasmine: true,
  tripletOfDaleJasmine: true,
  lunarLeadership: true
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Qi Jasmine's unique Elegant Chatter sound sequence using the Web Audio API.
 * Pitch is mathematically tuned to 0.002% higher than Dale Jasmine.
 */
export function playQiJasminChatter(ctx: AudioContext, isRetro: boolean = false, dest?: AudioNode) {
  const config = OpossumChatterConfigs[OpossumId.QI_JASMINE] || {
    pitchOffsetRatio: -0.03640292,
    startFreq: 1278.707860045728,
    endFreq: 442.624258708128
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
  relativePitchVersusDaleRatio: number;
}

export const QI_JASMINE_ACOUSTICS: AcousticVocalProfile = {
  startFrequencyHz: 1278.7078600,
  endFrequencyHz: 442.6242587,
  pitchOffsetRatio: -0.03640292,
  chirpCount: 6,
  chirpSpacingSeconds: 0.08,
  chirpDurationSeconds: 0.04,
  maxVolumeRatio: 0.20,
  waveform: "sawtooth",
  relativePitchVersusDaleRatio: 0.00002 // +0.002% exactly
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
  return QI_JASMINE_ACOUSTICS.startFrequencyHz + t * (QI_JASMINE_ACOUSTICS.endFrequencyHz - QI_JASMINE_ACOUSTICS.startFrequencyHz);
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

export const QI_JASMINE_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  trotFrequencyHz: 1.85,
  dutyFactor: 0.55,
  strideLengthMeters: 1.45,
  massKg: 175.5,
  suspensionSpringConstantK: 32500.0,
  suspensionDampingConstantC: 1750.0
};

export function evaluateQiGaitState(timeSeconds: number) {
  const phase = (timeSeconds * QI_JASMINE_KINEMATIC_CONSTANTS.trotFrequencyHz * 2 * Math.PI) % (2 * Math.PI);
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
  massKg: number = QI_JASMINE_KINEMATIC_CONSTANTS.massKg,
  k: number = QI_JASMINE_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = QI_JASMINE_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function generateQiCircleLattice(
  widthInches: number = 38.88,
  lengthInches: number = 7.1234
): { baseColor: string; circleColor: string; circleBounds: { xMin: number; xMax: number; yMin: number; yMax: number } } {
  return {
    baseColor: "#0000FF", // Blue
    circleColor: "#228B22", // Green circles
    circleBounds: {
      xMin: -widthInches * 0.45,
      xMax: widthInches * 0.45,
      yMin: lengthInches * 0.15,
      yMax: lengthInches * 0.85
    }
  };
}

export function getQiTailControlPoints(tailLengthInches: number = 28.0): Array<[number, number]> {
  return [
    [0, 0],
    [tailLengthInches * 0.3, 2.0],
    [tailLengthInches * 0.6, -1.5],
    [tailLengthInches, 0.0]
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

export const QI_JASMINE_MORPHOMETRICS: MorphometricProfile = {
  shoulderHeightInches: 67.123,
  shoulderHeightFormatted: "5 feet and 7.123 inches",
  bodyLengthInches: 7.1234,
  bodyWidthInches: 38.88,
  headWidthInches: 37.77,
  headHeightInches: 44.88,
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

export const QI_JASMINE_LORE: LoreProfile = {
  fullName: "Qi Jasmine",
  gender: "Jill (Female)",
  passel: "Jasmine Passel",
  heritage: "Jasmine Family Lineage (Triplet of Dale & Jamie)",
  religion: "Rastafari only",
  ethnicity: "Primary White (Mother White, Father Black)",
  vocation: "Anti-Poaching Tech Specialist & Lunar Leadership Member",
  babylonFree: true,
  interests: [
    "Hardware hacking",
    "Recycling mobile tech",
    "Wildlife preservation",
    "Anti-trafficking operations",
    "Martial arts"
  ],
  narrativeHistory:
    "Qi Jasmine is a high-tech poacher hunter within the Jasmine passel. She specializes in converting decommissioned mobile devices into high-precision tracking sensors used to intercept illegal trade in ivory and rhino horns. A fierce defender of her kin and all innocent species, Qi has personally facilitated the arrest of hundreds of poachers. She predicted the collapse of several oppressive dictatorships and often travels to Japan for tactical and spiritual replenishment when not on active duty.",
  ecosystemRole:
    "Standing 5 feet 7.123 inches at the shoulder with a blue coat and green circular pattern, Qi Jasmine serves as a technical sentinel within the Lunar Leadership, monitoring the borders for illegal incursions."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface QiJasmineUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof QI_JASMINE_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateQiGaitState;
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
    circleLattice: typeof generateQiCircleLattice;
    tailControlPoints: typeof getQiTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const QI_JASMINE_UNITS: QiJasmineUnitsPackage = {
  UnitI_Morphometrics: QI_JASMINE_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: QI_JASMINE_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateQiGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: QI_JASMINE_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    circleLattice: generateQiCircleLattice,
    tailControlPoints: getQiTailControlPoints
  },
  UnitV_Lore: QI_JASMINE_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const QiJasmineOpossum = {
  id: OpossumId.QI_JASMINE,
  name: "Qi Jasmine",
  color: "Blue base with green circles",
  width: QI_JASMINE_DIMENSIONS.width,
  length: QI_JASMINE_DIMENSIONS.length,
  headWidth: QI_JASMINE_DIMENSIONS.headWidth,
  headHeight: QI_JASMINE_DIMENSIONS.headHeight,
  shoulderHeight: QI_JASMINE_DIMENSIONS.shoulderHeight,
  noseColor: "Pink",
  eyeColor: "Light-Blue",
  tailColor: "Pink",
  innerEarColor: "Pink",
  gender: "Female" as const,
  headOrientation: "perched on top of her neck",
  description: description,
  playChatter: playQiJasminChatter,
  Units: QI_JASMINE_UNITS,
  General: QI_JASMINE_GENERAL,
  Parts: parts
};

export default QiJasmineOpossum;
