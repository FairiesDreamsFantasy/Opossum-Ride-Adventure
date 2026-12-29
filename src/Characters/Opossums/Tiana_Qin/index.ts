/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Tiana_Qin — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 19 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const TIANA_COLORS = {
  primary: "#ef4444", // Red fur
  skin: "#d97706", // Light caramel
  nose: "#f472b6", // Pink
  tail: "#f472b6", // Pink
  innerEar: "#f472b6",
  outerEar: "#ef4444", // Red
  paws: "#eab308", // Gold paws
  eyes: "#3b82f6", // Blue
  earrings: "#22c55e" // Green Earrings
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
export function drawTiana2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  _character: OpossumCharacter
) {
  // Red body flat representation with gold paws
  ctx.fillStyle = TIANA_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 15, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gold paws
  ctx.fillStyle = TIANA_COLORS.paws;
  ctx.beginPath();
  ctx.arc(plX - 10, plY + 18, 3, 0, Math.PI * 2);
  ctx.arc(plX + 10, plY + 18, 3, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
export function drawTiana3D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  _width?: number,
  _height?: number,
  _character?: OpossumCharacter
) {
  ctx.save();
  // Red fur body with perched neck head orientation
  ctx.fillStyle = TIANA_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 18, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gold paws
  ctx.fillStyle = TIANA_COLORS.paws;
  ctx.beginPath();
  ctx.arc(plX - 11, plY + 19, 3.5, 0, Math.PI * 2);
  ctx.arc(plX + 11, plY + 19, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Green Earrings (4 inch diameter visual scale)
  ctx.strokeStyle = TIANA_COLORS.earrings;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(plX - 12, plY - 10, 4, 0, Math.PI * 2);
  ctx.arc(plX + 12, plY - 10, 4, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const TIANA_GEOMETRY = {
  bodyWidthRatio: 1.12,
  earringDiameter: 4
};

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getTianaPixelationSettings() {
  return {
    pixelSize: 2,
    paletteLimit: 10,
    colorScheme: "Red-Gold-Caramel"
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
export function drawTianaPolygons(ctx: CanvasRenderingContext2D, x: number, y: number, _pWidth?: number) {
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.moveTo(x, y - 20);
  ctx.lineTo(x + 15, y + 15);
  ctx.lineTo(x - 15, y + 15);
  ctx.closePath();
  ctx.fill();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const TIANA_PARTS = {
    head: "perched_poise (37in width, 44.45in height)",
    snout: "standard_qin_proportion",
    ears: "crimson_red_pink_inner",
    eyes: "bright_blue",
    nose: "pink",
    neck: "perched_poise",
    body: "striking_crimson_red (38in width, 88in length, 70in shoulder height)",
    fur: "Striking Crimson Red coat",
    skin: "Light Caramel (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_pink",
    legs: "four_legged_athletic",
    paws: "Gold",
    earrings: "Green Earrings (4 inches diameter)",
    accessories: [
      "green_earrings_4in"
    ]
  };

export const animationParts = TIANA_PARTS;

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const TIANA_QIN_DIMENSIONS = {
  shoulderHeightInches: 70.0,
  shoulderHeightText: "5 feet and 10 inches",
  bodyLengthInches: 88.0, // 7 ft 4 in
  bodyWidthInches: 38.0,
  headWidthInches: 37.0,
  headHeightInches: 44.45,
  furryFacePercentage: 0.0,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30
};

export const dimensions = {
  width: 38,
  length: 88, // 7 ft 4 in
  headWidth: 37,
  headHeight: 44.45,
  shoulderHeight: "5 feet and 10 inches"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const TIANA_QIN_PARTS = {
    head: "perched_poise (37in width, 44.45in height)",
    snout: "standard_qin_proportion",
    ears: "crimson_red_pink_inner",
    eyes: "bright_blue",
    nose: "pink",
    neck: "perched_poise",
    body: "striking_crimson_red (38in width, 88in length, 70in shoulder height)",
    fur: "Striking Crimson Red coat",
    skin: "Light Caramel (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_pink",
    legs: "four_legged_athletic",
    paws: "Gold",
    earrings: "Green Earrings (4 inches diameter)",
    accessories: [
      "green_earrings_4in"
    ]
  };

export const TIANA_QIN_DESCRIPTION = `Tiana Qin is a brilliant Black Rastafarian female opossum of the Qin passel. Sister to Amara Qin, Tiana is a versatile scientist, acoustic analyst, musician, and cashier at an authentic store trading exclusively in Babylon-Free certified goods. Married to a marine scientist who researches aquatic bio-reserves, Tiana is the proud mother of 4 daughters whom she educates in ecological guardianship and Babylon-Free living. Her balanced gait and athletic physique give riders a smooth, reassuring transit through all environments.`;

export const description = TIANA_QIN_DESCRIPTION;

export const parts = TIANA_QIN_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const TIANA_QIN_GENERAL = {
  name: "Tiana Qin",
  gender: "Female",
  babylonFree: true,
  furryFace: false,
  skinColor: "Light (caramel)",
  color: "Red",
  noseColor: "Pink",
  tailColor: "Pink",
  eyeColor: "Blue",
  pawColor: "Gold",
  outerEarColor: "Red",
  innerEarColor: "Pink",
  headOrientation: "perched on top of her neck",
  religion: "Rastafari only (no Christianity)",
  ethnicity: "Black",
  chatterPitchOffset: -0.03, // 3% lower than Amara Qin's chatter
  shoulderHeight: "5 feet and 10 inches",
  bodyLengthInches: 88, // 7 ft 4 in
  bodyWidthInches: 38,
  headWidthInches: 37,
  headHeightInches: 44.45,
  accessories: ["Green Earrings (4 inches diameter)"]
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Tiana Qin's unique Elegant Chatter sound sequence using the Web Audio API.
 * 3% lower frequency pitch than Amara Qin's chatter.
 */
export function playTianaElegantChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
) {
  const config = OpossumChatterConfigs[OpossumId.TIANA_QIN];
  playCraftedOpossumElegantChatterA(ctx, destination, isRetro, config.pitchOffsetRatio, config.startFreq, config.endFreq);
}

// ============================================================================
// Section: Sounds/Synthesizer/index.tsx
// ============================================================================
export const TIANA_SYNTHESIZER = {
  version: "1.0.0",
  character: "Tiana Qin",
  chatterType: "Elegant Chatter (3% lower than Amara Qin)",
  baseFrequency: 1358,
  harmonics: ["Red-Qin Acoustic Resonance", "Marine Harmonics"]
};

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
/**
 * ============================================================================
 * TIANA QIN - UNIT III: ACOUSTICS & PROCEDURAL VOCAL SYNTHESIS
 * ============================================================================
 * Acoustic frequency profile, biquad filter filter-coefficient generator,
 * and harmonic resonance equations for Tiana Qin's vocal chatter and frequency SFX.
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

export const TIANA_QIN_ACOUSTICS: AcousticVocalProfile = {
  characterName: "Tiana Qin",
  fundamentalFrequencyHz: 330.0,
  harmonicFormantsHz: [660.0, 990.0, 1650.0, 2640.0],
  resonanceQ: 5.8,
  maxAmplitudeDb: -3.0,
  vocalPasselSignature: "Elegant Vocal Chatter & Precise Frequency SFX"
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

export function evaluateChirpFrequency(timeSeconds: number, sweepRateHzSec: number = 28.0): number {
  const base = TIANA_QIN_ACOUSTICS.fundamentalFrequencyHz;
  return base + Math.sin(timeSeconds * sweepRateHzSec * 2.0 * Math.PI) * 80.0;
}

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * TIANA QIN - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Rigorous computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Tiana Qin.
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

export const TIANA_QIN_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1425.0,
  legLengthMeters: 0.8890,
  nominalStrideFrequencyHz: 1.48,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 37000.0,
  suspensionDampingConstantC: 4100.0,
  supportPolygonHalfWidthM: 0.4826,
  supportPolygonHalfLengthM: 1.1176
};

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.8890): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = TIANA_QIN_KINEMATIC_CONSTANTS.massKg,
  k: number = TIANA_QIN_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = TIANA_QIN_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function evaluateTianaQinGaitState(timeSeconds: number, velocityMs: number): GaitPhaseState {
  const freq = TIANA_QIN_KINEMATIC_CONSTANTS.nominalStrideFrequencyHz;
  const strideFraction = (timeSeconds * freq) % 1.0;
  const beta = TIANA_QIN_KINEMATIC_CONSTANTS.dutyFactor;

  const leftForeContact = strideFraction < beta;
  const rightForeContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const leftHindContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const rightHindContact = strideFraction < beta;

  const g = 9.80665;
  const baseForce = TIANA_QIN_KINEMATIC_CONSTANTS.massKg * g;
  const oscillation = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 190.0 * (velocityMs + 0.5);
  const verticalGroundReactionForceN = Math.max(0.0, baseForce + oscillation);

  const zmpX = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 0.04;
  const zmpZ = Math.cos(timeSeconds * freq * 2.0 * Math.PI) * 0.08;

  const dynamicStabilityMargin = TIANA_QIN_KINEMATIC_CONSTANTS.supportPolygonHalfWidthM - Math.abs(zmpX);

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
 * TIANA QIN - UNIT IV: GEOMETRY & PARAMETRIC MESH CURVATURE
 * ============================================================================
 * Cubic Bézier spine curves, Frenet-Serret frame calculations, surface curvature
 * equations, and toroidal lattice generators for Tiana Qin.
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

export function getTianaQinTailControlPoints(): Vector2D[] {
  return [
    { x: 0.0, y: 0.0 },
    { x: 12.0, y: 16.0 },
    { x: 24.0, y: -6.0 },
    { x: 32.0, y: 14.0 }
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * TIANA QIN - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Tiana Qin.
 *
 * Physical Dimensions:
 * - Shoulder Height: 5 feet 10 inches (70.0 inches / 177.80 cm)
 * - Body Width: 38.0 inches (96.52 cm)
 * - Body Length (excluding head/tail): 88.0 inches (223.52 cm)
 * - Full Body Length (with head & tail): 128.4 inches (326.14 cm)
 * - Tail Length: 26.4 inches (67.06 cm)
 * - Head Width: 37.0 inches (93.98 cm)
 * - Head Height: 44.45 inches (112.90 cm)
 */

export interface InertiaTensor3D {
  Ixx: number; // Rotational inertia around transverse pitch axis (kg * m^2)
  Iyy: number; // Rotational inertia around vertical yaw axis (kg * m^2)
  Izz: number; // Rotational inertia around longitudinal roll axis (kg * m^2)
  Ixy: number; // Cross product of inertia (kg * m^2)
  Ixz: number; // Cross product of inertia (kg * m^2)
  Iyz: number; // Cross product of inertia (kg * m^2)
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
const a = (88.0 * 0.0254) / 2;

// half-length ~ 1.1176 m
const b = (38.0 * 0.0254) / 2;

// half-width ~ 0.4826 m
const c = (70.0 * 0.0254) / 2;

// half-height ~ 0.8890 m

// 2. Tri-axial ellipsoid volumetric displacement integral: V = (4/3) * pi * a * b * c
const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 2.012 m^3

// 3. Tissue density constant: rho ~ 1042 kg/m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// Form factor correction (~ 1425 kg)

// 4. Moment of inertia tensor for tri-axial solid ellipsoid:
const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const TIANA_QIN_MORPHOMETRICS: MorphometricProfile = {
  name: "Tiana Qin",
  id: "tiana_qin",
  shoulderHeightInches: 70.0,
  bodyWidthInches: 38.0,
  bodyLengthInches: 88.0,
  fullBodyLengthInches: 128.4,
  headWidthInches: 37.0,
  headHeightInches: 44.45,
  tailLengthInches: 26.4,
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
 * TIANA QIN - UNIT V: LORE, ETHOS & ECOSYSTEM HARMONY
 * ============================================================================
 * Cultural background, Rastafari livity, ecological principles, and sanctuary
 * navigation guidelines for Tiana Qin.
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

export const TIANA_QIN_LORE: LoreProfile = {
  characterName: "Tiana Qin",
  passel: "Qin Passel",
  vocation: "Scientist, Acoustic Analyst, Musician, Babylon-Free Store Cashier, Educator",
  philosophy: "Upholding Black Rastafarian livity, ecological guardianship, economic autonomy, and independent education for the next generation.",
  habitat: {
    biome: "Highland Forest Sanctuary and Coastal Bio-Reserves",
    altitudeRangeMeters: "300m - 1500m",
    temperatureCelsius: { min: 12, max: 29 },
    foragingPreferences: ["Fresh Botanical Greens", "Organic Fruits", "Spring Water", "Herbal Tonics"]
  },
  sanctuaryGuidingRules: [
    "Educate daughters and community members in ecological guardianship and Babylon-Free self-reliance.",
    "Operate commerce through fair-trade, authentic, non-exploitative exchange.",
    "Maintain balanced cadence and athletic grace in all mount transits.",
    "Preserve sacred forest boundaries against ecological degradation."
  ]
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface TianaQinUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof TIANA_QIN_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateTianaQinGaitState;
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
    tailControlPoints: typeof getTianaQinTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const TIANA_QIN_UNITS: TianaQinUnitsPackage = {
  UnitI_Morphometrics: TIANA_QIN_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: TIANA_QIN_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateTianaQinGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: TIANA_QIN_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    torsoDiamondLattice: generateTorsoDiamondLattice,
    tailControlPoints: getTianaQinTailControlPoints
  },
  UnitV_Lore: TIANA_QIN_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const TianaQinOpossum = {
  draw3D: drawTiana3D,
  draw2D: drawTiana2D,
  getPixelationSettings: getTianaPixelationSettings,
  drawPolygons: drawTianaPolygons,
  playChatter: playTianaElegantChatter,
  units: TIANA_QIN_UNITS,
  metadata: {
    themeColor: "#ef4444",
    textColor: "text-red-300",
    particleColor: "rgba(239, 68, 68, 0.6)",
  }
};

