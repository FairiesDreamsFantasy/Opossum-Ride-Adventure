/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Sandra_Opossum — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 23 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const SANDRA_COLOR_PALETTE = {
  furColor: "#c084fc", // Lavender
  furAccent: "#d8b4fe",
  skinColor: "#8d5524", // Light Brown
  faceColor: "#8d5524",
  eyeColor: "#1e3a8a", // Dark-Blue
  noseColor: "#f472b6", // Pink (no nostrils)
  tailColor: "#f472b6", // Pink
  outerEarColor: "#c084fc", // Lavender
  innerEarColor: "#f472b6", // Pink
  pawColor: "#fbcfe8" // Light-Pink
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
export function drawSandra2D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.fillStyle = SANDRA_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 18, 28, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
export function drawSandra3D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  // Pink winding tail (8% longer)
  ctx.strokeStyle = SANDRA_COLOR_PALETTE.tailColor;
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y + 12);
  ctx.bezierCurveTo(x - 26, y + 34, x - 44, y + 14, x - 58, y + 30);
  ctx.stroke();

  // Lavender Body (38 in width)
  ctx.fillStyle = SANDRA_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 38 * 0.62, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer Ears (Lavender)
  ctx.fillStyle = SANDRA_COLOR_PALETTE.outerEarColor;
  ctx.beginPath();
  ctx.arc(x - 14, y - 20, 9.5, 0, Math.PI * 2);
  ctx.arc(x + 14, y - 20, 9.5, 0, Math.PI * 2);
  ctx.fill();

  // Inner Ears (Pink)
  ctx.fillStyle = SANDRA_COLOR_PALETTE.innerEarColor;
  ctx.beginPath();
  ctx.arc(x - 14, y - 20, 6.0, 0, Math.PI * 2);
  ctx.arc(x + 14, y - 20, 6.0, 0, Math.PI * 2);
  ctx.fill();

  // Head (36 in width, 36 in height) - Light Brown face skin
  ctx.fillStyle = SANDRA_COLOR_PALETTE.faceColor;
  ctx.beginPath();
  ctx.ellipse(x, y - 16, 36 * 0.44, 16.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark-Blue Eyes
  ctx.fillStyle = SANDRA_COLOR_PALETTE.eyeColor;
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

  // Pink Nose (no nostrils, 3% longer snout factor)
  ctx.fillStyle = SANDRA_COLOR_PALETTE.noseColor;
  ctx.beginPath();
  ctx.arc(x, y - 21.5, 5, 0, Math.PI * 2);
  ctx.fill();

  // Light-Pink Paws
  ctx.fillStyle = SANDRA_COLOR_PALETTE.pawColor;
  ctx.beginPath();
  ctx.ellipse(x - 13, y + 22, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 13, y + 22, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Accessories/index.tsx
// ============================================================================
export const SANDRA_ACCESSORIES = {
  hasAccessories: false,
  items: []
};

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export const SANDRA_PATTERN_PALETTE = {
  patternType: "Solid_Lavender",
  hasGeometricDiamonds: false
};

// ============================================================================
// Section: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================
export const SANDRA_TEXTURE_PALETTE = {
  pelageDensity: 0.95,
  roughness: 0.29,
  shadingProfile: "Lavender_Silk"
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const SANDRA_GEOMETRY = {
  aspectRatio: 88.0 / 38.0,
  headBodyRatio: 36.0 / 88.0,
  torsoHeightScale: 0.62,
  snoutLengthScale: 1.03,
  tailLengthScale: 1.08
};

// ============================================================================
// Section: Animations/Movements/index.tsx
// ============================================================================
export const SANDRA_MOVEMENTS = {
  gait: "elegant_trot",
  strideFrequency: 3.4,
  jumpCurve: "parabolic_sine"
};

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getSandraPixelationSettings(blockSize: number) {
  return {
    characterId: "sandra",
    retroScaleMultiplier: blockSize > 4 ? 0.94 : 1.0,
    ditherIntensity: blockSize > 1 ? 0.20 : 0
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
export function drawSandraPolygons(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.strokeStyle = SANDRA_COLOR_PALETTE.furColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(x, y, 38 * 0.62, 24, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y - 16, 36 * 0.44, 16.5, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const SANDRA_PARTS = {
    head: "perched_upright (36in width, 36in height)",
    snout: "extended_ashley_plus_3_percent",
    ears: "solid_lavender_pink_inner",
    eyes: "dark-blue",
    nose: "pink",
    neck: "perched_upright",
    body: "lavender (38in width, 88in length, 63in shoulder height)",
    fur: "Lavender coat (0.0000000001% facial fur layer)",
    skin: "Light Brown Face Skin (100% furry face coverage with Light Brown face fur tone)",
    tail: "flexible_winding_pink_extended (32.4% scale ratio)",
    legs: "four_legged_standard",
    paws: "light_pink_padded",
    accessories: []
  };

export const SandraAnimations = {
  draw2D: drawSandra2D,
  draw3D: drawSandra3D,
  drawPolygons: drawSandraPolygons,
  getPixelationSettings: getSandraPixelationSettings,
  ColorPalette: SANDRA_COLOR_PALETTE,
  Geometry: SANDRA_GEOMETRY,
  Parts: SANDRA_PARTS,
  Movements: SANDRA_MOVEMENTS,
  Accessories: SANDRA_ACCESSORIES
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const SANDRA_OPOSSUM_DIMENSIONS = {
  shoulderHeightInches: 63.0,
  shoulderHeightText: "5 feet and 3 inches",
  bodyLengthInches: 88.0, // 7 ft 4 in
  bodyWidthInches: 38.0,
  headWidthInches: 36.0,
  headHeightInches: 36.0,
  furryFacePercentage: 0.0000000001,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.03, // 3% longer
  tailLengthScaleRatio: 0.324 // 8% longer to scale (0.30 * 1.08)
};

export const dimensions = {
  width: 38.0,
  length: 88.0, // 7 ft 4 in
  headWidth: 36.0,
  headHeight: 36.0,
  shoulderHeight: "5 feet and 3 inches"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const SANDRA_OPOSSUM_PARTS = {
    head: "perched_upright (36in width, 36in height)",
    snout: "extended_ashley_plus_3_percent",
    ears: "solid_lavender_pink_inner",
    eyes: "dark-blue",
    nose: "pink",
    neck: "perched_upright",
    body: "lavender (38in width, 88in length, 63in shoulder height)",
    fur: "Lavender coat (0.0000000001% facial fur layer)",
    skin: "Light Brown Face Skin (100% furry face coverage with Light Brown face fur tone)",
    tail: "flexible_winding_pink_extended (32.4% scale ratio)",
    legs: "four_legged_standard",
    paws: "light_pink_padded",
    accessories: []
  };

export const SANDRA_OPOSSUM_DESCRIPTION = `Sandra Opossum is a conscientious female opossum. Sister to Melissa, Ashley, and Wanda in the Opossum passel, Sandra is a skilled craftsman and industrial technician living with her partner Bruce, a professional security officer. Unshakably loyal to her family's Babylon-Free principles, Sandra consistently navigated and rejected destructive social dynamics, focusing her energy on honest labor, mutual support, safety, and sustainable living.`;

export const description = SANDRA_OPOSSUM_DESCRIPTION;

export const parts = SANDRA_OPOSSUM_PARTS;

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
export function playSandraChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
): void {
  const config = OpossumChatterConfigs[OpossumId.SANDRA];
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
export class SandraOpossumGeneralEngine {
  public static readonly characterId = "sandra";
  public static readonly characterName = "Sandra Opossum";

  public static getProfile() {
    return {
      id: "sandra",
      name: "Sandra Opossum",
      gender: "Female",
      sex: "Female",
      shoulderHeight: SANDRA_OPOSSUM_DIMENSIONS.shoulderHeightText,
      width: SANDRA_OPOSSUM_DIMENSIONS.bodyWidthInches,
      length: SANDRA_OPOSSUM_DIMENSIONS.bodyLengthInches,
      headWidth: SANDRA_OPOSSUM_DIMENSIONS.headWidthInches,
      headHeight: SANDRA_OPOSSUM_DIMENSIONS.headHeightInches,
      color: "Lavender",
      eyeColor: "Dark-Blue",
      noseColor: "Pink",
      tailColor: "Pink",
      innerEarColor: "Pink",
      outerEarColor: "Lavender",
      pawColor: "Light-Pink",
      skinColor: "Light Brown",
      headOrientation: "perched on top of her neck",
      description: SANDRA_OPOSSUM_DESCRIPTION,
      strideFrequency: 3.4,
      chatterStartFreq: 1150,
      chatterEndFreq: 380,
      chatterVolume: 0.198,
      isBabylonFree: true,
      isFancyOpossum: true,
      furryFacePercentage: SANDRA_OPOSSUM_DIMENSIONS.furryFacePercentage
    };
  }

  public static render(ctx: CanvasRenderingContext2D, x: number, y: number, is3D: boolean = true): void {
    if (is3D) {
      SandraAnimations.draw3D(ctx, x, y);
    } else {
      SandraAnimations.draw2D(ctx, x, y);
    }
  }

  public static vocalize(ctx: AudioContext, destination?: AudioNode): void {
    playSandraChatter(ctx, false, destination);
  }
}

// ============================================================================
// Section: Sounds/Synthesizer/index.ts
// ============================================================================
export const SandraSynthesizer = {
  playChatter: playSandraChatter,
  baseFrequency: 1150,
  endFrequency: 380,
  strideFrequency: 3.4
};

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
/**
 * ============================================================================
 * SANDRA OPOSSUM - UNIT III: ACOUSTICS & PROCEDURAL VOCAL SYNTHESIS
 * ============================================================================
 * Acoustic frequency profile, biquad filter filter-coefficient generator,
 * and harmonic resonance equations for Sandra Opossum's technical chatter and SFX.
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

export const SANDRA_OPOSSUM_ACOUSTICS: AcousticVocalProfile = {
  characterName: "Sandra Opossum",
  fundamentalFrequencyHz: 318.0,
  harmonicFormantsHz: [636.0, 954.0, 1590.0, 2544.0],
  resonanceQ: 5.6,
  maxAmplitudeDb: -3.1,
  vocalPasselSignature: "Offline Procedural Natural SFX & Soft Technical Chatter"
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

export function evaluateChirpFrequency(timeSeconds: number, sweepRateHzSec: number = 26.0): number {
  const base = SANDRA_OPOSSUM_ACOUSTICS.fundamentalFrequencyHz;
  return base + Math.sin(timeSeconds * sweepRateHzSec * 2.0 * Math.PI) * 76.0;
}

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * SANDRA OPOSSUM - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Rigorous computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Sandra Opossum.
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

export const SANDRA_OPOSSUM_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1282.0,
  legLengthMeters: 0.8001,
  nominalStrideFrequencyHz: 1.50,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 36000.0,
  suspensionDampingConstantC: 4020.0,
  supportPolygonHalfWidthM: 0.4826,
  supportPolygonHalfLengthM: 1.1176
};

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.8001): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = SANDRA_OPOSSUM_KINEMATIC_CONSTANTS.massKg,
  k: number = SANDRA_OPOSSUM_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = SANDRA_OPOSSUM_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function evaluateSandraOpossumGaitState(timeSeconds: number, velocityMs: number): GaitPhaseState {
  const freq = SANDRA_OPOSSUM_KINEMATIC_CONSTANTS.nominalStrideFrequencyHz;
  const strideFraction = (timeSeconds * freq) % 1.0;
  const beta = SANDRA_OPOSSUM_KINEMATIC_CONSTANTS.dutyFactor;

  const leftForeContact = strideFraction < beta;
  const rightForeContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const leftHindContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const rightHindContact = strideFraction < beta;

  const g = 9.80665;
  const baseForce = SANDRA_OPOSSUM_KINEMATIC_CONSTANTS.massKg * g;
  const oscillation = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 180.0 * (velocityMs + 0.5);
  const verticalGroundReactionForceN = Math.max(0.0, baseForce + oscillation);

  const zmpX = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 0.04;
  const zmpZ = Math.cos(timeSeconds * freq * 2.0 * Math.PI) * 0.08;

  const dynamicStabilityMargin = SANDRA_OPOSSUM_KINEMATIC_CONSTANTS.supportPolygonHalfWidthM - Math.abs(zmpX);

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
 * SANDRA OPOSSUM - UNIT IV: GEOMETRY & PARAMETRIC MESH CURVATURE
 * ============================================================================
 * Cubic Bézier spine curves, Frenet-Serret frame calculations, surface curvature
 * equations, and toroidal lattice generators for Sandra Opossum.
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

export function getSandraOpossumTailControlPoints(): Vector2D[] {
  return [
    { x: 0.0, y: 0.0 },
    { x: 11.2, y: 15.2 },
    { x: 23.2, y: -5.2 },
    { x: 31.2, y: 13.2 }
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * SANDRA OPOSSUM - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Sandra Opossum.
 *
 * Physical Dimensions:
 * - Shoulder Height: 5 feet 3 inches (63.0 inches / 160.02 cm)
 * - Body Width: 38.0 inches (96.52 cm)
 * - Body Length (excluding head/tail): 88.0 inches (223.52 cm)
 * - Full Body Length (with head & tail): 130.9 inches (332.49 cm)
 * - Tail Length: 28.512 inches (72.42 cm)
 * - Head Width: 36.0 inches (91.44 cm)
 * - Head Height: 36.0 inches (91.44 cm)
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

const a = (88.0 * 0.0254) / 2;

// half-length ~ 1.1176 m
const b = (38.0 * 0.0254) / 2;

// half-width ~ 0.4826 m
const c = (63.0 * 0.0254) / 2;

// half-height ~ 0.8001 m

const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 1.810 m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// ~ 1282 kg

const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const SANDRA_OPOSSUM_MORPHOMETRICS: MorphometricProfile = {
  name: "Sandra Opossum",
  id: "sandra_opossum",
  shoulderHeightInches: 63.0,
  bodyWidthInches: 38.0,
  bodyLengthInches: 88.0,
  fullBodyLengthInches: 130.9,
  headWidthInches: 36.0,
  headHeightInches: 36.0,
  tailLengthInches: 28.512,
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
 * SANDRA OPOSSUM - UNIT V: LORE, ETHOS & ECOSYSTEM HARMONY
 * ============================================================================
 * Cultural background, Rastafari livity, ecological principles, and sanctuary
 * navigation guidelines for Sandra Opossum.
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

export const SANDRA_OPOSSUM_LORE: LoreProfile = {
  characterName: "Sandra Opossum",
  passel: "Opossum Family Passel",
  vocation: "Skilled Craftsman, Industrial Technician, Community Security Partner",
  philosophy: "Honest labor, mutual support, industrial safety, sustainable living, and loyalty to family Babylon-Free principles.",
  habitat: {
    biome: "Highland Workshops and Sanctuary Grounds",
    altitudeRangeMeters: "200m - 1300m",
    temperatureCelsius: { min: 10, max: 28 },
    foragingPreferences: ["Nutritional Root Nodes", "Wild Berries", "Organic Grains", "Spring Water"]
  },
  sanctuaryGuidingRules: [
    "Dedicate craft and technical skill to honest labor and community security.",
    "Reject destructive social dynamics and Babylonian exploitation.",
    "Navigate sanctuary terrain with precision and stable cornering.",
    "Protect family and community through mutual support and sustainable living."
  ]
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface SandraOpossumUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof SANDRA_OPOSSUM_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateSandraOpossumGaitState;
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
    tailControlPoints: typeof getSandraOpossumTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const SANDRA_OPOSSUM_UNITS: SandraOpossumUnitsPackage = {
  UnitI_Morphometrics: SANDRA_OPOSSUM_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: SANDRA_OPOSSUM_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateSandraOpossumGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: SANDRA_OPOSSUM_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    torsoDiamondLattice: generateTorsoDiamondLattice,
    tailControlPoints: getSandraOpossumTailControlPoints
  },
  UnitV_Lore: SANDRA_OPOSSUM_LORE
};

// ============================================================================
// Section: index.tsx
// ============================================================================
export const SandraOpossum = {
  id: "sandra",
  name: "Sandra Opossum",
  General: SandraOpossumGeneralEngine,
  Animations: SandraAnimations,
  Description: SANDRA_OPOSSUM_DESCRIPTION,
  Dimensions: SANDRA_OPOSSUM_DIMENSIONS,
  draw2D: SandraAnimations.draw2D,
  draw3D: SandraAnimations.draw3D,
  drawPolygons: SandraAnimations.drawPolygons,
  getPixelationSettings: SandraAnimations.getPixelationSettings,
  playChatter: playSandraChatter,
  units: SANDRA_OPOSSUM_UNITS,
  metadata: {
    themeColor: "#c084fc",
    textColor: "text-purple-300",
    particleColor: "rgba(192, 132, 252, 0.4)"
  }
};

export default SandraOpossum;
