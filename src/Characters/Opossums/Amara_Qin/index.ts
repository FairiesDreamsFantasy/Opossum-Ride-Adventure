/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Amara_Qin — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 40 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const AMARA_COLORS = {
  primary: "#ffffff",
  secondary: "#f3f4f6",
  accent: "#e5e7eb",
  tail: "#ffc0cb",
  earsOuter: "#ffffff",
  earsInner: "#ffb6c1",
  head: "#ffffff",
  eyes: "#3b82f6",
  nose: "#ffb6c1"
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
/**
 * Renders Amara Qin's 2-D Blueprint model on Canvas
 */
export function drawAmara2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  character: OpossumCharacter
) {
  // Amara Qin has custom white body flat representation
  ctx.fillStyle = AMARA_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 15, 25, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
/**
 * Renders Amara Qin's 3-D Perspective Model on Canvas
 */
export function drawAmara3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  width: number,
  height: number,
  character: OpossumCharacter
) {
  const pWidth = 40; // Scaled representation based on 36 inches width

  // Pink flexible/winding tail
  ctx.strokeStyle = AMARA_COLORS.tail;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(px, py + 12);
  ctx.bezierCurveTo(px - 20, py + 30, px - 35, py + 10, px - 45, py + 25);
  ctx.stroke();

  // Majestic White Body
  ctx.fillStyle = AMARA_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.6, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark border around majestic body to keep high contrast visibility on bright backgrounds
  ctx.strokeStyle = AMARA_COLORS.accent;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.6, 22, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Ears (Now matches primary fur color)
  ctx.fillStyle = AMARA_COLORS.earsOuter;
  ctx.beginPath();
  ctx.arc(px - 14, py - 18, 9, 0, Math.PI * 2);
  ctx.arc(px + 14, py - 18, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = AMARA_COLORS.earsInner; // Pink inner ears
  ctx.beginPath();
  ctx.arc(px - 14, py - 18, 6, 0, Math.PI * 2);
  ctx.arc(px + 14, py - 18, 6, 0, Math.PI * 2);
  ctx.fill();

  // Head extension - elegant head perched gracefully on top of her neck
  ctx.fillStyle = AMARA_COLORS.head;
  ctx.beginPath();
  ctx.ellipse(px, py - 15, pWidth * 0.42, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Beautiful blue eyes
  ctx.fillStyle = AMARA_COLORS.eyes;
  ctx.beginPath();
  ctx.arc(px - 8, py - 17, 3, 0, Math.PI * 2);
  ctx.arc(px + 8, py - 17, 3, 0, Math.PI * 2);
  ctx.fill();

  // Nose (Pink tip, no nostrils)
  ctx.fillStyle = AMARA_COLORS.nose;
  ctx.beginPath();
  ctx.arc(px, py - 20, 5, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export interface AmaraQinPatternSample {
  readonly baseHex: string;
  readonly spotIntensity: number;
  readonly stripePhase: number;
  readonly phyllotaxisAngleRad: number;
}

const GOLDEN_ANGLE_RAD = Math.PI * (3 - Math.sqrt(5));

export const AmaraQinPatternPalette = {
  characterId: "Amara_Qin",
  primaryHex: typeof (AMARA_COLORS as { primary?: unknown }).primary === "string" ? ((AMARA_COLORS as { primary: string }).primary) : '#a8a29e',
  secondaryHex: typeof (AMARA_COLORS as { secondary?: unknown }).secondary === "string" ? ((AMARA_COLORS as { secondary: string }).secondary) : '#ffffff',
  accentHex: typeof (AMARA_COLORS as { accent?: unknown }).accent === "string" ? ((AMARA_COLORS as { accent: string }).accent) : '#ec4899',
  goldenAngleRad: GOLDEN_ANGLE_RAD,
  sampleCoatPattern(u: number, v: number, seedIndex: number = 1): AmaraQinPatternSample {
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
export interface AmaraQinFurMicrosurface {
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

export const AmaraQinTexturePalette = {
  characterId: "Amara_Qin",
  baseHex: typeof (AMARA_COLORS as { primary?: unknown }).primary === "string" ? ((AMARA_COLORS as { primary: string }).primary) : '#a8a29e',
  strandDensityPerCm2: 1450,
  sampleFurMicrosurface(u: number, v: number, viewDotNormal: number = 0.75): AmaraQinFurMicrosurface {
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
 * High-performance Geometry calculations for Amara's character model.
 */
export const AMARA_GEOMETRY = {
  bodyScale: 1.0,
  headOffset: { x: 0, y: -15 },
  eyeSpacing: 16,
  earRadius: 9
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
// Section: Animations/Parts/Body/Legs/Back_Left/index.tsx
// ============================================================================
export interface LimbIKSolution {
  readonly hipAngleRad: number;
  readonly kneeAngleRad: number;
  readonly reachable: boolean;
}

export function solveCharactersOpossumsAmaraQinAnimationsPartsBodyLegsBackLeftIK(
  targetX: number,
  targetY: number,
  upperLength: number = 0.48,
  lowerLength: number = 0.44
): LimbIKSolution {
  const l1 = Math.max(0.05, upperLength);
  const l2 = Math.max(0.05, lowerLength);
  const rawDist = Math.hypot(targetX, targetY);
  const maxReach = l1 + l2 - 1e-4;
  const minReach = Math.abs(l1 - l2) + 1e-4;
  const clampedDist = Math.max(minReach, Math.min(maxReach, rawDist));
  const cosKnee = (l1 * l1 + l2 * l2 - clampedDist * clampedDist) / (2 * l1 * l2);
  const kneeAngleRad = Math.PI - Math.acos(Math.max(-1, Math.min(1, cosKnee)));
  const cosAlpha = (l1 * l1 + clampedDist * clampedDist - l2 * l2) / (2 * l1 * clampedDist);
  const hipAngleRad = Math.atan2(targetY, targetX) - Math.acos(Math.max(-1, Math.min(1, cosAlpha)));
  return {
    hipAngleRad,
    kneeAngleRad,
    reachable: rawDist <= maxReach && rawDist >= minReach
  };
}

// ============================================================================
// Section: Animations/Parts/Body/Legs/index.tsx
// ============================================================================
export function solveCharactersOpossumsAmaraQinAnimationsPartsBodyLegsIK(
  targetX: number,
  targetY: number,
  upperLength: number = 0.48,
  lowerLength: number = 0.44
): LimbIKSolution {
  const l1 = Math.max(0.05, upperLength);
  const l2 = Math.max(0.05, lowerLength);
  const rawDist = Math.hypot(targetX, targetY);
  const maxReach = l1 + l2 - 1e-4;
  const minReach = Math.abs(l1 - l2) + 1e-4;
  const clampedDist = Math.max(minReach, Math.min(maxReach, rawDist));
  const cosKnee = (l1 * l1 + l2 * l2 - clampedDist * clampedDist) / (2 * l1 * l2);
  const kneeAngleRad = Math.PI - Math.acos(Math.max(-1, Math.min(1, cosKnee)));
  const cosAlpha = (l1 * l1 + clampedDist * clampedDist - l2 * l2) / (2 * l1 * clampedDist);
  const hipAngleRad = Math.atan2(targetY, targetX) - Math.acos(Math.max(-1, Math.min(1, cosAlpha)));
  return {
    hipAngleRad,
    kneeAngleRad,
    reachable: rawDist <= maxReach && rawDist >= minReach
  };
}

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getAmaraPixelationSettings(pixelSize: number) {
  return {
    characterId: "amara",
    retroScaleMultiplier: pixelSize > 4 ? 0.9 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.1 : 0.0,
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
/**
 * Draws Amara's vector polygon wireframe on Canvas
 */
export function drawAmaraPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  pWidth: number
) {
  ctx.strokeStyle = AMARA_COLORS.primary;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.6, 22, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(px, py - 15, pWidth * 0.42, 14, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const AMARA_PARTS = {
    head: "perched_upright (36in width, 35in height)",
    snout: "standard_qin_proportion",
    ears: "pristine_white_pink_inner",
    eyes: "clear_blue",
    nose: "pink",
    neck: "perched_upright",
    body: "pristine_white (36in width, 82in length, 63in shoulder height)",
    fur: "Pristine White coat",
    skin: "Pure White (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_pink",
    legs: "four_legged_standard",
    paws: "white_pink_pads",
    accessories: []
  };

export const animationParts = AMARA_PARTS;

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const AMARA_QIN_DIMENSIONS = {
  shoulderHeightInches: 63.0,
  shoulderHeightText: "5 feet and 3 inches",
  bodyLengthInches: 82.0, // 6 ft 10 in
  bodyWidthInches: 36.0,
  headWidthInches: 36.0,
  headHeightInches: 38.0,
  furryFacePercentage: 0.0,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30
};

export const dimensions = {
  width: 36,
  length: 82, // 6 ft 10 in
  headWidth: 36,
  headHeight: 38,
  shoulderHeight: "5 feet and 3 inches"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const AMARA_QIN_PARTS = {
    head: "perched_upright (36in width, 35in height)",
    snout: "standard_qin_proportion",
    ears: "pristine_white_pink_inner",
    eyes: "clear_blue",
    nose: "pink",
    neck: "perched_upright",
    body: "pristine_white (36in width, 82in length, 63in shoulder height)",
    fur: "Pristine White coat",
    skin: "Pure White (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_pink",
    legs: "four_legged_standard",
    paws: "white_pink_pads",
    accessories: []
  };

export const AMARA_QIN_DESCRIPTION = `Amara Qin is a graceful female opossum of the Qin passel. Sister of Tiana Qin, she shares a deep dedication to Rastafari culture, economic autonomy, and living free of Babylonian institutions. As an accomplished acoustic analyst and natural musician, Amara uses her acute hearing and spatial instincts to guide riders safely through quiet groves, echoey corridors, and winding terrain.`;

export const description = AMARA_QIN_DESCRIPTION;

export const parts = AMARA_QIN_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export interface AmaraQinKinematicsResult {
  readonly froudeNumber: number;
  readonly strideFrequencyHz: number;
  readonly strideLengthMeters: number;
  readonly kineticEnergyJoules: number;
  readonly minTurningRadiusMeters: number;
}

const GRAVITY_M_S2 = 9.80665;

export const AmaraQinGeneralKinematics = {
  characterId: "Amara_Qin",
  computeBiomechanics(
    shoulderHeightInches: number,
    massKg: number,
    velocityMetersPerSec: number,
    lateralGripMu: number = 0.78
  ): AmaraQinKinematicsResult {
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
 * Triggers Amara Qin's unique majestic Elegant Chatter sound sequence using the Web Audio API.
 * High-speed, clear, and bright chirrups reflecting her white-furred majestic presence.
 */
export function playAmaraElegantChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
) {
  const config = OpossumChatterConfigs[OpossumId.AMARA_QIN];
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
 * AMARA QIN - UNIT III: ACOUSTICS & VOCALIZATION SYNTHESIS
 * ============================================================================
 * Biomechanical acoustics, formant frequency modeling (F0-F4), biquad filter
 * transfer functions, and Web Audio DSP parameters for Amara Qin's chatter.
 *
 * Vocal Profile:
 * - Fundamental Frequency Range (F0): 500.0 Hz - 1400.0 Hz (0% shift relative to Amara baseline)
 * - Start Frequency: 1400.0 Hz
 * - End Frequency: 500.0 Hz
 * - Chirp Count: 6 chirps per elegant chatter burst
 * - Inter-chirp Spacing: 80 ms (0.08 s)
 * - Chirp Duration: 40 ms (0.04 s)
 * - Peak Amplitude Volume: 0.200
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
    F0: FormantBand; // Fundamental pitch trajectory
    F1: FormantBand; // First pharyngeal formant
    F2: FormantBand; // Second oral cavity formant
    F3: FormantBand; // Third nasal/dental formant
    F4: FormantBand; // Fourth cranial resonance formant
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

/**
 * Computes digital biquad bandpass filter coefficients (constant 0 dB peak gain)
 * given center frequency (fc), quality factor (Q), and sampling frequency (fs).
 * H(s) = ( (w0/Q)*s ) / ( s^2 + (w0/Q)*s + w0^2 )
 */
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

/**
 * Evaluates exponential downward chirp frequency sweep:
 * f(t) = f_start * (f_end / f_start)^(t / duration)
 */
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

/**
 * Amara Qin's calibrated acoustic vocalization profile.
 */
export const AMARA_QIN_ACOUSTICS: AcousticVocalProfile = {
  name: "Amara Qin",
  id: "amara_qin",
  pitchOffsetRatio: 0.000000000000,
  startFrequencyHz: 1400.0,
  endFrequencyHz: 500.0,
  chirpCount: 6,
  chirpDurationSeconds: 0.040,
  chirpSpacingSeconds: 0.080,
  peakGain: 0.200,
  carrierWaveform: "sawtooth",
  formants: {
    F0: {
      frequencyHz: 500.0,
      bandwidthHz: 50.0,
      gainDb: 0.0,
      qFactor: 500.0 / 50.0
    },
    F1: {
      frequencyHz: 820.0,
      bandwidthHz: 85.0,
      gainDb: -3.0,
      qFactor: 820.0 / 85.0
    },
    F2: {
      frequencyHz: 1800.0,
      bandwidthHz: 125.0,
      gainDb: -5.5,
      qFactor: 1800.0 / 125.0
    },
    F3: {
      frequencyHz: 2850.0,
      bandwidthHz: 190.0,
      gainDb: -10.5,
      qFactor: 2850.0 / 190.0
    },
    F4: {
      frequencyHz: 4000.0,
      bandwidthHz: 260.0,
      gainDb: -16.0,
      qFactor: 4000.0 / 260.0
    }
  }
};

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * AMARA QIN - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Rigorous computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Amara Qin.
 */

export interface LimbSuspensionState {
  displacement: number; // Vertical deflection from rest (meters)
  velocity: number;     // Vertical velocity of deflection (m/s)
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

export const AMARA_QIN_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1118.0,
  legLengthMeters: 0.8001,
  nominalStrideFrequencyHz: 1.50,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 35000.0,
  suspensionDampingConstantC: 3900.0,
  supportPolygonHalfWidthM: 0.4572,
  supportPolygonHalfLengthM: 1.0414
};

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.8001): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = AMARA_QIN_KINEMATIC_CONSTANTS.massKg,
  k: number = AMARA_QIN_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = AMARA_QIN_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function evaluateAmaraQinGaitState(timeSeconds: number, velocityMs: number): GaitPhaseState {
  const freq = AMARA_QIN_KINEMATIC_CONSTANTS.nominalStrideFrequencyHz;
  const strideFraction = (timeSeconds * freq) % 1.0;
  const beta = AMARA_QIN_KINEMATIC_CONSTANTS.dutyFactor;

  const leftForeContact = strideFraction < beta;
  const rightForeContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const leftHindContact = (strideFraction >= 0.5) && (strideFraction < (0.5 + beta) % 1.0);
  const rightHindContact = strideFraction < beta;

  const g = 9.80665;
  const baseForce = AMARA_QIN_KINEMATIC_CONSTANTS.massKg * g;
  const oscillation = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 180.0 * (velocityMs + 0.5);
  const verticalGroundReactionForceN = Math.max(0.0, baseForce + oscillation);

  const zmpX = Math.sin(timeSeconds * freq * 2.0 * Math.PI) * 0.04;
  const zmpZ = Math.cos(timeSeconds * freq * 2.0 * Math.PI) * 0.08;

  const dynamicStabilityMargin = AMARA_QIN_KINEMATIC_CONSTANTS.supportPolygonHalfWidthM - Math.abs(zmpX);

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
 * AMARA QIN - UNIT IV: GEOMETRY & PARAMETRIC MESH CURVATURE
 * ============================================================================
 * Cubic Bézier spine curves, Frenet-Serret frame calculations, surface curvature
 * equations, and toroidal lattice generators for Amara Qin.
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

export function getAmaraQinTailControlPoints(): Vector2D[] {
  return [
    { x: 0.0, y: 0.0 },
    { x: 10.0, y: 15.0 },
    { x: 22.0, y: -5.0 },
    { x: 30.0, y: 12.0 }
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * AMARA QIN - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Amara Qin.
 *
 * Physical Dimensions:
 * - Shoulder Height: 5 feet 3 inches (63.0 inches / 160.02 cm)
 * - Body Width: 36.0 inches (91.44 cm)
 * - Body Length (excluding head/tail): 82.0 inches (208.28 cm)
 * - Full Body Length (with head & tail): 120.6 inches (306.32 cm)
 * - Tail Length: 24.6 inches (62.48 cm)
 * - Head Width: 36.0 inches (91.44 cm)
 * - Head Height: 38.0 inches (96.52 cm)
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
const a = (82.0 * 0.0254) / 2;

// half-length ~ 1.0414 m
const b = (36.0 * 0.0254) / 2;

// half-width ~ 0.4572 m
const c = (63.0 * 0.0254) / 2;

// half-height ~ 0.8001 m

// 2. Tri-axial ellipsoid volumetric displacement integral: V = (4/3) * pi * a * b * c
const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 1.578 m^3

// 3. Tissue density constant: rho ~ 1042 kg/m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// Form factor correction (~ 1118 kg)

// 4. Moment of inertia tensor for tri-axial solid ellipsoid:
const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const AMARA_QIN_MORPHOMETRICS: MorphometricProfile = {
  name: "Amara Qin",
  id: "amara_qin",
  shoulderHeightInches: 63.0,
  bodyWidthInches: 36.0,
  bodyLengthInches: 82.0,
  fullBodyLengthInches: 120.6,
  headWidthInches: 36.0,
  headHeightInches: 38.0,
  tailLengthInches: 24.6,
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
 * AMARA QIN - UNIT V: LORE, LINEAGE & ECOSYSTEM TAXONOMY
 * ============================================================================
 * Comprehensive anthropological lore, sovereign Babylon-Free declarations,
 * passel kinship matrices, and ecological sanctuary roles for Amara Qin.
 */

export interface QinPasselKinshipNode {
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
  kinshipNetwork: QinPasselKinshipNode[];
  vocation: string[];
  ecologicalSanctuaryBiome: string;
  ethicalPrinciples: string[];
  riderBondingProtocol: string;
  historicalRecord: string;
}

export const AMARA_QIN_LORE: LoreProfile = {
  title: "Empress of the Bamboo Ridges",
  fullName: "Amara Qin",
  passelAffiliation: "Qin Passel",
  sovereigntyStatus: "Babylon-Free Sovereign Mount",
  kinshipNetwork: [
    {
      name: "Tiana Qin",
      relation: "Sister",
      passelRole: "High-Altitude Navigator & Passel Historian",
      shoulderHeightInches: 70.0
    },
    {
      name: "Melvin Qin",
      relation: "Brother",
      passelRole: "Compact Steed, Shinto Scholar & Procedural Sound Specialist",
      shoulderHeightInches: 42.0
    }
  ],
  vocation: [
    "High-Altitude Alpine Patrol",
    "Ancient Ridge Sanctuary Guardian",
    "Equilibrium Kinetic Steed"
  ],
  ecologicalSanctuaryBiome: "Subalpine Bamboo Ridges & Mist-Shrouded Granite Pinnacles",
  ethicalPrinciples: [
    "Strict Adherence to Babylon-Free Craftsmanship: Complete refusal of planned obsolescence, telemetry tracking, and resource exploitation.",
    "Harmonious Passel Lineage: Preserving the ancient heritage and biological dignity of the Qin family.",
    "Precision Mechanics: Every stride and vocalization follows exact mathematical and scientific laws."
  ],
  riderBondingProtocol:
    "Mounting Amara Qin requires mutual respect and calm composure. Her regal posture and deep brown coat convey quiet strength, and riders must synchronize with her precise stride cadence.",
  historicalRecord:
    "Amara Qin stands as a cornerstone of the Qin passel sisterhood. Born on the misty granite slopes of the bamboo sanctuaries, she mastered alpine navigation at an early age. Revered for her grace, wisdom, and steadfast dedication to non-exploitation, Amara continues to champion passel sovereignty across all sanctuary realms."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface AmaraQinUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof AMARA_QIN_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateAmaraQinGaitState;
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
    tailControlPoints: typeof getAmaraQinTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const AMARA_QIN_UNITS: AmaraQinUnitsPackage = {
  UnitI_Morphometrics: AMARA_QIN_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: AMARA_QIN_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateAmaraQinGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: AMARA_QIN_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    torsoDiamondLattice: generateTorsoDiamondLattice,
    tailControlPoints: getAmaraQinTailControlPoints
  },
  UnitV_Lore: AMARA_QIN_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const AmaraQinOpossum = {
  draw3D: drawAmara3D,
  draw2D: drawAmara2D,
  getPixelationSettings: getAmaraPixelationSettings,
  drawPolygons: drawAmaraPolygons,
  playChatter: playAmaraElegantChatter,
  units: AMARA_QIN_UNITS,
  metadata: {
    themeColor: "#ffffff",
    textColor: "text-slate-100",
    particleColor: "rgba(255, 255, 255, 0.6)",
  }
};

