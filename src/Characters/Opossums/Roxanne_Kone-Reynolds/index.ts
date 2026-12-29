/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Roxanne_Kone-Reynolds — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 20 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { drawEarDiamondPattern } from "../../../System/Utilities/Drawing_Utils";
import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const ROXANNE_COLORS = {
  primary: "#facc15", // Yellow base
  diamondBorder: "#ea580c", // Red-Orange border
  skin: "#3f271d", // Dark-Toffee dark-brown undertone
  nose: "#ec4899", // Bright Pink shiny
  tail: "#f472b6", // Pink shiny
  innerEar: "#a16207", // Pinkish-brown
  paws: "#dc2626", // Red paws mutation
  eyes: "#1e3a8a", // Dark-Blue
  diamonds: ["#dc2626", "#fdba74", "#6b7280", "#451a03", "#eab308", "#d1d5db", "#f97316", "#ec4899", "#fef3c7", "#d97706"]
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
export function drawRoxanne2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  _character: OpossumCharacter
) {
  // Yellow body flat representation with red paws and diamond pattern
  ctx.fillStyle = ROXANNE_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 17, 27, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draw diamond accent
  ctx.fillStyle = ROXANNE_COLORS.diamonds[0];
  ctx.strokeStyle = ROXANNE_COLORS.diamondBorder;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(plX, plY - 8);
  ctx.lineTo(plX + 5, plY);
  ctx.lineTo(plX, plY + 8);
  ctx.lineTo(plX - 5, plY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
export function drawRoxanne3D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  _width?: number,
  _height?: number,
  _character?: OpossumCharacter
) {
  ctx.save();
  // 1. Tail (Pink with 0.0001% yellow fur - rendered as plain pink for now)
  ctx.strokeStyle = ROXANNE_COLORS.tail;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(plX, plY + 12);
  ctx.bezierCurveTo(plX - 20, plY + 30, plX - 35, plY + 10, plX - 45, plY + 25);
  ctx.stroke();

  // 2. Yellow body with perched neck head orientation
  ctx.fillStyle = ROXANNE_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 22, 29, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body Diamond Pattern (multi-colored with red-orange borders)
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(plX, plY, 22, 29, 0, 0, Math.PI * 2);
  ctx.clip();
  const step = 10;
  for (let dx = -25; dx <= 25; dx += step) {
    for (let dy = -30; dy <= 30; dy += step) {
      const colorIdx = Math.abs(dx + dy) % ROXANNE_COLORS.diamonds.length;
      ctx.fillStyle = ROXANNE_COLORS.diamonds[colorIdx];
      ctx.strokeStyle = ROXANNE_COLORS.diamondBorder;
      ctx.lineWidth = 1;
      const cx = plX + dx;
      const cy = plY + dy;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 3.5);
      ctx.lineTo(cx + 3.5, cy);
      ctx.lineTo(cx, cy + 3.5);
      ctx.lineTo(cx - 3.5, cy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();

  // 3. Ears (Yellow outer, Pinkish-brown inner)
  const earSize = 9;
  ctx.fillStyle = ROXANNE_COLORS.primary;
  ctx.beginPath();
  ctx.arc(plX - 14, plY - 22, earSize, 0, Math.PI * 2);
  ctx.arc(plX + 14, plY - 22, earSize, 0, Math.PI * 2);
  ctx.fill();

  // Red Diamonds on outer ears
  drawEarDiamondPattern(ctx, plX - 14, plY - 22, earSize, "#dc2626");
  drawEarDiamondPattern(ctx, plX + 14, plY - 22, earSize, "#dc2626");

  ctx.fillStyle = ROXANNE_COLORS.innerEar;
  ctx.beginPath();
  ctx.arc(plX - 14, plY - 22, earSize * 0.65, 0, Math.PI * 2);
  ctx.arc(plX + 14, plY - 22, earSize * 0.65, 0, Math.PI * 2);
  ctx.fill();

  // 4. Red paws mutation rendering
  ctx.fillStyle = ROXANNE_COLORS.paws;
  ctx.beginPath();
  ctx.arc(plX - 12, plY + 20, 3.5, 0, Math.PI * 2);
  ctx.arc(plX + 12, plY + 20, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // 5. Red diamond heart necklace
  ctx.fillStyle = "#dc2626";
  ctx.beginPath();
  ctx.arc(plX, plY - 14, 3, 0, Math.PI * 2);
  ctx.fill();

  // 6. Face/Eyes/Nose
  ctx.fillStyle = ROXANNE_COLORS.eyes;
  ctx.beginPath();
  ctx.arc(plX - 6, plY - 24, 2.5, 0, Math.PI * 2);
  ctx.arc(plX + 6, plY - 24, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = ROXANNE_COLORS.nose;
  ctx.beginPath();
  ctx.arc(plX, plY - 26, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const ROXANNE_GEOMETRY = {
  bodyWidthRatio: 1.2,
  diamondSpacing: 2.9999,
  furryFaceFactor: 0.01
};

// ============================================================================
// Section: Animations/Parts/index.tsx
// ============================================================================
export const ROXANNE_ANATOMY_PARTS = {
  necklace: "Red Diamond Necklace with heart-shaped charm",
  earrings: "Green Earrings",
  paws: "Red (mutation)",
  eyes: "Dark-Blue"
};

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getRoxannePixelationSettings() {
  return {
    pixelSize: 2,
    paletteLimit: 14,
    colorScheme: "Yellow-Multi-Diamond"
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
export function drawRoxannePolygons(ctx: CanvasRenderingContext2D, x: number, y: number, _pWidth?: number) {
  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.moveTo(x, y - 22);
  ctx.lineTo(x + 16, y + 16);
  ctx.lineTo(x - 16, y + 16);
  ctx.closePath();
  ctx.fill();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const ROXANNE_PARTS = {
    head: "perched_dignity (43.33in width, 44.88in height)",
    snout: "standard_kone_reynolds",
    ears: "pinkish_brown_inner_yellow_outer",
    eyes: "Dark-Blue",
    nose: "bright-pink",
    neck: "perched_dignity",
    body: "vivid_yellow_multicolored_diamonds (45in width, 96in length, 72in shoulder height)",
    fur: "Vivid Yellow fur with multi-colored diamonds bordered in red-orange",
    skin: "Dark Toffee (100% furry face coverage with Yellow/Pinkish-Brown Accent tone)",
    tail: "yellow_furred_tail_0.0001pct",
    legs: "four_legged_commanding",
    paws: "Red (mutation)",
    necklace: "Red Diamond Necklace with heart-shaped charm",
    earrings: "Green Earrings",
    accessories: [
      "red_diamond_necklace_heart_charm",
      "green_earrings"
    ]
  };

export const animationParts = ROXANNE_PARTS;

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const ROXANNE_KONE_REYNOLDS_DIMENSIONS = {
  shoulderHeightInches: 72.0,
  shoulderHeightText: "6 feet",
  bodyLengthInches: 96.0, // 8 ft
  bodyWidthInches: 45.0,
  headWidthInches: 43.33,
  headHeightInches: 44.88,
  furryFacePercentage: 0.0,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30,
  tailYellowFurPercentage: 0.0001
};

export const dimensions = {
  width: 45,
  length: 96, // 8 ft
  headWidth: 43.33,
  headHeight: 44.88,
  shoulderHeight: "6 feet"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const ROXANNE_KONE_REYNOLDS_PARTS = {
    head: "perched_dignity (43.33in width, 44.88in height)",
    snout: "standard_kone_reynolds",
    ears: "pinkish_brown_inner_yellow_outer",
    eyes: "Dark-Blue",
    nose: "bright-pink",
    neck: "perched_dignity",
    body: "vivid_yellow_multicolored_diamonds (45in width, 96in length, 72in shoulder height)",
    fur: "Vivid Yellow fur with multi-colored diamonds bordered in red-orange",
    skin: "Dark Toffee (100% furry face coverage with Yellow/Pinkish-Brown Accent tone)",
    tail: "yellow_furred_tail_0.0001pct",
    legs: "four_legged_commanding",
    paws: "Red (mutation)",
    necklace: "Red Diamond Necklace with heart-shaped charm",
    earrings: "Green Earrings",
    accessories: [
      "red_diamond_necklace_heart_charm",
      "green_earrings"
    ]
  };

export const ROXANNE_KONE_REYNOLDS_DESCRIPTION = `Roxanne Kone-Reynolds is an uncompromising, protective Black Rastafarian female opossum. Adorned with emerald green earrings and a red diamond heart necklace, Roxanne is the sister of Ruth and sister-in-law to Dagmar in the Kone-Reynolds passel. A former factory worker who alerted colleagues to corporate corner-cutting prior to a plant explosion, she is now a factory safety manager raising 4 idren in a Babylon-Free community, strictly rejecting Babylonian norms, materialist exploitation, and artificial dogma.`;

export const description = ROXANNE_KONE_REYNOLDS_DESCRIPTION;

export const parts = ROXANNE_KONE_REYNOLDS_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const ROXANNE_KONE_REYNOLDS_GENERAL = {
  name: "Roxanne Kone-Reynolds",
  gender: "Female",
  ethnicity: "Black (Rastafari only)",
  skinColor: "Dark-Toffee with a dark-brown undertone",
  headOrientation: "perched on top of her neck",
  furryFacePercent: 1,
  shoulderHeight: "6 feet",
  bodyLengthInches: 96, // 8 ft
  bodyWidthInches: 45,
  headWidthInches: 43.33,
  headHeightInches: 44.88,
  baseColor: "Yellow",
  diamondBorders: "0.5-cm thick red-orange borders, 2.9999-inch spacing",
  diamondColors: ["Red", "Peach", "Gray", "Dark-Brown", "Gold", "Silver", "Orange", "Pink", "Cream", "Tan"],
  outerEarColor: "Yellow with red diamonds spaced out by 0.1 inches",
  noseColor: "Bright Pink with a meaningful shine",
  eyeColor: "Dark-Blue",
  tailColor: "Pink with 0.0001% yellow fur",
  innerEarColor: "Pinkish-brown",
  pawColor: "Red (mutation)",
  fancyOpossum: true,
  chatterPitchOffset: -0.05, // 1% lower than Agape Rose (4% + 1% = 5% lower than base)
  accessories: ["Green Earrings", "Red Diamond Necklace with heart-shaped charm"]
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Roxanne Kone-Reynolds's unique Elegant Chatter sound sequence using the Web Audio API.
 * 1% lower frequency pitch than Agape Rose (5% lower than Saffron Rose).
 */
export function playRoxanneElegantChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
) {
  const config = OpossumChatterConfigs[OpossumId.ROXANNE_KONE_REYNOLDS];
  playCraftedOpossumElegantChatterA(ctx, destination, isRetro, config.pitchOffsetRatio, config.startFreq, config.endFreq);
}

// ============================================================================
// Section: Sounds/Synthesizer/index.tsx
// ============================================================================
export const ROXANNE_SYNTHESIZER = {
  version: "1.0.0",
  character: "Roxanne Kone-Reynolds",
  chatterType: "Elegant Chatter (1% lower than Agape Rose)",
  baseFrequency: 1377.5,
  harmonics: ["Yellow-Diamond Resonant", "Safety Factory Reverberation"]
};

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
/**
 * ============================================================================
 * ROXANNE KONE-REYNOLDS - UNIT III: ACOUSTICS & VOCALIZATION SYNTHESIS
 * ============================================================================
 * Biomechanical acoustics, formant frequency modeling (F0-F4), biquad filter
 * transfer functions, and Web Audio DSP parameters for Roxanne's chatter.
 *
 * Vocal Profile:
 * - Fundamental Frequency Range (F0): 419.13 Hz - 1210.81 Hz (-6.8608% offset)
 * - Start Frequency: 1210.8096 Hz
 * - End Frequency: 419.1264 Hz
 * - Chirp Count: 6 chirps per elegant chatter burst
 * - Inter-chirp Spacing: 80 ms (0.08 s)
 * - Chirp Duration: 40 ms (0.04 s)
 * - Peak Amplitude Volume: 0.186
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

export const ROXANNE_KONE_REYNOLDS_ACOUSTICS: AcousticVocalProfile = {
  name: "Roxanne Kone-Reynolds",
  id: "roxanne_kone_reynolds",
  pitchOffsetRatio: -0.068608,
  startFrequencyHz: 1210.8096,
  endFrequencyHz: 419.1264,
  chirpCount: 6,
  chirpDurationSeconds: 0.040,
  chirpSpacingSeconds: 0.080,
  peakGain: 0.186,
  carrierWaveform: "sawtooth",
  formants: {
    F0: {
      frequencyHz: 419.13,
      bandwidthHz: 42.0,
      gainDb: 0.0,
      qFactor: 419.13 / 42.0 // ~9.98
    },
    F1: {
      frequencyHz: 748.0,   // Resonant protective pharyngeal tract
      bandwidthHz: 78.0,
      gainDb: -3.2,
      qFactor: 748.0 / 78.0 // 9.59
    },
    F2: {
      frequencyHz: 1670.0,  // Stately oral resonance
      bandwidthHz: 118.0,
      gainDb: -5.8,
      qFactor: 1670.0 / 118.0 // 14.15
    },
    F3: {
      frequencyHz: 2660.0,  // Deep nasal harmonic
      bandwidthHz: 175.0,
      gainDb: -10.4,
      qFactor: 2660.0 / 175.0 // 15.20
    },
    F4: {
      frequencyHz: 3800.0,  // Cranial resonance
      bandwidthHz: 245.0,
      gainDb: -15.9,
      qFactor: 3800.0 / 245.0 // 15.51
    }
  }
};

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * ROXANNE KONE-REYNOLDS - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Roxanne.
 *
 * Biomechanical Specifications:
 * - Leg Length (Hip/Shoulder to Paw): 36.0 inches (0.9144 m)
 * - Trot Cadence: Heavy, authoritative diagonal gait (LF + RH, RF + LH)
 * - Nominal Duty Factor (beta): 0.59
 * - Target Trot Velocity Range: 2.2 m/s to 4.5 m/s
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

export const ROXANNE_KONE_REYNOLDS_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1894.1,
  legLengthMeters: 0.9144,
  nominalStrideFrequencyHz: 1.42,
  dutyFactor: 0.59,
  suspensionSpringConstantK: 39000.0,
  suspensionDampingConstantC: 4300.0,
  supportPolygonHalfWidthM: 0.5715, // Half of 45-inch body width
  supportPolygonHalfLengthM: 1.2192 // Half of 96-inch body length
};

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.9144): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = ROXANNE_KONE_REYNOLDS_KINEMATIC_CONSTANTS.massKg,
  k: number = ROXANNE_KONE_REYNOLDS_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = ROXANNE_KONE_REYNOLDS_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function evaluateRoxanneGaitState(
  timeSeconds: number,
  forwardVelocityMs: number = 3.3,
  constants: QuadrupedKinematicConstants = ROXANNE_KONE_REYNOLDS_KINEMATIC_CONSTANTS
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

  // Broad, heavy authoritative stride:
  const zmpX = 0.044 * Math.sin(strideFraction * 2.0 * Math.PI);
  const zmpZ = 0.068 * Math.cos(strideFraction * 2.0 * Math.PI);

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
 * ROXANNE KONE-REYNOLDS - UNIT IV: GEOMETRY & PARAMETRIC SPLINE MECHANICS
 * ============================================================================
 * Mathematical formulation of Bézier splines, red ear diamond linear array,
 * torso bordered diamond tessellation, and jewelry coordinates for Roxanne.
 *
 * Geometric Highlights:
 * - Scaled Body Width: 45 units (transverse cross-section)
 * - Winding Tail Spline: Cubic Bézier Curve (Pink with yellow fleck accent)
 * - Ear Diamond Grid: Linear array of red rhombic diamonds spaced by 0.1 inches
 * - Torso Diamond Lattice: Multi-colored diamonds bordered in red-orange
 * - Accessories: 4-inch emerald green hoop earrings & red diamond heart necklace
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
 * Computes coordinates for Roxanne's outer ear red diamonds spaced out by 0.1 inches (~2.54 mm).
 */
export function generateEarRedDiamondArray(
  earCenter: Point2D,
  count: number = 3,
  spacingY: number = 4.5
): Point2D[] {
  const diamonds: Point2D[] = [];
  const startY = earCenter.y - ((count - 1) * spacingY) / 2;
  for (let i = 0; i < count; i++) {
    diamonds.push({
      x: earCenter.x,
      y: startY + i * spacingY
    });
  }
  return diamonds;
}

/**
 * Roxanne's canonical tail spline control points relative to (px, py).
 */
export function getRoxanneTailControlPoints(px: number, py: number): CubicBezierControlPoints {
  return {
    p0: { x: px, y: py + 12 },
    p1: { x: px - 25, y: py + 34 },
    p2: { x: px - 44, y: py + 10 },
    p3: { x: px - 58, y: py + 28 }
  };
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * ROXANNE KONE-REYNOLDS - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Roxanne.
 *
 * Physical Dimensions:
 * - Shoulder Height: 6 feet 0 inches (72.0 inches / 182.88 cm)
 * - Body Width: 45.0 inches (114.30 cm)
 * - Body Length (excluding head/tail): 96.0 inches (243.84 cm)
 * - Full Body Length (with head & tail): 140.8 inches (357.63 cm)
 * - Tail Length: 28.8 inches (73.15 cm)
 * - Head Width: 43.33 inches (110.06 cm)
 * - Head Height: 44.88 inches (114.00 cm)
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
const a = (96.0 * 0.0254) / 2;

// half-length ~ 1.2192 m
const b = (45.0 * 0.0254) / 2;

// half-width ~ 0.5715 m
const c = (72.0 * 0.0254) / 2;

// half-height ~ 0.9144 m

// 2. Tri-axial ellipsoid volumetric displacement integral: V = (4/3) * pi * a * b * c
const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 2.673 m^3

// 3. Opossum tissue density constant: rho ~ 1042 kg/m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// ~ 1894.1 kg

// 4. Moment of inertia tensor for tri-axial solid ellipsoid:
const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const ROXANNE_KONE_REYNOLDS_MORPHOMETRICS: MorphometricProfile = {
  name: "Roxanne Kone-Reynolds",
  id: "roxanne_kone_reynolds",
  shoulderHeightInches: 72.0,
  bodyWidthInches: 45.0,
  bodyLengthInches: 96.0,
  fullBodyLengthInches: 140.8,
  headWidthInches: 43.33,
  headHeightInches: 44.88,
  tailLengthInches: 28.8,
  semiMajorAxisMeters: a,
  semiMinorAxisMeters: b,
  semiVerticalAxisMeters: c,
  volumetricDisplacementCubicMeters: volumeM3,
  calculatedMassKg: totalMassKg,
  centerOfMassOffsetMeters: {
    x: 0.0,
    y: c * 0.46,
    z: -a * 0.07
  },
  inertiaTensor: {
    Ixx,
    Iyy,
    Izz,
    Ixy: 0.0,
    Ixz: 0.0,
    Iyz: 0.0
  },
  riderLoadCapacityRatio: 0.30 // Powerful 6-foot mount accommodating heavy riders
};

// ============================================================================
// Section: Units/Unit_V_Lore_Ecosystem.ts
// ============================================================================
/**
 * ============================================================================
 * ROXANNE KONE-REYNOLDS - UNIT V: LORE, LINEAGE & ECOSYSTEM TAXONOMY
 * ============================================================================
 * Anthropological lore, sovereign Babylon-Free declarations, passel kinship
 * matrices, and industrial safety management roles for Roxanne Kone-Reynolds.
 */

export interface KoneReynoldsKinshipNode {
  name: string;
  relation: "Sister" | "Kin" | "Brother";
  passelRole: string;
  shoulderHeightInches: number;
}

export interface LoreProfile {
  title: string;
  fullName: string;
  passelAffiliation: string;
  sovereigntyStatus: "Babylon-Free Sovereign Mount";
  kinshipNetwork: KoneReynoldsKinshipNode[];
  vocation: string[];
  ecologicalSanctuaryBiome: string;
  ethicalPrinciples: string[];
  riderBondingProtocol: string;
  historicalRecord: string;
}

export const ROXANNE_KONE_REYNOLDS_LORE: LoreProfile = {
  title: "Factory Safety Manager & Matriarch of Industrial Integrity",
  fullName: "Roxanne Kone-Reynolds",
  passelAffiliation: "Kone-Reynolds Passel",
  sovereigntyStatus: "Babylon-Free Sovereign Mount",
  kinshipNetwork: [
    {
      name: "Ruth Kone-Reynolds",
      relation: "Sister",
      passelRole: "Master Botanist, Educator & Certified Store Cashier",
      shoulderHeightInches: 72.0
    },
    {
      name: "Dagmar Kone-Reynolds",
      relation: "Kin",
      passelRole: "Environmental Auditor, Community Advocate & Anti-Pollution Specialist",
      shoulderHeightInches: 68.5
    },
    {
      name: "Arden-Rosie Kone-Reynolds",
      relation: "Kin",
      passelRole: "Mathematical Analyst, Technician & Holistic Education Advocate",
      shoulderHeightInches: 61.5
    },
    {
      name: "Rudy Kone-Reynolds",
      relation: "Brother",
      passelRole: "Acrobatic Tactician & High-Precision Compact Jack",
      shoulderHeightInches: 43.5
    },
    {
      name: "Drake Kone-Reynolds",
      relation: "Brother",
      passelRole: "Heavy Industrial Crafter & Defensive Trail Sentinel",
      shoulderHeightInches: 47.0
    }
  ],
  vocation: [
    "Factory Safety Inspector & Plant Integrity Manager",
    "Worker Rights & Physical Protection Advocate",
    "Heavy-Payload Mountain Transport Steed",
    "Mother of 4 Idren within the Sovereign Community"
  ],
  ecologicalSanctuaryBiome: "Highland Industrial Forges, Foundries & Solid Granite Ridges",
  ethicalPrinciples: [
    "Strict Adherence to Rastafari Livity & Babylon-Free Craftsmanship: Complete refusal to compromise human/creature safety for commercial profit quotas.",
    "Whistleblower Protection & Direct Action: Alerting workers immediately when structural flaws or safety hazards are detected.",
    "Rejection of Exploitative Materialism: Raising children with spiritual discipline, honest labor, and collective solidarity.",
    "Unshakable Physical Stature: Massive 6-foot shoulder height providing commanding authority and heavy-payload rider protection."
  ],
  riderBondingProtocol:
    "Mounting Roxanne Kone-Reynolds begins with an acknowledgment of her commanding authority and protective aura. Standing at 6 feet with a 45-inch breadth and vivid yellow fur, she approaches riders with deliberate care. Her rhythmic 1.42 Hz stride delivers massive traction, instilling absolute confidence across steep rocky inclines and timber clearings.",
  historicalRecord:
    "Roxanne is celebrated as a fearless community champion across the industrial valleys. Formerly an assembly-line technician, she blew the whistle on a corrupt chemical manufacturing plant that attempted to bypass pressure-valve regulations, saving hundreds of lives before the facility was peacefully evacuated and converted into a cooperative workshop. Today, raising her four idren with deep spiritual resolve, she continues to manage workplace safety across the passel's artisanal workshops."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface RoxanneKoneReynoldsUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof ROXANNE_KONE_REYNOLDS_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateRoxanneGaitState;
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
    earRedDiamondArray: typeof generateEarRedDiamondArray;
    tailControlPoints: typeof getRoxanneTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const ROXANNE_KONE_REYNOLDS_UNITS: RoxanneKoneReynoldsUnitsPackage = {
  UnitI_Morphometrics: ROXANNE_KONE_REYNOLDS_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: ROXANNE_KONE_REYNOLDS_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateRoxanneGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: ROXANNE_KONE_REYNOLDS_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    earRedDiamondArray: generateEarRedDiamondArray,
    tailControlPoints: getRoxanneTailControlPoints
  },
  UnitV_Lore: ROXANNE_KONE_REYNOLDS_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const RoxanneKoneReynoldsOpossum = {
  draw3D: drawRoxanne3D,
  draw2D: drawRoxanne2D,
  getPixelationSettings: getRoxannePixelationSettings,
  drawPolygons: drawRoxannePolygons,
  playChatter: playRoxanneElegantChatter,
  Units: ROXANNE_KONE_REYNOLDS_UNITS,
  metadata: {
    themeColor: "#facc15",
    textColor: "text-yellow-300",
    particleColor: "rgba(250, 204, 21, 0.6)",
  }
};

