/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Camryn_Opossum — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 15 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const CAMRYN_OPOSSUM_COLORS = {
  base: "#90EE90", // Light Green
  skin: "#D2B48C", // Tan with olive undertone
  nose: "#FFC0CB", // Pink
  tail: "#FFC0CB", // Pink
  paws: "#FFD700", // Gold
  outerEar: "#90EE90", // Light-Green
  innerEar: "#FFC0CB", // Pink
  eyes: "#0000FF" // Blue
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const CAMRYN_OPOSSUM_GEOMETRY = {
  earOrientation: "Upright",
  earLength: "Standard",
  headOrientation: "Perched on top of her neck"
};

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const CamrynOpossumAnimations = {
  Colors: CAMRYN_OPOSSUM_COLORS,
  Geometry: CAMRYN_OPOSSUM_GEOMETRY
};

// ============================================================================
// Section: C_Plus_Plus/index.ts
// ============================================================================
export const CamrynOpossumGreenKernelCPP = {
  pigmentModel: "Light Green Spectral Signal IEEE-754",
  greenHex: "#90EE90",

  evaluateReflectance: (wavelengthNm: number = 550): number => {
    // 64-bit precision green peak reflectance
    return (1.000000000000 - Math.abs(wavelengthNm - 550) / 100);
  }
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const CAMRYN_OPOSSUM_DIMENSIONS = {
  shoulderHeight: "5 feet and 3 inches",
  shoulderHeightInches: 63,
  length: 86, // Same as Melissa and Jacinta Opossum
  width: 36,
  headWidth: 36,
  headHeight: 35,
  furryFace: false
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const CAMRYN_OPOSSUM_PARTS = {
  head: "perched_on_neck (36in width, 35in height)",
  ears: "upright_light_green_outer_pink_inner_standard_length",
  eyes: "blue",
  nose: "pink (no nostrils)",
  neck: "perched_on_neck",
  body: "light_green_coat_substantial",
  fur: "Solid light green fur coat (0% furry face coverage, same as Melissa)",
  skin: "Tan with an olive undertone",
  tail: "pink",
  legs: "four_legged_substantial",
  paws: "gold_paws_pink_pads",
  accessories: []
};

export const CAMRYN_OPOSSUM_DESCRIPTION = `Camryn Opossum is a crafted jill opossum sharing the Opossum passel. She is the twin sistren of Jacinta Opossum, and in-law of Melissa and Ashley Opossum. Like her sister, Camryn is a dedicated scientist, gardener, and active poacher hunter who protects fragile ecosystems and defends innocent creatures from exploitation. She features a delicate light green coat with light green outer ears, pink inner ears, tan skin with an olive undertone, and shimmering gold paws with pink pads. Her elegant chatter resonates with a radiant frequency 1.5% higher than Jacinta Opossum.`;

export const description = CAMRYN_OPOSSUM_DESCRIPTION;

export const parts = CAMRYN_OPOSSUM_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const CAMRYN_OPOSSUM_GENERAL = {
  id: OpossumId.CAMRYN_OPOSSUM,
  name: "Camryn Opossum",
  lastName: "Opossum",
  passel: "Opossum Passel",
  gender: "Female",
  sex: "Jill",
  shoulderHeight: "5 feet and 3 inches",
  bodyLength: "86 inches",
  bodyWidth: 36,
  headWidth: 36,
  headHeight: 35,
  furColor: "Light Green",
  skinTone: "Tan with an olive undertone",
  eyeColor: "Blue",
  noseColor: "Pink",
  hasNoNostrils: true,
  tailColor: "Pink",
  outerEarColor: "Light-Green",
  innerEarColor: "Pink",
  pawColor: "Gold",
  pawPadColor: "Pink",
  earOrientation: "Upright",
  earLength: "Standard",
  headOrientation: "Perched on top of her neck",
  furryFace: false,
  babylonFree: true,
  religion: "Rastafari",
  ethnicity: "White / Caucasian (same as Melissa)",
  hasElegantChatter: true,
  chatterPitchOffsetVsJacinta: 0.015,
  accessories: [],
  twinSistrenOfJacinta: true,
  inLawsOfMelissaAndAshley: true
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Camryn Opossum's unique Elegant Chatter sound sequence using the Web Audio API.
 * Pitch is mathematically tuned to 1.5% higher than Jacinta Opossum.
 */
export function playCamrynOpossumChatter(ctx: AudioContext, isRetro: boolean = false, dest?: AudioNode) {
  const config = OpossumChatterConfigs[OpossumId.CAMRYN_OPOSSUM] || {
    pitchOffsetRatio: 0.025150000000,
    startFreq: 1332.695000000000,
    endFreq: 461.317500000000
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
  relativePitchVersusJacintaRatio: number;
}

export const CAMRYN_OPOSSUM_ACOUSTICS: AcousticVocalProfile = {
  startFrequencyHz: 1332.695,
  endFrequencyHz: 461.3175,
  pitchOffsetRatio: 0.02515,
  chirpCount: 6,
  chirpSpacingSeconds: 0.08,
  chirpDurationSeconds: 0.04,
  maxVolumeRatio: 0.20,
  waveform: "sawtooth",
  relativePitchVersusJacintaRatio: 0.015 // +1.5% exactly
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
  return CAMRYN_OPOSSUM_ACOUSTICS.startFrequencyHz + t * (CAMRYN_OPOSSUM_ACOUSTICS.endFrequencyHz - CAMRYN_OPOSSUM_ACOUSTICS.startFrequencyHz);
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

export const CAMRYN_OPOSSUM_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  trotFrequencyHz: 1.82,
  dutyFactor: 0.6,
  strideLengthMeters: 1.42,
  massKg: 168.0,
  suspensionSpringConstantK: 31000.0,
  suspensionDampingConstantC: 1650.0
};

export function evaluateCamrynGaitState(timeSeconds: number) {
  const phase = (timeSeconds * CAMRYN_OPOSSUM_KINEMATIC_CONSTANTS.trotFrequencyHz * 2 * Math.PI) % (2 * Math.PI);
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
  massKg: number = CAMRYN_OPOSSUM_KINEMATIC_CONSTANTS.massKg,
  k: number = CAMRYN_OPOSSUM_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = CAMRYN_OPOSSUM_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function getCamrynTailControlPoints(tailLengthInches: number = 25.8): Array<[number, number]> {
  return [
    [0, 0],
    [tailLengthInches * 0.35, 2.8],
    [tailLengthInches * 0.75, -2.4],
    [tailLengthInches, 0.8]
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

export const CAMRYN_OPOSSUM_MORPHOMETRICS: MorphometricProfile = {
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

export const CAMRYN_OPOSSUM_LORE: LoreProfile = {
  fullName: "Camryn Opossum",
  gender: "Jill (Female)",
  passel: "Opossum Passel",
  heritage: "Opossum Family Lineage (Twin of Jacinta)",
  religion: "Rastafari",
  ethnicity: "White / Caucasian",
  vocation: "Scientist, Gardener & Wildlife Habitat Defender",
  babylonFree: true,
  interests: [
    "Ecosystem restoration",
    "Soil health",
    "Permaculture",
    "Forestry",
    "Defending innocent creatures"
  ],
  narrativeHistory:
    "Camryn Opossum is a dedicated scientist and wildlife habitat defender within the Opossum passel. Working in tandem with her twin sister Jacinta, she focuses on the restoration of degraded forest corridors and the protection of biodiversity. As an in-law to Melissa and Ashley Opossum, Camryn applies her scientific expertise to develop non-invasive monitoring systems that help poacher hunters detect threats without disturbing the natural peace of the sanctuary.",
  ecosystemRole:
    "Standing 5 feet 3 inches at the shoulder with a solid light green coat, Camryn Opossum provides the scientific foundation for the sanctuary's defensive strategies while actively participating in reforestation efforts."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface CamrynOpossumUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof CAMRYN_OPOSSUM_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateCamrynGaitState;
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
    tailControlPoints: typeof getCamrynTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const CAMRYN_OPOSSUM_UNITS: CamrynOpossumUnitsPackage = {
  UnitI_Morphometrics: CAMRYN_OPOSSUM_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: CAMRYN_OPOSSUM_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateCamrynGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: CAMRYN_OPOSSUM_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    tailControlPoints: getCamrynTailControlPoints
  },
  UnitV_Lore: CAMRYN_OPOSSUM_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const CamrynOpossum = {
  id: OpossumId.CAMRYN_OPOSSUM,
  name: "Camryn Opossum",
  color: "Light Green",
  width: CAMRYN_OPOSSUM_DIMENSIONS.width,
  length: CAMRYN_OPOSSUM_DIMENSIONS.length,
  headWidth: CAMRYN_OPOSSUM_DIMENSIONS.headWidth,
  headHeight: CAMRYN_OPOSSUM_DIMENSIONS.headHeight,
  shoulderHeight: CAMRYN_OPOSSUM_DIMENSIONS.shoulderHeight,
  noseColor: "Pink",
  eyeColor: "Blue",
  tailColor: "Pink",
  innerEarColor: "Pink",
  gender: "Female" as const,
  headOrientation: "perched on top of her neck",
  description: description,
  playChatter: playCamrynOpossumChatter,
  Units: CAMRYN_OPOSSUM_UNITS,
  General: CAMRYN_OPOSSUM_GENERAL,
  Parts: parts
};

export default CamrynOpossum;
