/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Olivia_Chin — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 23 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const OLIVIA_COLOR_PALETTE = {
  furColor: "#fde047", // Blond
  furAccent: "#facc15",
  skinColor: "#8d5524", // Light-Brown
  faceColor: "#8d5524",
  eyeColor: "#4338ca", // Indigo
  noseColor: "#78350f", // Reddish-Brown (no nostrils)
  tailColor: "#78350f", // Reddish-Brown
  outerEarColor: "#fde047", // Blond
  innerEarColor: "#78350f", // Reddish-Brown
  pawColor: "#ea580c" // Saffron
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
export function drawOlivia2D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.fillStyle = OLIVIA_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 15, 25, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
export function drawOlivia3D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  // Reddish-brown tail
  ctx.strokeStyle = OLIVIA_COLOR_PALETTE.tailColor;
  ctx.lineWidth = 4.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y + 12);
  ctx.bezierCurveTo(x - 20, y + 30, x - 35, y + 10, x - 45, y + 25);
  ctx.stroke();

  // Blond Fur Body (38 in width)
  ctx.fillStyle = OLIVIA_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 38 * 0.62, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = OLIVIA_COLOR_PALETTE.furAccent;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Blond Outer Ears, Reddish-brown Inner Ears
  ctx.fillStyle = OLIVIA_COLOR_PALETTE.outerEarColor;
  ctx.beginPath();
  ctx.arc(x - 14, y - 18, 9, 0, Math.PI * 2);
  ctx.arc(x + 14, y - 18, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = OLIVIA_COLOR_PALETTE.innerEarColor;
  ctx.beginPath();
  ctx.arc(x - 14, y - 18, 5.8, 0, Math.PI * 2);
  ctx.arc(x + 14, y - 18, 5.8, 0, Math.PI * 2);
  ctx.fill();

  // Head (37 in width, 42 in height) - Light-brown skin, 0.00001% furry
  ctx.fillStyle = OLIVIA_COLOR_PALETTE.faceColor;
  ctx.beginPath();
  ctx.ellipse(x, y - 15, 37 * 0.44, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Indigo Eyes
  ctx.fillStyle = OLIVIA_COLOR_PALETTE.eyeColor;
  ctx.beginPath();
  ctx.arc(x - 8, y - 16, 3.2, 0, Math.PI * 2);
  ctx.arc(x + 8, y - 16, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Eye highlights
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x - 9, y - 17, 1, 0, Math.PI * 2);
  ctx.arc(x + 7, y - 17, 1, 0, Math.PI * 2);
  ctx.fill();

  // Reddish-Brown Nose (no nostrils)
  ctx.fillStyle = OLIVIA_COLOR_PALETTE.noseColor;
  ctx.beginPath();
  ctx.arc(x, y - 19, 4.8, 0, Math.PI * 2);
  ctx.fill();

  // Saffron Paws
  ctx.fillStyle = OLIVIA_COLOR_PALETTE.pawColor;
  ctx.beginPath();
  ctx.ellipse(x - 12, y + 20, 4.5, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 12, y + 20, 4.5, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Accessories/index.tsx
// ============================================================================
export const OLIVIA_ACCESSORIES = {
  hasAccessories: false,
  jewellery: "None",
  items: []
};

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export const OLIVIA_PATTERN_PALETTE = {
  patternType: "Clean_Blond_Solid",
  hasGeometricDiamonds: false,
  hasCircles: false
};

// ============================================================================
// Section: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================
export const OLIVIA_TEXTURE_PALETTE = {
  pelageDensity: 0.96,
  roughness: 0.28,
  shadingProfile: "Blond_Silk"
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const OLIVIA_GEOMETRY = {
  aspectRatio: 84.0 / 38.0,
  headBodyRatio: 37.0 / 84.0,
  torsoHeightScale: 0.62,
  snoutLengthScale: 1.0
};

// ============================================================================
// Section: Animations/Movements/index.tsx
// ============================================================================
export const OLIVIA_MOVEMENTS = {
  gait: "elegant_trot",
  strideFrequency: 3.4,
  jumpCurve: "parabolic_sine"
};

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getOliviaPixelationSettings(blockSize: number) {
  return {
    characterId: "olivia_chin",
    retroScaleMultiplier: blockSize > 4 ? 0.94 : 1.0,
    ditherIntensity: blockSize > 1 ? 0.20 : 0
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
export function drawOliviaPolygons(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.strokeStyle = OLIVIA_COLOR_PALETTE.furColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(x, y, 38 * 0.62, 22, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y - 15, 37 * 0.44, 16, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const OLIVIA_PARTS = {
    head: "perched_upright (37in width, 35in height)",
    snout: "standard_chin_proportion",
    ears: "blond_outer_reddish_brown_inner",
    eyes: "deep_indigo",
    nose: "reddish-brown",
    neck: "perched_upright",
    body: "distinctive_blond (38in width, 84in length, 61in shoulder height)",
    fur: "Distinctive Blond coat",
    skin: "Light Brown Face Skin (100% furry face coverage with Light Brown face fur tone)",
    tail: "reddish_brown_30pct_scale",
    legs: "four_legged_compact",
    paws: "saffron_padded",
    accessories: []
  };

export const OliviaAnimations = {
  draw2D: drawOlivia2D,
  draw3D: drawOlivia3D,
  drawPolygons: drawOliviaPolygons,
  getPixelationSettings: getOliviaPixelationSettings,
  ColorPalette: OLIVIA_COLOR_PALETTE,
  Geometry: OLIVIA_GEOMETRY,
  Parts: OLIVIA_PARTS,
  Movements: OLIVIA_MOVEMENTS,
  Accessories: OLIVIA_ACCESSORIES
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const OLIVIA_CHIN_DIMENSIONS = {
  shoulderHeightInches: 61.0,
  shoulderHeightText: "5 feet and 1 inch",
  bodyLengthInches: 84.0, // 7 ft (Same as Jalissa Chin)
  bodyWidthInches: 38.0,
  headWidthInches: 37.0,
  headHeightInches: 42.0,
  furryFacePercentage: 0.00001,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30
};

export const dimensions = {
  width: 38.0,
  length: 84.0, // 7 ft
  headWidth: 37.0,
  headHeight: 42.0,
  shoulderHeight: "5 feet and 1 inch"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const OLIVIA_CHIN_PARTS = {
    head: "perched_upright (37in width, 35in height)",
    snout: "standard_chin_proportion",
    ears: "blond_outer_reddish_brown_inner",
    eyes: "deep_indigo",
    nose: "reddish-brown",
    neck: "perched_upright",
    body: "distinctive_blond (38in width, 84in length, 61in shoulder height)",
    fur: "Distinctive Blond coat",
    skin: "Light Brown Face Skin (100% furry face coverage with Light Brown face fur tone)",
    tail: "reddish_brown_30pct_scale",
    legs: "four_legged_compact",
    paws: "saffron_padded",
    accessories: []
  };

export const OLIVIA_CHIN_DESCRIPTION = `Olivia Chin is a dedicated female opossum of the Chin passel. Sister and sister-in-law to Jalissa Chin, Olivia is the only Black opossum in her immediate household. A former theatrical and circus performer who survived an extremist attack at a former fairground, she has become a passionate advocate for victims of violence and a vocal opponent of terrorism, exploitation, and Babylonian materialism. Living a clean, Babylon-Free Rastafari livity, Olivia brings courage, sharp observational instincts, and steadfast resilience to every journey.`;

export const description = OLIVIA_CHIN_DESCRIPTION;

export const parts = OLIVIA_CHIN_PARTS;

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
export function playOliviaChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
): void {
  const config = OpossumChatterConfigs[OpossumId.OLIVIA_CHIN];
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
export class OliviaChinGeneralEngine {
  public static readonly characterId = "olivia_chin";
  public static readonly characterName = "Olivia Chin";

  public static getProfile() {
    return {
      id: "olivia_chin",
      name: "Olivia Chin",
      gender: "Female",
      sex: "Female",
      shoulderHeight: OLIVIA_CHIN_DIMENSIONS.shoulderHeightText,
      width: OLIVIA_CHIN_DIMENSIONS.bodyWidthInches,
      length: OLIVIA_CHIN_DIMENSIONS.bodyLengthInches,
      headWidth: OLIVIA_CHIN_DIMENSIONS.headWidthInches,
      headHeight: OLIVIA_CHIN_DIMENSIONS.headHeightInches,
      color: "Blond",
      eyeColor: "Indigo",
      noseColor: "Reddish-brown",
      tailColor: "Reddish-brown",
      innerEarColor: "Reddish-brown",
      outerEarColor: "Blond",
      pawColor: "Saffron",
      headOrientation: "perched on top of her neck",
      description: OLIVIA_CHIN_DESCRIPTION,
      strideFrequency: 3.4,
      chatterStartFreq: 1312.74,
      chatterEndFreq: 454.41,
      chatterVolume: 0.19823,
      isBabylonFree: true,
      furryFacePercentage: OLIVIA_CHIN_DIMENSIONS.furryFacePercentage
    };
  }

  public static render(ctx: CanvasRenderingContext2D, x: number, y: number, is3D: boolean = true): void {
    if (is3D) {
      OliviaAnimations.draw3D(ctx, x, y);
    } else {
      OliviaAnimations.draw2D(ctx, x, y);
    }
  }

  public static vocalize(ctx: AudioContext, destination?: AudioNode): void {
    playOliviaChatter(ctx, false, destination);
  }
}

// ============================================================================
// Section: Sounds/Synthesizer/index.ts
// ============================================================================
export const OliviaSynthesizer = {
  playChatter: playOliviaChatter,
  baseFrequency: 1312.74,
  endFrequency: 454.41,
  strideFrequency: 3.4
};

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
/**
 * ============================================================================
 * OLIVIA CHIN - UNIT III: ACOUSTICS & PROCEDURAL VOCAL SYNTHESIS
 * ============================================================================
 * Acoustic frequency profile, biquad filter filter-coefficient generator,
 * and harmonic resonance equations for Olivia Chin's procedural SFX and resonant chatter.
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

export const OLIVIA_CHIN_ACOUSTICS: AcousticVocalProfile = {
  characterName: "Olivia Chin",
  fundamentalFrequencyHz: 325.0,
  harmonicFormantsHz: [650.0, 975.0, 1625.0, 2600.0],
  resonanceQ: 5.7,
  maxAmplitudeDb: -3.0,
  vocalPasselSignature: "Procedural SFX & Resonant Sharp Chatter"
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

export function evaluateChirpFrequency(timeSeconds: number, sweepRateHzSec: number = 27.0): number {
  const base = OLIVIA_CHIN_ACOUSTICS.fundamentalFrequencyHz;
  return base + Math.sin(timeSeconds * sweepRateHzSec * 2.0 * Math.PI) * 79.0;
}

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * OLIVIA CHIN - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Rigorous computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Olivia Chin.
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

export const OLIVIA_CHIN_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1174.0,
  legLengthMeters: 0.7747,
  nominalStrideFrequencyHz: 1.50,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 35800.0,
  suspensionDampingConstantC: 3980.0,
  supportPolygonHalfWidthM: 0.4826,
  supportPolygonHalfLengthM: 1.0668
};

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.7747): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = OLIVIA_CHIN_KINEMATIC_CONSTANTS.massKg,
  k: number = OLIVIA_CHIN_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = OLIVIA_CHIN_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function evaluateOliviaChinGaitState(timeSeconds: number, velocityMs: number): GaitPhaseState {
  const freq = OLIVIA_CHIN_KINEMATIC_CONSTANTS.nominalStrideFrequencyHz;
  const strideFraction = (timeSeconds * freq) % 1.0;
  const beta = OLIVIA_CHIN_KINEMATIC_CONSTANTS.dutyFactor;

  const leftForeContact = strideFraction < beta;
  const rightForeContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const leftHindContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const rightHindContact = strideFraction < beta;

  const g = 9.80665;
  const baseForce = OLIVIA_CHIN_KINEMATIC_CONSTANTS.massKg * g;
  const oscillation = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 180.0 * (velocityMs + 0.5);
  const verticalGroundReactionForceN = Math.max(0.0, baseForce + oscillation);

  const zmpX = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 0.04;
  const zmpZ = Math.cos(timeSeconds * freq * 2.0 * Math.PI) * 0.08;

  const dynamicStabilityMargin = OLIVIA_CHIN_KINEMATIC_CONSTANTS.supportPolygonHalfWidthM - Math.abs(zmpX);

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
 * OLIVIA CHIN - UNIT IV: GEOMETRY & PARAMETRIC MESH CURVATURE
 * ============================================================================
 * Cubic Bézier spine curves, Frenet-Serret frame calculations, surface curvature
 * equations, and toroidal lattice generators for Olivia Chin.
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

export function getOliviaChinTailControlPoints(): Vector2D[] {
  return [
    { x: 0.0, y: 0.0 },
    { x: 11.5, y: 15.5 },
    { x: 23.5, y: -5.5 },
    { x: 31.5, y: 13.5 }
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * OLIVIA CHIN - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Olivia Chin.
 *
 * Physical Dimensions:
 * - Shoulder Height: 5 feet 1 inch (61.0 inches / 154.94 cm)
 * - Body Width: 38.0 inches (96.52 cm)
 * - Body Length (excluding head/tail): 84.0 inches (213.36 cm)
 * - Full Body Length (with head & tail): 123.2 inches (312.93 cm)
 * - Tail Length: 25.2 inches (64.01 cm)
 * - Head Width: 37.0 inches (93.98 cm)
 * - Head Height: 42.0 inches (106.68 cm)
 */

export interface InertiaTensor3D {
  Ixx: number; // Rotational inertia around transverse pitch axis (kg * m^2)
  Iyy: number; // Rotational inertia around vertical yaw axis (kg * m^2)
  Izz: number; // Rotational inertia around longitudinal roll axis (kg * m^2)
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
const b = (38.0 * 0.0254) / 2;

// half-width ~ 0.4826 m
const c = (61.0 * 0.0254) / 2;

// half-height ~ 0.7747 m

const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 1.658 m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// ~ 1174 kg

const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const OLIVIA_CHIN_MORPHOMETRICS: MorphometricProfile = {
  name: "Olivia Chin",
  id: "olivia_chin",
  shoulderHeightInches: 61.0,
  bodyWidthInches: 38.0,
  bodyLengthInches: 84.0,
  fullBodyLengthInches: 123.2,
  headWidthInches: 37.0,
  headHeightInches: 42.0,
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
 * OLIVIA CHIN - UNIT V: LORE, ETHOS & ECOSYSTEM HARMONY
 * ============================================================================
 * Cultural background, Rastafari livity, ecological principles, and sanctuary
 * navigation guidelines for Olivia Chin.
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

export const OLIVIA_CHIN_LORE: LoreProfile = {
  characterName: "Olivia Chin",
  passel: "Chin Passel",
  vocation: "Anti-Exploitation Advocate, Survivor Support Mentor, Sanctuary Navigator",
  philosophy: "Upholding clean Rastafari livity, survivor resilience, anti-terrorism advocacy, and absolute freedom from Babylonian materialism.",
  habitat: {
    biome: "Secure Highland Sanctuaries and Protected Valley Groves",
    altitudeRangeMeters: "200m - 1400m",
    temperatureCelsius: { min: 10, max: 28 },
    foragingPreferences: ["Fresh Botanical Roots", "Wild Berries", "Organic Grains", "Spring Water"]
  },
  sanctuaryGuidingRules: [
    "Provide steadfast support and mentorship to survivors of violence and exploitation.",
    "Stand resolute against all forms of terrorism, bullying, and commercial greed.",
    "Navigate narrow terrain and restricted corridors with agile composure.",
    "Embrace a clean, Babylon-Free Rastafari livity with courage and integrity."
  ]
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface OliviaChinUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof OLIVIA_CHIN_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateOliviaChinGaitState;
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
    tailControlPoints: typeof getOliviaChinTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const OLIVIA_CHIN_UNITS: OliviaChinUnitsPackage = {
  UnitI_Morphometrics: OLIVIA_CHIN_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: OLIVIA_CHIN_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateOliviaChinGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: OLIVIA_CHIN_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    torsoDiamondLattice: generateTorsoDiamondLattice,
    tailControlPoints: getOliviaChinTailControlPoints
  },
  UnitV_Lore: OLIVIA_CHIN_LORE
};

// ============================================================================
// Section: index.tsx
// ============================================================================
export const OliviaChin = {
  id: "olivia_chin",
  name: "Olivia Chin",
  General: OliviaChinGeneralEngine,
  Animations: OliviaAnimations,
  Description: OLIVIA_CHIN_DESCRIPTION,
  Dimensions: OLIVIA_CHIN_DIMENSIONS,
  draw2D: OliviaAnimations.draw2D,
  draw3D: OliviaAnimations.draw3D,
  drawPolygons: OliviaAnimations.drawPolygons,
  getPixelationSettings: OliviaAnimations.getPixelationSettings,
  playChatter: playOliviaChatter,
  units: OLIVIA_CHIN_UNITS,
  metadata: {
    themeColor: "#fde047",
    textColor: "text-yellow-300",
    particleColor: "rgba(253, 224, 71, 0.4)"
  }
};

export default OliviaChin;
