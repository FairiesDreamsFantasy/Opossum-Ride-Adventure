/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Daisy_Rose — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 20 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/C_Plus_Plus/index.ts
// ============================================================================
export interface ISkeletalTransformMatrix {
  m00: number; m01: number; m02: number; m03: number;
  m10: number; m11: number; m12: number; m13: number;
  m20: number; m21: number; m22: number; m23: number;
  m30: number; m31: number; m32: number; m33: number;
}

export const DaisyRoseAnimationMatrixCPP = {
  /**
   * Calculates 3D spine bone rotation matrix for Daisy Rose during trot gait:
   */
  computeSpineBoneTransform: (stridePhaseRad: number): ISkeletalTransformMatrix => {
    const pitch = Math.sin(stridePhaseRad) * 0.08;
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    return {
      m00: 1, m01: 0, m02: 0, m03: 0,
      m10: 0, m11: Number(cosP.toFixed(6)), m12: Number((-sinP).toFixed(6)), m13: 0,
      m20: 0, m21: Number(sinP.toFixed(6)), m22: Number(cosP.toFixed(6)), m23: 0,
      m30: 0, m31: 0, m32: 0, m33: 1
    };
  }
};

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const DAISY_ROSE_COLORS = {
  bodyBase: "#ec4899", // Pink base
  flowerDaisy: "#eab308", // Yellow daisy
  flowerBorder: "#2563eb", // Blue border
  outerEar: "#ec4899", // Pink
  innerEar: "#db2777", // Dark-Pink
  skin: "#fde68a", // Light Peach with warm undertone
  eyes: "#3b82f6", // Blue
  nose: "#db2777", // Dark-Pink
  tailBase: "#ec4899", // Pink
  tailSpiral: "#fde047", // Light-Yellow
  paws: "#f472b6", // Light-Pink
  pawPads: "#ffedd5", // Peach
  tiara: "#eab308", // Gold
  tiaraGem: "#fde047", // Light-Yellow
  tiaraGemBorder: "#2563eb", // Blue
  necklaceChain: "#16a34a", // Green
  necklaceCharm: "#10b981" // Diamond charm
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const DAISY_ROSE_DIMENSIONS = {
  shoulderHeight: "6 feet, and 1.00123 inches",
  shoulderHeightInches: 73.00123,
  length: 97.50002804, // 8 feet, 1.50002804 inches
  width: 44.0,
  headWidth: 38.5000144,
  headHeight: 46.5,
  fullHeadHeight: 56.5,
  tailLength: 37.05,
  furryFace: false,
  earScaleFactor: 1.04,
  tailScaleFactor: 1.30
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const DAISY_ROSE_GEOMETRY = {
  body: {
    width: DAISY_ROSE_DIMENSIONS.width,
    length: DAISY_ROSE_DIMENSIONS.length,
    flowerDiameter: 4.0,
    borderCm: 1.5011,
    spacing: 2.5013
  },
  head: {
    width: DAISY_ROSE_DIMENSIONS.headWidth,
    height: DAISY_ROSE_DIMENSIONS.headHeight,
    orientation: "perched_on_neck"
  },
  ears: {
    orientation: "upright",
    scaleFactor: DAISY_ROSE_DIMENSIONS.earScaleFactor
  },
  tail: {
    length: DAISY_ROSE_DIMENSIONS.tailLength,
    scaleFactor: DAISY_ROSE_DIMENSIONS.tailScaleFactor,
    spiralWidthCm: 1.44
  }
};

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const DaisyRoseAnimations = {
  colors: DAISY_ROSE_COLORS,
  geometry: DAISY_ROSE_GEOMETRY
};

// ============================================================================
// Section: C_Plus_Plus/index.ts
// ============================================================================
export const DaisyRoseFlowerGeometryCPP = {
  flowerDiameterInches: 4.0,
  blueBorderThicknessInches: 0.25,

  /**
   * Computes 2D radial coordinate offset for 4-inch flower pattern placement:
   */
  computeFlowerPatternPolarOffset: (angleRad: number, radiusRatio: number = 1.0): { x: number; y: number } => {
    const r = (DaisyRoseFlowerGeometryCPP.flowerDiameterInches / 2.0) * radiusRatio;
    return {
      x: Number((r * Math.cos(angleRad)).toFixed(4)),
      y: Number((r * Math.sin(angleRad)).toFixed(4))
    };
  }
};

// ============================================================================
// Section: Description/Python/index.ts
// ============================================================================
export const DaisyRoseDescriptionCompilerPython = {
  /**
   * Compiles Daisy Rose accessibility narration summary string:
   */
  compileBiometricSummary: (): string => {
    return "Daisy Rose is a female opossum with pink coat adorned with 4-inch yellow daisy flowers surrounded by blue borders, measuring 8 feet 1.5 inches in body length and 6 feet 1.00123 inches in shoulder height.";
  }
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const DAISY_ROSE_PARTS = {
  head: "perched_on_neck (38.5in width, 46.5in height)",
  snout: "standard_rose_proportion",
  ears: "upright_pink_dark_pink_inner (4% larger scale)",
  eyes: "blue",
  nose: "dark-pink (no nostrils)",
  neck: "perched_on_neck",
  body: "pink_base_yellow_daisy_flowers_blue_border (44in width, 97.5in length, 73.00123in shoulder height)",
  fur: "Pink base coat with 4-inch yellow daisy flowers surrounded by 1.5011cm blue borders spaced 2.5013in apart",
  skin: "Light Peach with warm undertone (2% tan hue, 0% furry face coverage)",
  tail: "pink_base_light_yellow_1.44cm_spiral (30% longer tail scale)",
  legs: "four_legged_substantial",
  paws: "light_pink_peach_pads",
  accessories: [
    "gold_tiara_light_yellow_gem_blue_border_diamond_sun",
    "green_chain_diamond_necklace_14in_diamond_charm"
  ]
};

export const DAISY_ROSE_DESCRIPTION = `Daisy Rose is a magnificent large jill opossum of the Rose passel, standing 6 feet and 1.00123 inches at the shoulder. Sister-in-law to Agape Rose, Daisy serves as a solar guardian and operates as a manufacturing technician at a specialized factory producing custom non-mass-produced goods. She wears a Gold Tiara with a 4-inch light-yellow gem, blue border, and diamond sun rays representing daytime leadership, paired with a green chain diamond necklace featuring a 14-inch horizontal diamond charm. Her pink coat is adorned with 4-inch yellow daisy flowers with blue borders, and her elegant chatter pitch is 1.5% lower than Saffron Rose.`;

export const description = DAISY_ROSE_DESCRIPTION;

export const parts = DAISY_ROSE_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const DAISY_ROSE_GENERAL = {
  id: OpossumId.DAISY_ROSE,
  name: "Daisy Rose",
  lastName: "Rose",
  passel: "Rose Passel",
  gender: "Female",
  sex: "Jill",
  shoulderHeight: "6 feet, and 1.00123 inches",
  bodyLength: "8 feet, 1.50002804 inches",
  bodyWidth: 44.0,
  headWidth: 38.5000144,
  headHeight: 46.5,
  furColor: "Pink base with 4-inch yellow daisy flowers surrounded by 1.5011cm blue borders",
  skinTone: "Light Peach with warm undertone (2% tan hue)",
  eyeColor: "Blue",
  noseColor: "Dark-Pink",
  tailColor: "Pink with Light-Yellow 1.44cm spiral",
  outerEarColor: "Pink",
  innerEarColor: "Dark-Pink",
  pawColor: "Light-Pink",
  pawPadColor: "Peach",
  furryFace: false,
  babylonFree: true,
  religion: "Rastafari",
  ethnicity: "White",
  hasElegantChatter: true,
  chatterPitchOffsetVsSaffron: -0.015,
  accessories: [
    "Gold Tiara with circular 4-inch light-yellow gem, blue border, and diamond sun rays",
    "Green chain diamond necklace with 14-inch horizontal diamond-shaped charm"
  ]
};

// ============================================================================
// Section: Rust/index.ts
// ============================================================================
export class DaisyRoseStateLockRust {
  private static isLocked = false;

  public static acquireLock(): boolean {
    if (this.isLocked) return false;
    this.isLocked = true;
    return true;
  }

  public static releaseLock(): void {
    this.isLocked = false;
  }
}

// ============================================================================
// Section: Sounds/C_Plus_Plus/index.ts
// ============================================================================
export const DaisyRoseAudioFormantCPP = {
  centerFrequencyHz: 2850.0, // High-register resonant chatter center
  bandwidthQ: 1.25,

  /**
   * Computes Biquad bandpass coefficients for Daisy Rose chatter:
   */
  computeBiquadCoefficients: (sampleRate: number = 44100): { b0: number; b1: number; b2: number } => {
    const w0 = (2.0 * Math.PI * DaisyRoseAudioFormantCPP.centerFrequencyHz) / sampleRate;
    const alpha = Math.sin(w0) / (2.0 * DaisyRoseAudioFormantCPP.bandwidthQ);
    const b0 = alpha;
    const b1 = 0.0;
    const b2 = -alpha;

    return {
      b0: Number(b0.toFixed(6)),
      b1: Number(b1.toFixed(6)),
      b2: Number(b2.toFixed(6))
    };
  }
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Daisy Rose's unique Elegant Chatter sound sequence using the Web Audio API.
 * High-speed, crystal-clear dual-harmonic sweeps with formant filtering and anti-clicking attack ramp.
 */
export function playDaisyRoseChatter(ctx: AudioContext, isRetro: boolean = false, dest?: AudioNode) {
  const config = OpossumChatterConfigs[OpossumId.DAISY_ROSE] || {
    pitchOffsetRatio: -0.035,
    startFreq: 1280.5,
    endFreq: 443.25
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
export const DaisyRoseSounds = {
  playChatter: playDaisyRoseChatter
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
  relativePitchVersusSaffronRatio: number;
}

export const DAISY_ROSE_ACOUSTICS: AcousticVocalProfile = {
  startFrequencyHz: 1280.5,
  endFrequencyHz: 443.25,
  pitchOffsetRatio: -0.035, // 1.5% lower than Saffron Rose (-0.020 - 0.015)
  chirpCount: 6,
  chirpSpacingSeconds: 0.08,
  chirpDurationSeconds: 0.04,
  maxVolumeRatio: 0.20,
  waveform: "sawtooth",
  relativePitchVersusSaffronRatio: -0.015 // -1.5% exactly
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
  return DAISY_ROSE_ACOUSTICS.startFrequencyHz + t * (DAISY_ROSE_ACOUSTICS.endFrequencyHz - DAISY_ROSE_ACOUSTICS.startFrequencyHz);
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

export const DAISY_ROSE_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  trotFrequencyHz: 1.58,
  dutyFactor: 0.58,
  strideLengthMeters: 2.88,
  massKg: 198.5,
  suspensionSpringConstantK: 36200.0,
  suspensionDampingConstantC: 1880.0
};

export function evaluateDaisyGaitState(timeSeconds: number) {
  const phase = (timeSeconds * DAISY_ROSE_KINEMATIC_CONSTANTS.trotFrequencyHz * 2 * Math.PI) % (2 * Math.PI);
  const verticalDisplacementMeters = 0.042 * Math.sin(phase);
  const pitchAngleRadians = 0.022 * Math.cos(phase);
  return { phase, verticalDisplacementMeters, pitchAngleRadians };
}

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 1.854): number {
  const g = 9.80665;
  return (velocityMs * velocityMs) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  y: number,
  v: number,
  dt: number,
  massKg: number = DAISY_ROSE_KINEMATIC_CONSTANTS.massKg,
  k: number = DAISY_ROSE_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = DAISY_ROSE_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function generateDaisyPatternLattice(
  widthInches: number = 44.0,
  lengthInches: number = 97.50002804,
  flowerDiameterInches: number = 4.0,
  spacingInches: number = 2.5013
): Array<{ x: number; y: number; flowerDiameter: number; blueBorderCm: number }> {
  const lattice: Array<{ x: number; y: number; flowerDiameter: number; blueBorderCm: number }> = [];
  const stepX = flowerDiameterInches + spacingInches;
  const stepY = flowerDiameterInches + spacingInches;

  for (let x = -widthInches / 2 + flowerDiameterInches / 2; x <= widthInches / 2; x += stepX) {
    for (let y = flowerDiameterInches / 2; y <= lengthInches; y += stepY) {
      lattice.push({
        x,
        y,
        flowerDiameter: flowerDiameterInches,
        blueBorderCm: 1.5011
      });
    }
  }

  return lattice;
}

export function getDaisyTailControlPoints(tailLengthInches: number = 37.05): Array<[number, number]> {
  return [
    [0, 0],
    [tailLengthInches * 0.35, 4.2],
    [tailLengthInches * 0.70, -3.8],
    [tailLengthInches, 1.5]
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
export interface MorphometricProfile {
  shoulderHeightInches: number;
  shoulderHeightFormatted: string;
  bodyLengthInches: number; // Excludes head and tail
  fullBodyLengthInches: number; // Includes head and tail
  bodyWidthInches: number;
  headWidthInches: number;
  headHeightInches: number;
  fullHeadHeightInches: number;
  tailLengthInches: number;
  massKg: number;
  maxRiderHeightFormatted: string;
  earScaleFactor: number;
  tailScaleFactor: number;
  furryFace: boolean;
}

export const DAISY_ROSE_MORPHOMETRICS: MorphometricProfile = {
  shoulderHeightInches: 73.00123,
  shoulderHeightFormatted: "6 feet, and 1.00123 inches",
  bodyLengthInches: 97.50002804, // 8 feet, 1.50002804 inches
  fullBodyLengthInches: 139.750036,
  bodyWidthInches: 44.0,
  headWidthInches: 38.5000144,
  headHeightInches: 46.5,
  fullHeadHeightInches: 56.5,
  tailLengthInches: 37.05, // 30% longer for scale (28.5 * 1.3)
  massKg: 198.5,
  maxRiderHeightFormatted: "6 feet and 1 inch",
  earScaleFactor: 1.04, // 4% larger for scale
  tailScaleFactor: 1.30, // 30% longer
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

export const DAISY_ROSE_LORE: LoreProfile = {
  fullName: "Daisy Rose",
  gender: "Jill (Female)",
  passel: "Rose Passel",
  heritage: "Rose Family Lineage",
  religion: "Rastafari",
  ethnicity: "White",
  vocation: "Solar Guardian & Custom Non-Mass-Produced Factory Manufacturing Technician",
  babylonFree: true,
  interests: [
    "Gardening",
    "Helping others",
    "Renewable energy",
    "Jamaican culture",
    "Employment",
    "Government reform",
    "Copyleft and open-source culture",
    "Coding",
    "Gaming",
    "Arcades",
    "Japanese cuisine",
    "Chinese cuisine",
    "Jamaican cuisine",
    "Community work",
    "Science"
  ],
  narrativeHistory:
    "Daisy Rose is a large jill opossum born into the Rose passel. Encouraged by her mother, a skilled farmer, Daisy developed a passion for gardening early in life. Attending a Babylon-Free school, she studied global systemic issues and taken educational trips to understand why Babylon fosters chaos. Becoming a solar guardian, Daisy helped poacher hunters track down illegal poachers and reduce ivory trade to protect elephants. Her sister-in-law, Agape Rose, wears a white gold tiara with a glowing moon gem at night. Today, Daisy works at a specialized factory manufacturing custom non-mass-produced goods tailored to customer specifications.",
  ecosystemRole:
    "At 6 feet 1.00123 inches shoulder height, Daisy Rose provides exceptional stability and solar-guarding reassurance. Her pink coat decorated with 4-inch daisy patterns with blue borders and her gold sun tiara reflect her daytime solar leadership."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface DaisyRoseUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof DAISY_ROSE_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateDaisyGaitState;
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
    patternLattice: typeof generateDaisyPatternLattice;
    tailControlPoints: typeof getDaisyTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const DAISY_ROSE_UNITS: DaisyRoseUnitsPackage = {
  UnitI_Morphometrics: DAISY_ROSE_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: DAISY_ROSE_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateDaisyGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: DAISY_ROSE_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    patternLattice: generateDaisyPatternLattice,
    tailControlPoints: getDaisyTailControlPoints
  },
  UnitV_Lore: DAISY_ROSE_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const DaisyRoseOpossum = {
  id: OpossumId.DAISY_ROSE,
  name: "Daisy Rose",
  color: "Pink with 4-inch yellow daisy flowers surrounded by blue borders",
  width: DAISY_ROSE_DIMENSIONS.width,
  length: DAISY_ROSE_DIMENSIONS.length,
  headWidth: DAISY_ROSE_DIMENSIONS.headWidth,
  headHeight: DAISY_ROSE_DIMENSIONS.headHeight,
  shoulderHeight: DAISY_ROSE_DIMENSIONS.shoulderHeight,
  noseColor: "Dark-Pink",
  eyeColor: "Blue",
  tailColor: "Pink with Light-Yellow 1.44cm spiral",
  innerEarColor: "Dark-Pink",
  gender: "Female" as const,
  headOrientation: "perched on top of her neck",
  description: description,
  playChatter: playDaisyRoseChatter,
  Units: DAISY_ROSE_UNITS,
  General: DAISY_ROSE_GENERAL,
  Parts: parts
};

export default DaisyRoseOpossum;
