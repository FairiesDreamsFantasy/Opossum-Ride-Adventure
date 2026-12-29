/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Kady_Rose — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 23 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const KADY_COLOR_PALETTE = {
  furColor: "#d1d5db", // Light Gray
  furAccent: "#9ca3af",
  skinColor: "#3d2712", // Dark-Brown
  faceColor: "#3d2712",
  eyeColor: "#86efac", // Light-Green
  noseColor: "#ea580c", // Red-Orange (no nostrils)
  tailColor: "#ea580c", // Red-Orange
  outerEarColor: "#d1d5db", // Light Gray
  earCircleColor: "#cd7f32", // Bronze circles (1.5 cm)
  innerEarColor: "#78350f", // Reddish-brown
  pawColor: "#ea580c", // Saffron / Orange
  earringColor: "#eab308", // Gold 3-inch earrings
  necklaceColor: "#ef4444", // Red necklace
  heartCharmColor: "#f472b6" // Pink heart charm
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
export function drawKady2D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.fillStyle = KADY_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 18, 28, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
export function drawKady3D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  // Red-Orange winding tail
  ctx.strokeStyle = KADY_COLOR_PALETTE.tailColor;
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y + 12);
  ctx.bezierCurveTo(x - 24, y + 32, x - 40, y + 12, x - 52, y + 28);
  ctx.stroke();

  // Light Gray Body (48 in width)
  ctx.fillStyle = KADY_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 48 * 0.62, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer Ears (Light Gray with 1.5 cm bronze circles)
  ctx.fillStyle = KADY_COLOR_PALETTE.outerEarColor;
  ctx.beginPath();
  ctx.arc(x - 16, y - 20, 10, 0, Math.PI * 2);
  ctx.arc(x + 16, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Bronze circles on outer ears
  ctx.fillStyle = KADY_COLOR_PALETTE.earCircleColor;
  ctx.beginPath();
  ctx.arc(x - 18, y - 22, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 18, y - 22, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Inner Ears (Reddish-brown)
  ctx.fillStyle = KADY_COLOR_PALETTE.innerEarColor;
  ctx.beginPath();
  ctx.arc(x - 16, y - 20, 6.2, 0, Math.PI * 2);
  ctx.arc(x + 16, y - 20, 6.2, 0, Math.PI * 2);
  ctx.fill();

  // Head (47.5 in width, 46 in height) - Dark-brown face skin
  ctx.fillStyle = KADY_COLOR_PALETTE.faceColor;
  ctx.beginPath();
  ctx.ellipse(x, y - 16, 47.5 * 0.44, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Light-Green Eyes
  ctx.fillStyle = KADY_COLOR_PALETTE.eyeColor;
  ctx.beginPath();
  ctx.arc(x - 9, y - 17, 3.4, 0, Math.PI * 2);
  ctx.arc(x + 9, y - 17, 3.4, 0, Math.PI * 2);
  ctx.fill();

  // Eye highlights
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x - 10, y - 18, 1, 0, Math.PI * 2);
  ctx.arc(x + 8, y - 18, 1, 0, Math.PI * 2);
  ctx.fill();

  // Red-Orange Nose (no nostrils)
  ctx.fillStyle = KADY_COLOR_PALETTE.noseColor;
  ctx.beginPath();
  ctx.arc(x, y - 21, 5, 0, Math.PI * 2);
  ctx.fill();

  // Accessories: Gold 3-inch earrings & red necklace with pink heart-shaped charm
  ctx.strokeStyle = KADY_COLOR_PALETTE.earringColor;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(x - 22, y - 16, 3.2, 0, Math.PI * 2);
  ctx.arc(x + 22, y - 16, 3.2, 0, Math.PI * 2);
  ctx.stroke();

  // Red necklace
  ctx.strokeStyle = KADY_COLOR_PALETTE.necklaceColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y - 4, 12, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();

  // Pink Heart Charm
  ctx.fillStyle = KADY_COLOR_PALETTE.heartCharmColor;
  ctx.beginPath();
  ctx.arc(x - 1.5, y + 8, 2, 0, Math.PI * 2);
  ctx.arc(x + 1.5, y + 8, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 3.5, y + 8.5);
  ctx.lineTo(x, y + 12);
  ctx.lineTo(x + 3.5, y + 8.5);
  ctx.fill();

  // Saffron Paws
  ctx.fillStyle = KADY_COLOR_PALETTE.pawColor;
  ctx.beginPath();
  ctx.ellipse(x - 14, y + 22, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 14, y + 22, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Accessories/index.tsx
// ============================================================================
export const KADY_ACCESSORIES = {
  hasAccessories: true,
  earrings: "3-inch diameter gold hoop earrings",
  necklace: "red necklace with pink heart-shaped charm",
  items: ["gold_earrings_3in", "red_necklace", "pink_heart_charm"]
};

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export const KADY_PATTERN_PALETTE = {
  patternType: "Solid_Light_Gray_Bronze_Ear_Circles",
  earCirclesDiameterCm: 1.5,
  hasGeometricDiamonds: false
};

// ============================================================================
// Section: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================
export const KADY_TEXTURE_PALETTE = {
  pelageDensity: 0.96,
  roughness: 0.30,
  shadingProfile: "Light_Gray_Silk"
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const KADY_GEOMETRY = {
  aspectRatio: 95.0 / 48.0,
  headBodyRatio: 47.5 / 95.0,
  torsoHeightScale: 0.62,
  snoutLengthScale: 1.0
};

// ============================================================================
// Section: Animations/Movements/index.tsx
// ============================================================================
export const KADY_MOVEMENTS = {
  gait: "elegant_trot",
  strideFrequency: 3.4,
  jumpCurve: "parabolic_sine"
};

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getKadyPixelationSettings(blockSize: number) {
  return {
    characterId: "kady_rose",
    retroScaleMultiplier: blockSize > 4 ? 0.94 : 1.0,
    ditherIntensity: blockSize > 1 ? 0.20 : 0
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
export function drawKadyPolygons(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.strokeStyle = KADY_COLOR_PALETTE.furColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(x, y, 48 * 0.62, 24, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y - 16, 47.5 * 0.44, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const KADY_PARTS = {
    head: "perched_upright (47.5in width, 46in height)",
    snout: "standard_rose_proportion",
    ears: "light_gray_bronze_circles",
    eyes: "light-green",
    nose: "red-orange",
    neck: "perched_upright",
    body: "light_gray_bronze_circles (48in width, 95in length, 71in shoulder height)",
    fur: "Light Gray fur with bronze ear circles",
    skin: "Honey Dark-Brown (0% furry face coverage)",
    tail: "flexible_winding_red_orange",
    legs: "four_legged_substantial",
    paws: "saffron_padded",
    accessories: [
      "gold_earrings_3in",
      "red_necklace_pink_heart"
    ]
  };

export const KadyAnimations = {
  draw2D: drawKady2D,
  draw3D: drawKady3D,
  drawPolygons: drawKadyPolygons,
  getPixelationSettings: getKadyPixelationSettings,
  ColorPalette: KADY_COLOR_PALETTE,
  Geometry: KADY_GEOMETRY,
  Parts: KADY_PARTS,
  Movements: KADY_MOVEMENTS,
  Accessories: KADY_ACCESSORIES
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const KADY_ROSE_DIMENSIONS = {
  shoulderHeightInches: 71.0,
  shoulderHeightText: "5 feet and 11 inches",
  bodyLengthInches: 95.0, // 7 ft 11 in
  bodyWidthInches: 48.0,
  headWidthInches: 47.5,
  headHeightInches: 46.0,
  furryFacePercentage: 0.0,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30,
  earCircleDiameterCm: 1.5
};

export const dimensions = {
  width: 48.0,
  length: 95.0, // 7 ft 11 in
  headWidth: 47.5,
  headHeight: 46.0,
  shoulderHeight: "5 feet and 11 inches"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const KADY_ROSE_PARTS = {
    head: "perched_upright (47.5in width, 46in height)",
    snout: "standard_rose_proportion",
    ears: "light_gray_bronze_circles",
    eyes: "light-green",
    nose: "red-orange",
    neck: "perched_upright",
    body: "light_gray_bronze_circles (48in width, 95in length, 71in shoulder height)",
    fur: "Light Gray fur with bronze ear circles",
    skin: "Honey Dark-Brown (0% furry face coverage)",
    tail: "flexible_winding_red_orange",
    legs: "four_legged_substantial",
    paws: "saffron_padded",
    accessories: [
      "gold_earrings_3in",
      "red_necklace_pink_heart"
    ]
  };

export const KADY_ROSE_DESCRIPTION = `Kady Rose is a compassionate, dedicated female opossum of the Rose passel. Sister to Saffron, Jahmella, and Agape in the Rose passel, Kady has spent years working as a skilled industrial craftsman and community mentor. Deeply committed to the Babylon-Free Rastafari livity, she has continually stood by childhood companions through economic hardship and advocated for honest labor, mutual aid, and self-determination over Babylonian exploitation.`;

export const description = KADY_ROSE_DESCRIPTION;

export const parts = KADY_ROSE_PARTS;

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
export function playKadyChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
): void {
  const config = OpossumChatterConfigs[OpossumId.KADY_ROSE];
  playCraftedOpossumElegantChatterA(
    ctx,
    destination,
    isRetro,
    config.pitchOffsetRatio,
    config.startFreq,
    config.endFreq
  );
}

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export class KadyRoseGeneralEngine {
  public static readonly characterId = "kady_rose";
  public static readonly characterName = "Kady Rose";

  public static getProfile() {
    return {
      id: "kady_rose",
      name: "Kady Rose",
      gender: "Female",
      sex: "Female",
      shoulderHeight: KADY_ROSE_DIMENSIONS.shoulderHeightText,
      width: KADY_ROSE_DIMENSIONS.bodyWidthInches,
      length: KADY_ROSE_DIMENSIONS.bodyLengthInches,
      headWidth: KADY_ROSE_DIMENSIONS.headWidthInches,
      headHeight: KADY_ROSE_DIMENSIONS.headHeightInches,
      color: "Light Gray",
      eyeColor: "Light-Green",
      noseColor: "Red-Orange",
      tailColor: "Red-Orange",
      innerEarColor: "Reddish-brown",
      outerEarColor: "Light Gray",
      pawColor: "Saffron",
      skinColor: "Dark-Brown",
      headOrientation: "perched on top of her neck",
      description: KADY_ROSE_DESCRIPTION,
      strideFrequency: 3.4,
      chatterStartFreq: 1168.0032,
      chatterEndFreq: 404.3088,
      chatterVolume: 0.198,
      isBabylonFree: true,
      isFancyOpossum: true,
      furryFacePercentage: KADY_ROSE_DIMENSIONS.furryFacePercentage
    };
  }

  public static render(ctx: CanvasRenderingContext2D, x: number, y: number, is3D: boolean = true): void {
    if (is3D) {
      KadyAnimations.draw3D(ctx, x, y);
    } else {
      KadyAnimations.draw2D(ctx, x, y);
    }
  }

  public static vocalize(ctx: AudioContext, destination?: AudioNode): void {
    playKadyChatter(ctx, false, destination);
  }
}

// ============================================================================
// Section: Sounds/Synthesizer/index.ts
// ============================================================================
export const KadySynthesizer = {
  playChatter: playKadyChatter,
  baseFrequency: 1168.0032,
  endFrequency: 404.3088,
  strideFrequency: 3.4
};

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
/**
 * ============================================================================
 * KADY ROSE - UNIT III: ACOUSTICS & VOCALIZATION SYNTHESIS
 * ============================================================================
 * Biomechanical acoustics, formant frequency modeling (F0-F4), biquad filter
 * transfer functions, and Web Audio DSP parameters for Kady Rose's chatter.
 *
 * Vocal Profile:
 * - Fundamental Frequency Range (F0): 404.31 Hz - 1168.00 Hz (-10.1536% offset)
 * - Start Frequency: 1168.0032 Hz
 * - End Frequency: 404.3088 Hz
 * - Chirp Count: 6 chirps per elegant chatter burst
 * - Inter-chirp Spacing: 80 ms (0.08 s)
 * - Chirp Duration: 40 ms (0.04 s)
 * - Peak Amplitude Volume: 0.180
 */

export interface FormantBand {
  frequencyHz: number;
  bandwidthHz: number;
  gainDb: number;
  qFactor: number;
}

export interface AcousticVocalProfile {
  name: string;
  id: string;
  pitchOffsetRatio: number;
  startFrequencyHz: number;
  endFrequencyHz: number;
  chirpCount: number;
  chirpDurationSeconds: number;
  chirpSpacingSeconds: number;
  peakGain: number;
  carrierWaveform: "sawtooth" | "square" | "sine" | "triangle";
  formants: {
    F0: FormantBand;
    F1: FormantBand;
    F2: FormantBand;
    F3: FormantBand;
    F4: FormantBand;
  };
}

export interface BiquadFilterCoefficients {
  b0: number;
  b1: number;
  b2: number;
  a0: number;
  a1: number;
  a2: number;
}

export function calculateBiquadBandpassCoefficients(
  fc: number,
  Q: number,
  fs: number = 44100
): BiquadFilterCoefficients {
  const w0 = (2.0 * Math.PI * fc) / fs;
  const alpha = Math.sin(w0) / (2.0 * Q);

  const b0 = alpha;
  const b1 = 0.0;
  const b2 = -alpha;
  const a0 = 1.0 + alpha;
  const a1 = -2.0 * Math.cos(w0);
  const a2 = 1.0 - alpha;

  return {
    b0: b0 / a0,
    b1: b1 / a0,
    b2: b2 / a0,
    a0: 1.0,
    a1: a1 / a0,
    a2: a2 / a0
  };
}

export function evaluateChirpFrequency(
  t: number,
  duration: number,
  fStart: number,
  fEnd: number
): number {
  if (t <= 0) return fStart;
  if (t >= duration) return fEnd;
  const ratio = fEnd / fStart;
  return fStart * Math.pow(ratio, t / duration);
}

export const KADY_ROSE_ACOUSTICS: AcousticVocalProfile = {
  name: "Kady Rose",
  id: "kady_rose",
  pitchOffsetRatio: -0.101536,
  startFrequencyHz: 1168.0032,
  endFrequencyHz: 404.3088,
  chirpCount: 6,
  chirpDurationSeconds: 0.040,
  chirpSpacingSeconds: 0.080,
  peakGain: 0.180,
  carrierWaveform: "sawtooth",
  formants: {
    F0: {
      frequencyHz: 404.31,
      bandwidthHz: 44.0,
      gainDb: 0.0,
      qFactor: 404.31 / 44.0 // ~9.19
    },
    F1: {
      frequencyHz: 735.0,   // Resonant lower industrial chest cavity
      bandwidthHz: 76.0,
      gainDb: -3.0,
      qFactor: 735.0 / 76.0 // 9.67
    },
    F2: {
      frequencyHz: 1610.0,  // Sturdy oral tract resonance
      bandwidthHz: 116.0,
      gainDb: -5.6,
      qFactor: 1610.0 / 116.0 // 13.88
    },
    F3: {
      frequencyHz: 2590.0,  // Nasal timber resonance
      bandwidthHz: 172.0,
      gainDb: -10.2,
      qFactor: 2590.0 / 172.0 // 15.06
    },
    F4: {
      frequencyHz: 3740.0,  // Cranial resonance
      bandwidthHz: 242.0,
      gainDb: -15.8,
      qFactor: 3740.0 / 242.0 // 15.45
    }
  }
};

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * KADY ROSE - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Kady Rose.
 *
 * Biomechanical Specifications:
 * - Leg Length (Hip/Shoulder to Paw): 35.5 inches (0.9017 m)
 * - Trot Cadence: Substantial, high-traction diagonal gait (LF + RH, RF + LH)
 * - Nominal Duty Factor (beta): 0.58
 * - Target Trot Velocity Range: 2.2 m/s to 4.4 m/s
 * - Gravity Constant g: 9.80665 m/s^2
 */

export interface LimbSuspensionState {
  displacement: number;
  velocity: number;
}

export interface GaitPhaseState {
  timeSeconds: number;
  strideFraction: number;
  leftForeContact: boolean;
  rightForeContact: boolean;
  leftHindContact: boolean;
  rightHindContact: boolean;
  verticalGroundReactionForceN: number;
  zmpX: number;
  zmpZ: number;
  dynamicStabilityMargin: number;
}

export interface QuadrupedKinematicConstants {
  massKg: number;
  legLengthMeters: number;
  nominalStrideFrequencyHz: number;
  dutyFactor: number;
  suspensionSpringConstantK: number;
  suspensionDampingConstantC: number;
  supportPolygonHalfWidthM: number;
  supportPolygonHalfLengthM: number;
}

export const KADY_ROSE_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1970.0,
  legLengthMeters: 0.9017,
  nominalStrideFrequencyHz: 1.45,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 38500.0,
  suspensionDampingConstantC: 4200.0,
  supportPolygonHalfWidthM: 0.6096,  // Half of 48-inch body width
  supportPolygonHalfLengthM: 1.2065  // Half of 95-inch body length
};

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.9017): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = KADY_ROSE_KINEMATIC_CONSTANTS.massKg,
  k: number = KADY_ROSE_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = KADY_ROSE_KINEMATIC_CONSTANTS.suspensionDampingConstantC
): LimbSuspensionState {
  const acceleration = (y: number, v: number): number => {
    return (externalForceN - c * v - k * y) / massKg;
  };

  const k1_y = initialState.velocity;
  const k1_v = acceleration(initialState.displacement, initialState.velocity);

  const y2 = initialState.displacement + 0.5 * dt * k1_y;
  const v2 = initialState.velocity + 0.5 * dt * k1_v;
  const k2_y = v2;
  const k2_v = acceleration(y2, v2);

  const y3 = initialState.displacement + 0.5 * dt * k2_y;
  const v3 = initialState.velocity + 0.5 * dt * k2_v;
  const k3_y = v3;
  const k3_v = acceleration(y3, v3);

  const y4 = initialState.displacement + dt * k3_y;
  const v4 = initialState.velocity + dt * k3_v;
  const k4_y = v4;
  const k4_v = acceleration(y4, v4);

  const nextDisplacement = initialState.displacement + (dt / 6.0) * (k1_y + 2.0 * k2_y + 2.0 * k3_y + k4_y);
  const nextVelocity = initialState.velocity + (dt / 6.0) * (k1_v + 2.0 * k2_v + 2.0 * k3_v + k4_v);

  return {
    displacement: nextDisplacement,
    velocity: nextVelocity
  };
}

export function evaluateKadyGaitState(
  timeSeconds: number,
  forwardVelocityMs: number = 3.2,
  constants: QuadrupedKinematicConstants = KADY_ROSE_KINEMATIC_CONSTANTS
): GaitPhaseState {
  const g = 9.80665;
  const cyclePeriod = 1.0 / constants.nominalStrideFrequencyHz;
  const strideFraction = (timeSeconds % cyclePeriod) / cyclePeriod;

  const beta = constants.dutyFactor;
  
  const pair1Active = strideFraction < beta;
  const pair2Fraction = (strideFraction + 0.50) % 1.0;
  const pair2Active = pair2Fraction < beta;

  const lf = pair1Active;
  const rh = pair1Active;
  const rf = pair2Active;
  const lh = pair2Active;

  const staticWeight = constants.massKg * g;
  const dynamicHarmonic = Math.sin(strideFraction * 2.0 * Math.PI);
  const verticalGroundReactionForceN = staticWeight * (1.0 + 0.22 * dynamicHarmonic);

  // Kady's wide stance (48") and grounded stride:
  const zmpX = 0.042 * Math.sin(strideFraction * 2.0 * Math.PI);
  const zmpZ = 0.062 * Math.cos(strideFraction * 2.0 * Math.PI);

  const lateralMargin = constants.supportPolygonHalfWidthM - Math.abs(zmpX);
  const longitudinalMargin = constants.supportPolygonHalfLengthM - Math.abs(zmpZ);
  const dynamicStabilityMargin = Math.max(0.0, Math.min(lateralMargin, longitudinalMargin));

  return {
    timeSeconds,
    strideFraction,
    leftForeContact: lf,
    rightForeContact: rf,
    leftHindContact: lh,
    rightHindContact: rh,
    verticalGroundReactionForceN,
    zmpX,
    zmpZ,
    dynamicStabilityMargin
  };
}

// ============================================================================
// Section: Units/Unit_IV_Geometry.ts
// ============================================================================
/**
 * ============================================================================
 * KADY ROSE - UNIT IV: GEOMETRY & PARAMETRIC SPLINE MECHANICS
 * ============================================================================
 * Mathematical formulation of Bézier splines, bronze ear circle coordinates,
 * heart charm parametric equations, and jewelry coordinates for Kady Rose.
 *
 * Geometric Highlights:
 * - Scaled Body Width: 48 units (transverse cross-section)
 * - Winding Tail Spline: Cubic Bézier Curve (Red-Orange, line width 4.5)
 * - Outer Ear Conch: Light gray conch with concentric 1.5 cm bronze circular discs
 * - Neck Ornament: Red beaded cord with pink heart-shaped charm
 * - Ear Jewelry: Gold 3-inch circular hoop earrings
 */

export interface Point2D {
  x: number;
  y: number;
}

export interface CubicBezierControlPoints {
  p0: Point2D;
  p1: Point2D;
  p2: Point2D;
  p3: Point2D;
}

export function evaluateCubicBezier2D(
  cp: CubicBezierControlPoints,
  t: number
): Point2D {
  const u = 1.0 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  const x = uuu * cp.p0.x + 3.0 * uu * t * cp.p1.x + 3.0 * u * tt * cp.p2.x + ttt * cp.p3.x;
  const y = uuu * cp.p0.y + 3.0 * uu * t * cp.p1.y + 3.0 * u * tt * cp.p2.y + ttt * cp.p3.y;

  return { x, y };
}

export function evaluateCubicBezierDerivative(
  cp: CubicBezierControlPoints,
  t: number
): Point2D {
  const u = 1.0 - t;
  const dx = 3.0 * u * u * (cp.p1.x - cp.p0.x) + 6.0 * u * t * (cp.p2.x - cp.p1.x) + 3.0 * t * t * (cp.p3.x - cp.p2.x);
  const dy = 3.0 * u * u * (cp.p1.y - cp.p0.y) + 6.0 * u * t * (cp.p2.y - cp.p1.y) + 3.0 * t * t * (cp.p3.y - cp.p2.y);
  return { x: dx, y: dy };
}

export function calculateBezierCurvature(
  cp: CubicBezierControlPoints,
  t: number
): number {
  const d1 = evaluateCubicBezierDerivative(cp, t);
  const u = 1.0 - t;
  const d2x = 6.0 * u * (cp.p2.x - 2.0 * cp.p1.x + cp.p0.x) + 6.0 * t * (cp.p3.x - 2.0 * cp.p2.x + cp.p1.x);
  const d2y = 6.0 * u * (cp.p2.y - 2.0 * cp.p1.y + cp.p0.y) + 6.0 * t * (cp.p3.y - 2.0 * cp.p2.y + cp.p1.y);

  const numerator = Math.abs(d1.x * d2y - d1.y * d2x);
  const denominator = Math.pow(d1.x * d1.x + d1.y * d1.y, 1.5);
  return denominator > 1e-8 ? numerator / denominator : 0.0;
}

/**
 * Computes bronze circular disc positions on Kady's light gray outer ears.
 */
export function getKadyEarBronzeCircles(x: number, y: number): { leftCircle: Point2D; rightCircle: Point2D; radius: number } {
  return {
    leftCircle: { x: x - 18, y: y - 22 },
    rightCircle: { x: x + 18, y: y - 22 },
    radius: 2.5
  };
}

/**
 * Parametric heart curve formulation for Kady's pink heart charm:
 * x(theta) = 16 * sin^3(theta)
 * y(theta) = 13 * cos(theta) - 5 * cos(2*theta) - 2 * cos(3*theta) - cos(4*theta)
 */
export function evaluateHeartCharmCurve(center: Point2D, scale: number = 0.22, thetaSteps: number = 32): Point2D[] {
  const points: Point2D[] = [];
  const dTheta = (2.0 * Math.PI) / thetaSteps;

  for (let i = 0; i <= thetaSteps; i++) {
    const theta = i * dTheta;
    const sinT = Math.sin(theta);
    const x = center.x + scale * (16 * Math.pow(sinT, 3));
    const y = center.y - scale * (13 * Math.cos(theta) - 5 * Math.cos(2 * theta) - 2 * Math.cos(3 * theta) - Math.cos(4 * theta));
    points.push({ x, y });
  }

  return points;
}

/**
 * Kady Rose's canonical tail spline control points relative to (x, y).
 */
export function getKadyTailControlPoints(x: number, y: number): CubicBezierControlPoints {
  return {
    p0: { x: x, y: y + 12 },
    p1: { x: x - 24, y: y + 32 },
    p2: { x: x - 40, y: y + 12 },
    p3: { x: x - 52, y: y + 28 }
  };
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * KADY ROSE - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Kady Rose.
 *
 * Physical Dimensions:
 * - Shoulder Height: 5 feet 11 inches (71.0 inches / 180.34 cm)
 * - Body Width: 48.0 inches (121.92 cm)
 * - Body Length (excluding head/tail): 95.0 inches (241.30 cm)
 * - Full Body Length (with head & tail): 139.5 inches (354.33 cm)
 * - Tail Length: 28.5 inches (72.39 cm)
 * - Head Width: 47.5 inches (120.65 cm)
 * - Head Height: 46.0 inches (116.84 cm)
 */

export interface InertiaTensor3D {
  Ixx: number;
  Iyy: number;
  Izz: number;
  Ixy: number;
  Ixz: number;
  Iyz: number;
}

export interface MorphometricProfile {
  name: string;
  id: string;
  shoulderHeightInches: number;
  bodyWidthInches: number;
  bodyLengthInches: number;
  fullBodyLengthInches: number;
  headWidthInches: number;
  headHeightInches: number;
  tailLengthInches: number;
  semiMajorAxisMeters: number;
  semiMinorAxisMeters: number;
  semiVerticalAxisMeters: number;
  volumetricDisplacementCubicMeters: number;
  calculatedMassKg: number;
  centerOfMassOffsetMeters: { x: number; y: number; z: number };
  inertiaTensor: InertiaTensor3D;
  riderLoadCapacityRatio: number;
}

// 1. Semi-axes in metric units (meters)
const a = (95.0 * 0.0254) / 2;

// half-length ~ 1.2065 m
const b = (48.0 * 0.0254) / 2;

// half-width ~ 0.6096 m
const c = (71.0 * 0.0254) / 2;

// half-height ~ 0.9017 m

// 2. Tri-axial ellipsoid volumetric displacement integral: V = (4/3) * pi * a * b * c
const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 2.780 m^3

// 3. Opossum tissue density constant: rho ~ 1042 kg/m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// ~ 1970.0 kg

// 4. Moment of inertia tensor for tri-axial solid ellipsoid:
const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const KADY_ROSE_MORPHOMETRICS: MorphometricProfile = {
  name: "Kady Rose",
  id: "kady_rose",
  shoulderHeightInches: 71.0,
  bodyWidthInches: 48.0,
  bodyLengthInches: 95.0,
  fullBodyLengthInches: 139.5,
  headWidthInches: 47.5,
  headHeightInches: 46.0,
  tailLengthInches: 28.5,
  semiMajorAxisMeters: a,
  semiMinorAxisMeters: b,
  semiVerticalAxisMeters: c,
  volumetricDisplacementCubicMeters: volumeM3,
  calculatedMassKg: totalMassKg,
  centerOfMassOffsetMeters: {
    x: 0.0,
    y: c * 0.45,
    z: -a * 0.08
  },
  inertiaTensor: {
    Ixx,
    Iyy,
    Izz,
    Ixy: 0.0,
    Ixz: 0.0,
    Iyz: 0.0
  },
  riderLoadCapacityRatio: 0.28
};

// ============================================================================
// Section: Units/Unit_V_Lore_Ecosystem.ts
// ============================================================================
/**
 * ============================================================================
 * KADY ROSE - UNIT V: LORE, LINEAGE & ECOSYSTEM TAXONOMY
 * ============================================================================
 * Anthropological lore, sovereign Babylon-Free declarations, passel kinship
 * matrices, and industrial craftsmanship mentorship roles for Kady Rose.
 */

export interface RosePasselKinshipNode {
  name: string;
  relation: "Elder Sister" | "Sister" | "Brother";
  passelRole: string;
  shoulderHeightInches: number;
}

export interface LoreProfile {
  title: string;
  fullName: string;
  passelAffiliation: string;
  sovereigntyStatus: "Babylon-Free Sovereign Mount";
  kinshipNetwork: RosePasselKinshipNode[];
  vocation: string[];
  ecologicalSanctuaryBiome: string;
  ethicalPrinciples: string[];
  riderBondingProtocol: string;
  historicalRecord: string;
}

export const KADY_ROSE_LORE: LoreProfile = {
  title: "Master of Industrial Craft & Communal Solidarity",
  fullName: "Kady Rose",
  passelAffiliation: "Rose Passel",
  sovereigntyStatus: "Babylon-Free Sovereign Mount",
  kinshipNetwork: [
    {
      name: "Jahmella Rose",
      relation: "Elder Sister",
      passelRole: "Master Landscape Architect & Food Sovereignty Champion",
      shoulderHeightInches: 72.0
    },
    {
      name: "Saffron Rose",
      relation: "Sister",
      passelRole: "Guardian of the Botanical Groves & High-Traction Steed",
      shoulderHeightInches: 71.0
    },
    {
      name: "Agape Rose",
      relation: "Sister",
      passelRole: "Organic Farmer, Cultural Preservationist & Non-Violence Advocate",
      shoulderHeightInches: 65.0
    },
    {
      name: "Eugene Rose",
      relation: "Brother",
      passelRole: "Trailblazer, Compact Scout & Forest Survey Specialist",
      shoulderHeightInches: 46.00932
    }
  ],
  vocation: [
    "Master Industrial Craftsman & Tool Forger",
    "Youth Technical Mentor & Guild Builder",
    "Mutual Aid Logistics Coordinator",
    "Heavy-Duty Heavy-Timber Transport Steed"
  ],
  ecologicalSanctuaryBiome: "Hydraulic Timber Forges & Valley Masonry Workyards",
  ethicalPrinciples: [
    "Uncompromising Devotion to Honest Labor: True dignity is forged through skilled hands and transparent, uncorrupted materials.",
    "Mutual Aid over Babylonian Commercialism: Rejecting competitive profiteering in favor of collective resilience and mutual protection.",
    "Youth Upliftment: Passing down the exact mathematics of craft, carpentry, and metallurgy to ensure generational independence.",
    "Unshakable Traction: A wide 48-inch stance providing grounded stability across heavy mud, ice, and loose gravel."
  ],
  riderBondingProtocol:
    "Mounting Kady Rose begins with a respectful approach to her broad shoulders. Standing 5 feet 11 inches at the withers with a 48-inch breadth, she projects an air of indestructible strength and deep warmth. Riders quickly find reassurance in her steady, vibration-absorbing trot (1.45 Hz) and her protective posture over challenging trails.",
  historicalRecord:
    "Kady Rose has dedicated her life to the craft guilds of the sanctuary valley. When early settlers faced collapsing supply chains and predatory external merchants, Kady mobilized timber teams and forged high-tensile bronze fittings to restore community mills and granaries. Her red necklace and pink heart charm were hand-beaded by apprentice craftswomen as an enduring emblem of mutual solidarity and communal gratitude."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface KadyRoseUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof KADY_ROSE_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateKadyGaitState;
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
    earBronzeCircles: typeof getKadyEarBronzeCircles;
    heartCharmCurve: typeof evaluateHeartCharmCurve;
    tailControlPoints: typeof getKadyTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const KADY_ROSE_UNITS: KadyRoseUnitsPackage = {
  UnitI_Morphometrics: KADY_ROSE_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: KADY_ROSE_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateKadyGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: KADY_ROSE_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    earBronzeCircles: getKadyEarBronzeCircles,
    heartCharmCurve: evaluateHeartCharmCurve,
    tailControlPoints: getKadyTailControlPoints
  },
  UnitV_Lore: KADY_ROSE_LORE
};

// ============================================================================
// Section: index.tsx
// ============================================================================
export const KadyRose = {
  id: "kady_rose",
  name: "Kady Rose",
  General: KadyRoseGeneralEngine,
  Animations: KadyAnimations,
  Description: KADY_ROSE_DESCRIPTION,
  Dimensions: KADY_ROSE_DIMENSIONS,
  draw2D: KadyAnimations.draw2D,
  draw3D: KadyAnimations.draw3D,
  drawPolygons: KadyAnimations.drawPolygons,
  getPixelationSettings: KadyAnimations.getPixelationSettings,
  playChatter: playKadyChatter,
  Units: KADY_ROSE_UNITS,
  metadata: {
    themeColor: "#d1d5db",
    textColor: "text-gray-200",
    particleColor: "rgba(209, 213, 219, 0.4)"
  }
};

export default KadyRose;
