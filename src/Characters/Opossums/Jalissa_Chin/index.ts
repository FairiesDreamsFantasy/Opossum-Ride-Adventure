/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Jalissa_Chin — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 38 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const JALISSA_COLORS = {
  primary: "#ff9933",
  secondary: "#ff7700",
  accent: "#ff1493",
  tail: "#ff1493",
  earsOuter: "#ff9933",
  earsInner: "#ff8c69",
  head: "#f9fafb",
  eyes: "#1e3a8a",
  nose: "#ff1493",
  tiara: "#ff69b4",
  heart: "#ef4444",
  earrings: {
    gold: "#ffd700",
    emerald: "#10b981"
  },
  necklace: "#d1d5db",
  charm: "#ffffff"
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
/**
 * Renders Jalissa Chin's 2-D Blueprint model on Canvas
 */
export function drawJalissa2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  character: OpossumCharacter
) {
  // Jalissa Chin has custom Yellow-Orange body flat representation
  ctx.fillStyle = JALISSA_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 15, 25, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
/**
 * Renders Jalissa Chin's 3-D Perspective Model on Canvas.
 * Mathematically precise and scientific implementation.
 */
export function drawJalissa3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  width: number,
  height: number,
  character: OpossumCharacter
) {
  const pWidth = 37.5; // Jalissa has a 37.5-inch scaled body width
  
  ctx.save();

  // 1. Draw Dark-Pink Tail (Winding tail base)
  ctx.strokeStyle = JALISSA_COLORS.tail;
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(px, py + 12);
  ctx.bezierCurveTo(px - 18, py + 28, px - 32, py + 10, px - 42, py + 24);
  ctx.stroke();

  // 2. Body Shape: Yellow-Orange (#ff9933)
  ctx.fillStyle = JALISSA_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.62, 21, 0, 0, Math.PI * 2);
  ctx.fill();

  // Highlight stroke
  ctx.strokeStyle = JALISSA_COLORS.secondary;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 3. Ears
  ctx.fillStyle = JALISSA_COLORS.earsOuter;
  ctx.beginPath();
  ctx.arc(px - 14, py - 18, 9, 0, Math.PI * 2);
  ctx.arc(px + 14, py - 18, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = JALISSA_COLORS.earsInner;
  ctx.beginPath();
  ctx.arc(px - 14, py - 18, 6, 0, Math.PI * 2);
  ctx.arc(px + 14, py - 18, 6, 0, Math.PI * 2);
  ctx.fill();

  // Emerald circular earrings
  ctx.strokeStyle = JALISSA_COLORS.earrings.gold;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(px - 22, py - 14, 4, 0, Math.PI * 2);
  ctx.arc(px + 22, py - 14, 4, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = JALISSA_COLORS.earrings.emerald;
  ctx.beginPath();
  ctx.arc(px - 22, py - 14, 2.5, 0, Math.PI * 2);
  ctx.arc(px + 22, py - 14, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // 4. Head extension
  ctx.fillStyle = JALISSA_COLORS.head;
  ctx.beginPath();
  ctx.ellipse(px, py - 15, pWidth * 0.44, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // 5. Pink Tiara with a reflective red heart centerpiece
  ctx.strokeStyle = JALISSA_COLORS.tiara;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(px - 10, py - 23);
  ctx.lineTo(px - 5, py - 27);
  ctx.lineTo(px, py - 31);
  ctx.lineTo(px + 5, py - 27);
  ctx.lineTo(px + 10, py - 23);
  ctx.stroke();

  ctx.fillStyle = JALISSA_COLORS.heart;
  const tx = px;
  const ty = py - 31;
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.bezierCurveTo(tx - 3, ty - 2, tx - 4, ty + 1, tx, ty + 4);
  ctx.bezierCurveTo(tx + 4, ty + 1, tx + 3, ty - 2, tx, ty);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(tx - 1, ty + 0.5, 0.8, 0, Math.PI * 2);
  ctx.fill();

  // 6. Beautiful Dark-Blue Eyes
  ctx.fillStyle = JALISSA_COLORS.eyes;
  ctx.beginPath();
  ctx.arc(px - 7, py - 15, 3, 0, Math.PI * 2);
  ctx.arc(px + 7, py - 15, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(px - 8.2, py - 16.2, 1, 0, Math.PI * 2);
  ctx.arc(px + 5.8, py - 16.2, 1, 0, Math.PI * 2);
  ctx.fill();

  // 7. Nose
  ctx.fillStyle = JALISSA_COLORS.nose;
  ctx.beginPath();
  ctx.arc(px, py - 11, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // 8. Silver Diamond Necklace
  ctx.strokeStyle = JALISSA_COLORS.necklace;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.arc(px, py - 7, 10, 0.2 * Math.PI, 0.8 * Math.PI, false);
  ctx.stroke();

  ctx.strokeStyle = JALISSA_COLORS.necklace;
  ctx.fillStyle = JALISSA_COLORS.charm;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(px, py + 2);
  ctx.lineTo(px + 3, py + 5);
  ctx.lineTo(px, py + 8);
  ctx.lineTo(px - 3, py + 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export interface JalissaChinPatternSample {
  readonly baseHex: string;
  readonly spotIntensity: number;
  readonly stripePhase: number;
  readonly phyllotaxisAngleRad: number;
}

const GOLDEN_ANGLE_RAD = Math.PI * (3 - Math.sqrt(5));

export const JalissaChinPatternPalette = {
  characterId: "Jalissa_Chin",
  primaryHex: typeof (JALISSA_COLORS as { primary?: unknown }).primary === "string" ? ((JALISSA_COLORS as { primary: string }).primary) : '#a8a29e',
  secondaryHex: typeof (JALISSA_COLORS as { secondary?: unknown }).secondary === "string" ? ((JALISSA_COLORS as { secondary: string }).secondary) : '#ffffff',
  accentHex: typeof (JALISSA_COLORS as { accent?: unknown }).accent === "string" ? ((JALISSA_COLORS as { accent: string }).accent) : '#ec4899',
  goldenAngleRad: GOLDEN_ANGLE_RAD,
  sampleCoatPattern(u: number, v: number, seedIndex: number = 1): JalissaChinPatternSample {
    const cu = Math.max(0, Math.min(1, Number.isFinite(u) ? u : 0));
    const cv = Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0));
    const theta = (Math.max(1, seedIndex) * GOLDEN_ANGLE_RAD) % (2 * Math.PI);
    const dx = cu - (0.5 + 0.35 * Math.cos(theta));
    const dy = cv - (0.5 + 0.35 * Math.sin(theta));
    const spotIntensity = Math.exp(-(dx * dx + dy * dy) / 0.045);
    const stripePhase = 0.5 + 0.5 * Math.sin((cu * 6.0 + cv * 2.5) * Math.PI);
    return {
      baseHex: spotIntensity > 0.55 ? this.secondaryHex : this.primaryHex,
      spotIntensity,
      stripePhase,
      phyllotaxisAngleRad: theta
    };
  }
};

// ============================================================================
// Section: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================
export interface JalissaChinFurMicrosurface {
  readonly baseHex: string;
  readonly fiberHeight: number;
  readonly anisotropicRoughness: number;
  readonly sheenFactor: number;
}

function deterministicHash2D(ix: number, iy: number): number {
  let h = Math.imul(ix | 0, 374761393) + Math.imul(iy | 0, 668265263);
  h = (h ^ (h >>> 13)) >>> 0;
  h = Math.imul(h, 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

export const JalissaChinTexturePalette = {
  characterId: "Jalissa_Chin",
  baseHex: typeof (JALISSA_COLORS as { primary?: unknown }).primary === "string" ? ((JALISSA_COLORS as { primary: string }).primary) : '#a8a29e',
  strandDensityPerCm2: 1450,
  sampleFurMicrosurface(u: number, v: number, viewDotNormal: number = 0.75): JalissaChinFurMicrosurface {
    const x = (Number.isFinite(u) ? u : 0) * 64;
    const y = (Number.isFinite(v) ? v : 0) * 64;
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const h00 = deterministicHash2D(ix, iy);
    const h10 = deterministicHash2D(ix + 1, iy);
    const h01 = deterministicHash2D(ix, iy + 1);
    const h11 = deterministicHash2D(ix + 1, iy + 1);
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const fiberHeight = (h00 * (1 - sx) + h10 * sx) * (1 - sy) + (h01 * (1 - sx) + h11 * sx) * sy;
    const ndv = Math.max(0, Math.min(1, Number.isFinite(viewDotNormal) ? viewDotNormal : 0.75));
    const sheenFactor = Math.pow(1 - ndv, 3.2) * (0.65 + 0.35 * fiberHeight);
    return {
      baseHex: this.baseHex,
      fiberHeight,
      anisotropicRoughness: 0.42 + 0.28 * (1 - fiberHeight),
      sheenFactor
    };
  }
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
/**
 * High-performance Geometry calculations for Jalissa's character model.
 */
export const JALISSA_GEOMETRY = {
  bodyScale: 1.0,
  headOffset: { x: 0, y: -15 },
  eyeSpacing: 14,
  earRadius: 9,
  tiaraPeak: -31
};

// ============================================================================
// Section: Animations/Movement/Acceleration/index.tsx
// ============================================================================
export const accelerationAnimations = {};

// ============================================================================
// Section: Animations/Movement/Basic_Opossum_Gate_Movements/index.tsx
// ============================================================================
export const basicGateMovements = {};

// ============================================================================
// Section: Animations/Movement/Deceleration/index.tsx
// ============================================================================
export const decelerationAnimations = {};

// ============================================================================
// Section: Animations/Movement/Gallop/index.tsx
// ============================================================================
export const gallopAnimations = {};

// ============================================================================
// Section: Animations/Movement/Jump/index.tsx
// ============================================================================
export const jumpAnimations = {};

// ============================================================================
// Section: Animations/Movement/Strafe/Left/index.tsx
// ============================================================================
export const strafeLeftAnimations = {};

// ============================================================================
// Section: Animations/Movement/Strafe/Right/index.tsx
// ============================================================================
export const strafeRightAnimations = {};

// ============================================================================
// Section: Animations/Movement/Strafe/index.tsx
// ============================================================================
export const strafeAnimations = {};

// ============================================================================
// Section: Animations/Movement/Tail_Movement/index.tsx
// ============================================================================
export const tailMovementAnimations = {};

// ============================================================================
// Section: Animations/Movement/Trot/index.tsx
// ============================================================================
export const trotAnimations = {};

// ============================================================================
// Section: Animations/Movement/Walk/Slow/index.tsx
// ============================================================================
export const slowWalkAnimations = {};

// ============================================================================
// Section: Animations/Movement/Walk/index.tsx
// ============================================================================
export const walkAnimations = {};

// ============================================================================
// Section: Animations/Movement/index.tsx
// ============================================================================
export const movementAnimations = {};

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getJalissaPixelationSettings(pixelSize: number) {
  return {
    characterId: "jalissa",
    retroScaleMultiplier: pixelSize > 4 ? 0.94 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.2 : 0.0,
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
/**
 * Draws Jalissa's vector polygon wireframe on Canvas
 */
export function drawJalissaPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  pWidth: number
) {
  ctx.strokeStyle = JALISSA_COLORS.primary;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.62, 21, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(px, py - 15, pWidth * 0.44, 13, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const JALISSA_PARTS = {
    head: "perched_upright (37in width, 35in height)",
    snout: "standard_chin_proportion",
    ears: "warm_yellow_orange_pinkish_inner",
    eyes: "dark-blue",
    nose: "dark-pink",
    neck: "perched_upright",
    body: "warm_yellow_orange (37.5in width, 84in length, 61in shoulder height)",
    fur: "Warm Yellow-Orange coat",
    skin: "Alabaster Off-White (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_dark_pink",
    legs: "four_legged_compact",
    paws: "warm_yellow_pink_pads",
    accessories: []
  };

export const animationParts = JALISSA_PARTS;

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const JALISSA_CHIN_DIMENSIONS = {
  shoulderHeightInches: 61.0,
  shoulderHeightText: "5 feet and 1 inch",
  bodyLengthInches: 84.0, // 7 ft
  bodyWidthInches: 37.5,
  headWidthInches: 36.0,
  headHeightInches: 38.0,
  furryFacePercentage: 0.0,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30
};

export const dimensions = {
  width: 37.5,
  length: 84, // 7 ft
  headWidth: 36,
  headHeight: 38,
  shoulderHeight: "5 feet and 1 inch"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const JALISSA_CHIN_PARTS = {
    head: "perched_upright (37in width, 35in height)",
    snout: "standard_chin_proportion",
    ears: "warm_yellow_orange_pinkish_inner",
    eyes: "dark-blue",
    nose: "dark-pink",
    neck: "perched_upright",
    body: "warm_yellow_orange (37.5in width, 84in length, 61in shoulder height)",
    fur: "Warm Yellow-Orange coat",
    skin: "Alabaster Off-White (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_dark_pink",
    legs: "four_legged_compact",
    paws: "warm_yellow_pink_pads",
    accessories: []
  };

export const JALISSA_CHIN_DESCRIPTION = `Jalissa Chin is a determined, resilient female opossum of the Chin passel. Closely bonded with her sister and sister-in-law Olivia Chin, she is a dedicated Rastafarian who rejects Babylonian norms and commercial exploitation, actively championing peace, anti-terrorism vigilance, agricultural self-reliance, and the preservation of natural wildlife habitats.`;

export const description = JALISSA_CHIN_DESCRIPTION;

export const parts = JALISSA_CHIN_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export interface JalissaChinKinematicsResult {
  readonly froudeNumber: number;
  readonly strideFrequencyHz: number;
  readonly strideLengthMeters: number;
  readonly kineticEnergyJoules: number;
  readonly minTurningRadiusMeters: number;
}

const GRAVITY_M_S2 = 9.80665;

export const JalissaChinGeneralKinematics = {
  characterId: "Jalissa_Chin",
  computeBiomechanics(
    shoulderHeightInches: number,
    massKg: number,
    velocityMetersPerSec: number,
    lateralGripMu: number = 0.78
  ): JalissaChinKinematicsResult {
    const hM = Math.max(0.3, (Number.isFinite(shoulderHeightInches) ? shoulderHeightInches : 60) * 0.0254);
    const m = Math.max(5, Number.isFinite(massKg) ? massKg : 85);
    const v = Math.max(0, Number.isFinite(velocityMetersPerSec) ? velocityMetersPerSec : 0);
    const mu = Math.max(0.15, Math.min(1.5, Number.isFinite(lateralGripMu) ? lateralGripMu : 0.78));
    const froudeNumber = (v * v) / (GRAVITY_M_S2 * hM);
    const strideLengthMeters = hM * (1.15 + 0.55 * Math.sqrt(Math.max(0, froudeNumber)));
    const strideFrequencyHz = strideLengthMeters > 1e-4 ? v / strideLengthMeters : 0;
    const kineticEnergyJoules = 0.5 * m * v * v;
    const minTurningRadiusMeters = (v * v) / (mu * GRAVITY_M_S2);
    return {
      froudeNumber,
      strideFrequencyHz,
      strideLengthMeters,
      kineticEnergyJoules,
      minTurningRadiusMeters
    };
  }
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Jalissa Chin's unique Elegant Chatter sound sequence using the Web Audio API.
 * Pitch and volume are designed mathematically to be exactly halfway between Melissa's and Saffron's.
 */
export function playJalissaElegantChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
) {
  const config = OpossumChatterConfigs[OpossumId.JALISSA_CHIN];
  playCraftedOpossumElegantChatterA(ctx, destination, isRetro, config.pitchOffsetRatio, config.startFreq, config.endFreq);
}

// ============================================================================
// Section: Sounds/Synthesizer/Elegant_Chatter/index.tsx
// ============================================================================
/**
 * Character-Specific Elegant Chatter
 */
export const playElegantChatter = (context: AudioContext, destination: AudioNode, isRetro: boolean = false) => {
  const now = context.currentTime;
  const chirpCount = 6;
  const spacing = 0.08;
  const duration = 0.04;
  const maxVolume = 0.207; // Amplified 15%
  const waveType = isRetro ? "square" : "sawtooth";

  const activeNodes: (OscillatorNode | GainNode)[] = [];
  let maxEndTime = now;

  for (let i = 0; i < chirpCount; i++) {
    const startTime = now + (i * spacing);
    const endTime = startTime + duration;
    if (endTime > maxEndTime) maxEndTime = endTime;

    const subOsc = context.createOscillator();
    const subGain = context.createGain();

    subOsc.type = waveType;
    subOsc.frequency.setValueAtTime(1200, startTime);
    subOsc.frequency.exponentialRampToValueAtTime(400, endTime);

    subGain.gain.setValueAtTime(maxVolume, startTime);
    subGain.gain.exponentialRampToValueAtTime(0.0001, endTime);

    subOsc.connect(subGain);
    subGain.connect(destination);

    subOsc.start(startTime);
    subOsc.stop(endTime);

    activeNodes.push(subOsc, subGain);
  }

  return { nodes: activeNodes, endTime: maxEndTime };
};

// ============================================================================
// Section: Sounds/Synthesizer/Movement/Jump/index.tsx
// ============================================================================
/**
 * Character-Specific Jump Sound
 */
export const playJump = (context: AudioContext, destination: AudioNode) => {
  const now = context.currentTime;
  const osc = context.createOscillator();
  const gain = context.createGain();

  osc.connect(gain);
  gain.connect(destination);

  osc.type = "sine";
  osc.frequency.setValueAtTime(180, now);
  osc.frequency.exponentialRampToValueAtTime(360, now + 0.3);
  
  gain.gain.setValueAtTime(0.26335, now); // Amplified 15%
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.32);
  
  const endTime = now + 0.35;
  osc.start(now);
  osc.stop(endTime);

  return { nodes: [osc, gain], endTime };
};

// ============================================================================
// Section: Sounds/Synthesizer/Movement/Land/index.tsx
// ============================================================================
/**
 * Character-Specific Landing Sound
 */
export const playLand = (context: AudioContext, destination: AudioNode) => {
  const now = context.currentTime;
  const osc = context.createOscillator();
  const gain = context.createGain();

  osc.connect(gain);
  gain.connect(destination);

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.linearRampToValueAtTime(30, now + 0.4);
  
  gain.gain.setValueAtTime(0.315, now); // Amplified 5%
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
  
  const endTime = now + 0.5;
  osc.start(now);
  osc.stop(endTime);

  return { nodes: [osc, gain], endTime };
};

// ============================================================================
// Section: Sounds/Synthesizer/Movement/index.tsx
// ============================================================================
export const movementSounds = {};

// ============================================================================
// Section: Sounds/Synthesizer/index.tsx
// ============================================================================
export const synthesizer = {
  "version": "1.0.0",
  "type": "Movement-Based Synthesis"
};

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
/**
 * ============================================================================
 * JALISSA CHIN - UNIT III: ACOUSTICS & PROCEDURAL VOCAL SYNTHESIS
 * ============================================================================
 * Acoustic frequency profile, biquad filter filter-coefficient generator,
 * and harmonic resonance equations for Jalissa Chin's vocal chatter and harmonic SFX.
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

export const JALISSA_CHIN_ACOUSTICS: AcousticVocalProfile = {
  characterName: "Jalissa Chin",
  fundamentalFrequencyHz: 320.0,
  harmonicFormantsHz: [640.0, 960.0, 1600.0, 2560.0],
  resonanceQ: 5.6,
  maxAmplitudeDb: -3.1,
  vocalPasselSignature: "Elegant Vocal Chatter & Sharp Harmonic SFX"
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
  const base = JALISSA_CHIN_ACOUSTICS.fundamentalFrequencyHz;
  return base + Math.sin(timeSeconds * sweepRateHzSec * 2.0 * Math.PI) * 78.0;
}

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * JALISSA CHIN - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Rigorous computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Jalissa Chin.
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

export const JALISSA_CHIN_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1159.0,
  legLengthMeters: 0.7747,
  nominalStrideFrequencyHz: 1.52,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 35500.0,
  suspensionDampingConstantC: 3950.0,
  supportPolygonHalfWidthM: 0.47625,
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
  massKg: number = JALISSA_CHIN_KINEMATIC_CONSTANTS.massKg,
  k: number = JALISSA_CHIN_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = JALISSA_CHIN_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function evaluateJalissaChinGaitState(timeSeconds: number, velocityMs: number): GaitPhaseState {
  const freq = JALISSA_CHIN_KINEMATIC_CONSTANTS.nominalStrideFrequencyHz;
  const strideFraction = (timeSeconds * freq) % 1.0;
  const beta = JALISSA_CHIN_KINEMATIC_CONSTANTS.dutyFactor;

  const leftForeContact = strideFraction < beta;
  const rightForeContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const leftHindContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const rightHindContact = strideFraction < beta;

  const g = 9.80665;
  const baseForce = JALISSA_CHIN_KINEMATIC_CONSTANTS.massKg * g;
  const oscillation = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 180.0 * (velocityMs + 0.5);
  const verticalGroundReactionForceN = Math.max(0.0, baseForce + oscillation);

  const zmpX = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 0.04;
  const zmpZ = Math.cos(timeSeconds * freq * 2.0 * Math.PI) * 0.08;

  const dynamicStabilityMargin = JALISSA_CHIN_KINEMATIC_CONSTANTS.supportPolygonHalfWidthM - Math.abs(zmpX);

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
 * JALISSA CHIN - UNIT IV: GEOMETRY & PARAMETRIC MESH CURVATURE
 * ============================================================================
 * Cubic Bézier spine curves, Frenet-Serret frame calculations, surface curvature
 * equations, and toroidal lattice generators for Jalissa Chin.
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

export function getJalissaChinTailControlPoints(): Vector2D[] {
  return [
    { x: 0.0, y: 0.0 },
    { x: 11.0, y: 15.0 },
    { x: 23.0, y: -5.0 },
    { x: 31.0, y: 13.0 }
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * JALISSA CHIN - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Jalissa Chin.
 *
 * Physical Dimensions:
 * - Shoulder Height: 5 feet 1 inch (61.0 inches / 154.94 cm)
 * - Body Width: 37.5 inches (95.25 cm)
 * - Body Length (excluding head/tail): 84.0 inches (213.36 cm)
 * - Full Body Length (with head & tail): 123.2 inches (312.93 cm)
 * - Tail Length: 25.2 inches (64.01 cm)
 * - Head Width: 36.0 inches (91.44 cm)
 * - Head Height: 38.0 inches (96.52 cm)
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
const b = (37.5 * 0.0254) / 2;

// half-width ~ 0.47625 m
const c = (61.0 * 0.0254) / 2;

// half-height ~ 0.7747 m

const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 1.637 m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// ~ 1159 kg

const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const JALISSA_CHIN_MORPHOMETRICS: MorphometricProfile = {
  name: "Jalissa Chin",
  id: "jalissa_chin",
  shoulderHeightInches: 61.0,
  bodyWidthInches: 37.5,
  bodyLengthInches: 84.0,
  fullBodyLengthInches: 123.2,
  headWidthInches: 36.0,
  headHeightInches: 38.0,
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
 * JALISSA CHIN - UNIT V: LORE, ETHOS & ECOSYSTEM HARMONY
 * ============================================================================
 * Cultural background, Rastafari livity, ecological principles, and sanctuary
 * navigation guidelines for Jalissa Chin.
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

export const JALISSA_CHIN_LORE: LoreProfile = {
  characterName: "Jalissa Chin",
  passel: "Chin Passel",
  vocation: "Anti-Terrorism Advocate, Agricultural Self-Reliance Specialist, Habitat Protector",
  philosophy: "Advocating for peace, vigilance against exploitation, agricultural self-reliance, and the pure preservation of wildlife habitats.",
  habitat: {
    biome: "Highland Sanctuaries and Agricultural Grove Edges",
    altitudeRangeMeters: "250m - 1300m",
    temperatureCelsius: { min: 11, max: 28 },
    foragingPreferences: ["Root Vegetables", "Wild Berries", "Organic Grains", "Fresh Spring Water"]
  },
  sanctuaryGuidingRules: [
    "Stand firm against all forms of exploitation, violence, and terrorism.",
    "Cultivate agricultural self-reliance and sustainable organic food growth.",
    "Navigate terrain with rapid agility and unwavering firm footing.",
    "Protect natural habitats and sanctuary borders with steadfast vigilance."
  ]
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface JalissaChinUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof JALISSA_CHIN_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateJalissaChinGaitState;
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
    tailControlPoints: typeof getJalissaChinTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const JALISSA_CHIN_UNITS: JalissaChinUnitsPackage = {
  UnitI_Morphometrics: JALISSA_CHIN_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: JALISSA_CHIN_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateJalissaChinGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: JALISSA_CHIN_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    torsoDiamondLattice: generateTorsoDiamondLattice,
    tailControlPoints: getJalissaChinTailControlPoints
  },
  UnitV_Lore: JALISSA_CHIN_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const JalissaChinOpossum = {
  draw3D: drawJalissa3D,
  draw2D: drawJalissa2D,
  getPixelationSettings: getJalissaPixelationSettings,
  drawPolygons: drawJalissaPolygons,
  playChatter: playJalissaElegantChatter,
  units: JALISSA_CHIN_UNITS,
  metadata: {
    themeColor: "#ff9933",
    textColor: "text-orange-100",
    particleColor: "rgba(255, 153, 51, 0.5)",
  }
};

