/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Wanda_Opossum — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 23 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const WANDA_COLOR_PALETTE = {
  furColor: "#f59e0b", // Light Amber
  furAccent: "#fbbf24",
  skinColor: "#3d2712", // Dark-Brown
  faceColor: "#3d2712",
  eyeColor: "#4338ca", // Indigo
  noseColor: "#ef4444", // Red
  tailColor: "#ef4444", // Red
  outerEarColor: "#f59e0b", // Light Amber
  innerEarColor: "#854d0e", // Reddish-Brown
  pawColor: "#ea580c" // Saffron
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
export function drawWanda2D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.fillStyle = WANDA_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 15, 25, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
export function drawWanda3D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  // Red flexible winding tail
  ctx.strokeStyle = WANDA_COLOR_PALETTE.tailColor;
  ctx.lineWidth = 4.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y + 12);
  ctx.bezierCurveTo(x - 20, y + 30, x - 35, y + 10, x - 45, y + 25);
  ctx.stroke();

  // Light Amber Fur Body
  ctx.fillStyle = WANDA_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 36 * 0.62, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = WANDA_COLOR_PALETTE.furAccent;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Light-Amber Outer Ears, Reddish-brown Inner Ears (3.5% larger for scale)
  const earOuterR = 9 * 1.035;
  ctx.fillStyle = WANDA_COLOR_PALETTE.outerEarColor;
  ctx.beginPath();
  ctx.arc(x - 14, y - 18, earOuterR, 0, Math.PI * 2);
  ctx.arc(x + 14, y - 18, earOuterR, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = WANDA_COLOR_PALETTE.innerEarColor;
  ctx.beginPath();
  ctx.arc(x - 14, y - 18, earOuterR * 0.65, 0, Math.PI * 2);
  ctx.arc(x + 14, y - 18, earOuterR * 0.65, 0, Math.PI * 2);
  ctx.fill();

  // Head - perched on top of her neck, Dark-brown face skin
  ctx.fillStyle = WANDA_COLOR_PALETTE.faceColor;
  ctx.beginPath();
  ctx.ellipse(x, y - 15, 35.9999 * 0.44, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Indigo Eyes
  ctx.fillStyle = WANDA_COLOR_PALETTE.eyeColor;
  ctx.beginPath();
  ctx.arc(x - 8, y - 17, 3.2, 0, Math.PI * 2);
  ctx.arc(x + 8, y - 17, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Eye highlights
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x - 9, y - 18, 1, 0, Math.PI * 2);
  ctx.arc(x + 7, y - 18, 1, 0, Math.PI * 2);
  ctx.fill();

  // Red Nose (5% shorter snout)
  ctx.fillStyle = WANDA_COLOR_PALETTE.noseColor;
  ctx.beginPath();
  ctx.arc(x, y - 20, 5, 0, Math.PI * 2);
  ctx.fill();

  // Saffron Paws
  ctx.fillStyle = WANDA_COLOR_PALETTE.pawColor;
  ctx.beginPath();
  ctx.ellipse(x - 12, y + 20, 4.5, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 12, y + 20, 4.5, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Accessories/index.tsx
// ============================================================================
export const WANDA_ACCESSORIES = {
  hasAccessories: false,
  items: []
};

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export const WANDA_PATTERN_PALETTE = {
  patternType: "Smooth_Amber_Transition",
  hasGeometricDiamonds: false,
  hasCircles: false
};

// ============================================================================
// Section: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================
export const WANDA_TEXTURE_PALETTE = {
  pelageDensity: 0.95,
  roughness: 0.35,
  shadingProfile: "Light_Amber_Velvet"
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const WANDA_GEOMETRY = {
  aspectRatio: 84.0 / 36.0,
  headBodyRatio: 35.9999 / 84.0,
  torsoHeightScale: 0.62,
  snoutLengthScale: 0.95
};

// ============================================================================
// Section: Animations/Movements/index.tsx
// ============================================================================
export const WANDA_MOVEMENTS = {
  gait: "elegant_trot",
  strideFrequency: 3.4,
  jumpCurve: "parabolic_sine"
};

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getWandaPixelationSettings(blockSize: number) {
  return {
    characterId: "wanda",
    retroScaleMultiplier: blockSize > 4 ? 0.94 : 1.0,
    ditherIntensity: blockSize > 1 ? 0.20 : 0
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
export function drawWandaPolygons(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.strokeStyle = WANDA_COLOR_PALETTE.furColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(x, y, 36 * 0.62, 22, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y - 15, 35.9999 * 0.44, 15, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const WANDA_PARTS = {
    head: "perched_upright (35.9999in width, 44.9999in height)",
    snout: "compact_5pct_shorter",
    ears: "scaled_up_3.5pct_light_amber_outer_reddish_brown_inner",
    eyes: "indigo",
    nose: "red",
    neck: "perched_upright",
    body: "light_amber (36in width, 84in length, 62.9999in shoulder height)",
    fur: "Light Amber coat",
    skin: "Dark-Brown (0.0001% furry face coverage, highly sensitive hairless face skin)",
    tail: "flexible_winding_red",
    legs: "four_legged_standard",
    paws: "saffron_padded",
    accessories: []
  };

export const WandaAnimations = {
  draw2D: drawWanda2D,
  draw3D: drawWanda3D,
  drawPolygons: drawWandaPolygons,
  getPixelationSettings: getWandaPixelationSettings,
  ColorPalette: WANDA_COLOR_PALETTE,
  Geometry: WANDA_GEOMETRY,
  Parts: WANDA_PARTS,
  Movements: WANDA_MOVEMENTS,
  Accessories: WANDA_ACCESSORIES
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const WANDA_OPOSSUM_DIMENSIONS = {
  shoulderHeightInches: 62.9999,
  shoulderHeightText: "5 feet and 2.9999 inches",
  bodyLengthInches: 84.0, // 7 ft
  bodyWidthInches: 36.0,
  headWidthInches: 35.9999,
  headHeightInches: 44.9999,
  furryFacePercentage: 0.0001,
  earScaleFactor: 1.035,
  snoutLengthFactor: 0.95,
  tailLengthScaleRatio: 0.30
};

export const dimensions = {
  width: 36.0,
  length: 84.0, // 7 ft
  headWidth: 35.9999,
  headHeight: 44.9999,
  shoulderHeight: "5 feet and 2.9999 inches"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const WANDA_OPOSSUM_PARTS = {
    head: "perched_upright (35.9999in width, 44.9999in height)",
    snout: "compact_5pct_shorter",
    ears: "scaled_up_3.5pct_light_amber_outer_reddish_brown_inner",
    eyes: "indigo",
    nose: "red",
    neck: "perched_upright",
    body: "light_amber (36in width, 84in length, 62.9999in shoulder height)",
    fur: "Light Amber coat",
    skin: "Dark-Brown (0.0001% furry face coverage, highly sensitive hairless face skin)",
    tail: "flexible_winding_red",
    legs: "four_legged_standard",
    paws: "saffron_padded",
    accessories: []
  };

export const WANDA_OPOSSUM_DESCRIPTION = `Wanda Opossum is the esteemed sister of Melissa, Ashley, and Sandra in the Opossum passel. Devoted to the Rastafari livity and completely Babylon-free (rejecting any institutional dogmas), Wanda embodies peace, natural grace, and mindful wandering across sanctuary landscapes.`;

export const description = WANDA_OPOSSUM_DESCRIPTION;

export const parts = WANDA_OPOSSUM_PARTS;

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
export function playWandaChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
): void {
  const config = OpossumChatterConfigs[OpossumId.WANDA];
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
export class WandaOpossumGeneralEngine {
  public static readonly characterId = "wanda";
  public static readonly characterName = "Wanda Opossum";

  public static getProfile() {
    return {
      id: "wanda",
      name: "Wanda Opossum",
      gender: "Female",
      sex: "Female",
      shoulderHeight: WANDA_OPOSSUM_DIMENSIONS.shoulderHeightText,
      width: WANDA_OPOSSUM_DIMENSIONS.bodyWidthInches,
      length: WANDA_OPOSSUM_DIMENSIONS.bodyLengthInches,
      headWidth: WANDA_OPOSSUM_DIMENSIONS.headWidthInches,
      headHeight: WANDA_OPOSSUM_DIMENSIONS.headHeightInches,
      color: "Light Amber",
      eyeColor: "Indigo",
      noseColor: "Red",
      tailColor: "Red",
      innerEarColor: "Reddish-brown",
      outerEarColor: "Light-Amber",
      pawColor: "Saffron",
      headOrientation: "perched on top of her neck",
      description: WANDA_OPOSSUM_DESCRIPTION,
      strideFrequency: 3.4,
      chatterStartFreq: 1109.75,
      chatterEndFreq: 366.70,
      chatterVolume: 0.194225,
      isBabylonFree: true,
      furryFacePercentage: WANDA_OPOSSUM_DIMENSIONS.furryFacePercentage
    };
  }

  public static render(ctx: CanvasRenderingContext2D, x: number, y: number, is3D: boolean = true): void {
    if (is3D) {
      WandaAnimations.draw3D(ctx, x, y);
    } else {
      WandaAnimations.draw2D(ctx, x, y);
    }
  }

  public static vocalize(ctx: AudioContext, destination?: AudioNode): void {
    playWandaChatter(ctx, false, destination);
  }
}

// ============================================================================
// Section: Sounds/Synthesizer/index.ts
// ============================================================================
export const WandaSynthesizer = {
  playChatter: playWandaChatter,
  baseFrequency: 1109.75,
  endFrequency: 366.70,
  strideFrequency: 3.4
};

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
/**
 * ============================================================================
 * WANDA OPOSSUM - UNIT III: ACOUSTICS & PROCEDURAL VOCAL SYNTHESIS
 * ============================================================================
 * Acoustic frequency profile, biquad filter filter-coefficient generator,
 * and harmonic resonance equations for Wanda Opossum's whispering chatter and SFX.
 */

export interface AcousticVocalProfile {
  characterName: string;
  fundamentalFrequencyHz: number;
  harmonicFormantsHz: number[];
  resonanceQ: number;
  maxAmplitudeDb: number;
  vocalPasselSignature: string;
}

export interface BiquadCoefficients {
  b0: number;
  b1: number;
  b2: number;
  a0: number;
  a1: number;
  a2: number;
}

export const WANDA_OPOSSUM_ACOUSTICS: AcousticVocalProfile = {
  characterName: "Wanda Opossum",
  fundamentalFrequencyHz: 305.0,
  harmonicFormantsHz: [610.0, 915.0, 1525.0, 2440.0],
  resonanceQ: 5.4,
  maxAmplitudeDb: -3.3,
  vocalPasselSignature: "Procedural SFX & Gentle Whispering Chatter"
};

export function calculateBiquadBandpassCoefficients(
  centerFrequencyHz: number,
  sampleRateHz: number,
  Q: number
): BiquadCoefficients {
  const w0 = (2.0 * Math.PI * centerFrequencyHz) / sampleRateHz;
  const alpha = Math.sin(w0) / (2.0 * Q);
  const cosW0 = Math.cos(w0);

  const b0 = alpha;
  const b1 = 0.0;
  const b2 = -alpha;
  const a0 = 1.0 + alpha;
  const a1 = -2.0 * cosW0;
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

export function evaluateChirpFrequency(timeSeconds: number, sweepRateHzSec: number = 24.0): number {
  const base = WANDA_OPOSSUM_ACOUSTICS.fundamentalFrequencyHz;
  return base + Math.sin(timeSeconds * sweepRateHzSec * 2.0 * Math.PI) * 72.0;
}

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * WANDA OPOSSUM - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Rigorous computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Wanda Opossum.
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

export const WANDA_OPOSSUM_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1186.0,
  legLengthMeters: 0.8001,
  nominalStrideFrequencyHz: 1.45,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 35700.0,
  suspensionDampingConstantC: 3950.0,
  supportPolygonHalfWidthM: 0.4572,
  supportPolygonHalfLengthM: 1.0668
};

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.8001): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = WANDA_OPOSSUM_KINEMATIC_CONSTANTS.massKg,
  k: number = WANDA_OPOSSUM_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = WANDA_OPOSSUM_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

  return { displacement: nextDisplacement, velocity: nextVelocity };
}

export function evaluateWandaOpossumGaitState(timeSeconds: number, velocityMs: number): GaitPhaseState {
  const freq = WANDA_OPOSSUM_KINEMATIC_CONSTANTS.nominalStrideFrequencyHz;
  const strideFraction = (timeSeconds * freq) % 1.0;
  const beta = WANDA_OPOSSUM_KINEMATIC_CONSTANTS.dutyFactor;

  const leftForeContact = strideFraction < beta;
  const rightForeContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const leftHindContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const rightHindContact = strideFraction < beta;

  const g = 9.80665;
  const baseForce = WANDA_OPOSSUM_KINEMATIC_CONSTANTS.massKg * g;
  const oscillation = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 175.0 * (velocityMs + 0.5);
  const verticalGroundReactionForceN = Math.max(0.0, baseForce + oscillation);

  const zmpX = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 0.04;
  const zmpZ = Math.cos(timeSeconds * freq * 2.0 * Math.PI) * 0.08;

  const dynamicStabilityMargin = WANDA_OPOSSUM_KINEMATIC_CONSTANTS.supportPolygonHalfWidthM - Math.abs(zmpX);

  return {
    timeSeconds,
    strideFraction,
    leftForeContact,
    rightForeContact,
    leftHindContact,
    rightHindContact,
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
 * WANDA OPOSSUM - UNIT IV: GEOMETRY & PARAMETRIC MESH CURVATURE
 * ============================================================================
 * Cubic Bézier spine curves, Frenet-Serret frame calculations, surface curvature
 * equations, and toroidal lattice generators for Wanda Opossum.
 */

export interface Vector2D {
  x: number;
  y: number;
}

export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export function evaluateCubicBezier2D(p0: Vector2D, p1: Vector2D, p2: Vector2D, p3: Vector2D, t: number): Vector2D {
  const u = 1.0 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  let x = uuu * p0.x;
  x += 3.0 * uu * t * p1.x;
  x += 3.0 * u * tt * p2.x;
  x += ttt * p3.x;

  let y = uuu * p0.y;
  y += 3.0 * uu * t * p1.y;
  y += 3.0 * u * tt * p2.y;
  y += ttt * p3.y;

  return { x, y };
}

export function evaluateCubicBezierDerivative(p0: Vector2D, p1: Vector2D, p2: Vector2D, p3: Vector2D, t: number): Vector2D {
  const u = 1.0 - t;
  const dx = 3.0 * u * u * (p1.x - p0.x) + 6.0 * u * t * (p2.x - p1.x) + 3.0 * t * t * (p3.x - p2.x);
  const dy = 3.0 * u * u * (p1.y - p0.y) + 6.0 * u * t * (p2.y - p1.y) + 3.0 * t * t * (p3.y - p2.y);
  return { x: dx, y: dy };
}

export function calculateBezierCurvature(p0: Vector2D, p1: Vector2D, p2: Vector2D, p3: Vector2D, t: number): number {
  const d = evaluateCubicBezierDerivative(p0, p1, p2, p3, t);
  const u = 1.0 - t;
  const ddx = 6.0 * u * (p2.x - 2.0 * p1.x + p0.x) + 6.0 * t * (p3.x - 2.0 * p2.x + p1.x);
  const ddy = 6.0 * u * (p2.y - 2.0 * p1.y + p0.y) + 6.0 * t * (p3.y - 2.0 * p2.y + p1.y);

  const numerator = Math.abs(d.x * ddy - d.y * ddx);
  const denominator = Math.pow(d.x * d.x + d.y * d.y, 1.5);
  if (denominator === 0) return 0.0;
  return numerator / denominator;
}

export function generateTorsoDiamondLattice(rows: number, cols: number, radius: number): Vector3D[][] {
  const lattice: Vector3D[][] = [];
  for (let r = 0; r < rows; r++) {
    const rowPoints: Vector3D[] = [];
    const phi = (r / (rows - 1)) * Math.PI;
    for (let c = 0; c < cols; c++) {
      const theta = (c / (cols - 1)) * 2.0 * Math.PI;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);
      rowPoints.push({ x, y, z });
    }
    lattice.push(rowPoints);
  }
  return lattice;
}

export function getWandaOpossumTailControlPoints(): Vector2D[] {
  return [
    { x: 0.0, y: 0.0 },
    { x: 10.0, y: 14.5 },
    { x: 22.0, y: -4.5 },
    { x: 30.0, y: 12.0 }
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * WANDA OPOSSUM - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Wanda Opossum.
 *
 * Physical Dimensions:
 * - Shoulder Height: 5 feet 3 inches (63.0 inches / 160.02 cm)
 * - Body Width: 36.0 inches (91.44 cm)
 * - Body Length (excluding head/tail): 84.0 inches (213.36 cm)
 * - Full Body Length (with head & tail): 122.7 inches (311.66 cm)
 * - Tail Length: 25.2 inches (64.01 cm)
 * - Head Width: 36.0 inches (91.44 cm)
 * - Head Height: 45.0 inches (114.30 cm)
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

const a = (84.0 * 0.0254) / 2;

// half-length ~ 1.0668 m
const b = (36.0 * 0.0254) / 2;

// half-width ~ 0.4572 m
const c = (63.0 * 0.0254) / 2;

// half-height ~ 0.8001 m

const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 1.675 m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// ~ 1186 kg

const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const WANDA_OPOSSUM_MORPHOMETRICS: MorphometricProfile = {
  name: "Wanda Opossum",
  id: "wanda_opossum",
  shoulderHeightInches: 63.0,
  bodyWidthInches: 36.0,
  bodyLengthInches: 84.0,
  fullBodyLengthInches: 122.7,
  headWidthInches: 36.0,
  headHeightInches: 45.0,
  tailLengthInches: 25.2,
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
 * WANDA OPOSSUM - UNIT V: LORE, ECOSYSTEM & RASTAFARI LIVITY
 * ============================================================================
 * Cultural background, Rastafari livity, ecological principles, and sanctuary
 * navigation guidelines for Wanda Opossum.
 */

export interface EcologicalHabitat {
  biome: string;
  altitudeRangeMeters: string;
  temperatureCelsius: { min: number; max: number };
  foragingPreferences: string[];
}

export interface LoreProfile {
  characterName: string;
  passel: string;
  vocation: string;
  philosophy: string;
  habitat: EcologicalHabitat;
  sanctuaryGuidingRules: string[];
}

export const WANDA_OPOSSUM_LORE: LoreProfile = {
  characterName: "Wanda Opossum",
  passel: "Opossum Family Passel",
  vocation: "Sanctuary Wanderer, Mindful Guardian, Naturalist",
  philosophy: "Embodying Rastafari livity, peaceful natural wandering, mindfulness, and absolute freedom from institutional dogmas.",
  habitat: {
    biome: "Serene Forest Canopies and Sanctuary Meadows",
    altitudeRangeMeters: "150m - 1100m",
    temperatureCelsius: { min: 11, max: 27 },
    foragingPreferences: ["Wild Berries", "Botanical Greens", "Spring Water", "Herbal Foliage"]
  },
  sanctuaryGuidingRules: [
    "Wander sanctuary landscapes with mindful grace and peaceful awareness.",
    "Reject institutional dogmas and artificial Babylonian constraints entirely.",
    "Provide riders with gentle, highly shock-absorbent walking gaits.",
    "Preserve natural meadows and forest trails in pristine harmony."
  ]
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface WandaOpossumUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof WANDA_OPOSSUM_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateWandaOpossumGaitState;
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
    torsoDiamondLattice: typeof generateTorsoDiamondLattice;
    tailControlPoints: typeof getWandaOpossumTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const WANDA_OPOSSUM_UNITS: WandaOpossumUnitsPackage = {
  UnitI_Morphometrics: WANDA_OPOSSUM_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: WANDA_OPOSSUM_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateWandaOpossumGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: WANDA_OPOSSUM_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    torsoDiamondLattice: generateTorsoDiamondLattice,
    tailControlPoints: getWandaOpossumTailControlPoints
  },
  UnitV_Lore: WANDA_OPOSSUM_LORE
};

// ============================================================================
// Section: index.tsx
// ============================================================================
export const WandaOpossum = {
  id: "wanda",
  name: "Wanda Opossum",
  General: WandaOpossumGeneralEngine,
  Animations: WandaAnimations,
  Description: WANDA_OPOSSUM_DESCRIPTION,
  Dimensions: WANDA_OPOSSUM_DIMENSIONS,
  draw2D: WandaAnimations.draw2D,
  draw3D: WandaAnimations.draw3D,
  drawPolygons: WandaAnimations.drawPolygons,
  getPixelationSettings: WandaAnimations.getPixelationSettings,
  playChatter: playWandaChatter,
  units: WANDA_OPOSSUM_UNITS,
  metadata: {
    themeColor: "#f59e0b",
    textColor: "text-amber-300",
    particleColor: "rgba(245, 158, 11, 0.4)"
  }
};

export default WandaOpossum;
