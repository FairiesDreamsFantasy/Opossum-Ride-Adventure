/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Saffron_Rose — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 38 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { drawEarPolkaDotPattern } from "../../../System/Utilities/Drawing_Utils";
import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const SAFFRON_COLORS = {
  primary: "#ff5f1f",
  secondary: "#c03a00",
  accent: "#ff1493",
  tail: "#ffd700",
  tailSpiral: "#ff69b4",
  earsOuter: "#ff5f1f",
  earsInner: "#ff1493",
  head: "#ff5f1f",
  hair: "#d946ef",
  face: "#f5deb3",
  eyes: "#22c55e",
  nose: "#ff5f1f",
  necklace: "#10b981",
  heart: "#f43f5e"
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
/**
 * Renders Saffron Rose's 2-D Blueprint model on Canvas
 */
export function drawSaffron2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  character: OpossumCharacter
) {
  // Saffron Rose has custom Red-Orange body flat representation
  ctx.fillStyle = SAFFRON_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 17, 28, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
/**
 * Renders Saffron Rose's 3-D Perspective Model on Canvas.
 * Mathematically precise and scientific implementation.
 */
export function drawSaffron3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  width: number,
  height: number,
  character: OpossumCharacter
) {
  const pWidth = 48; // Saffron Rose scaled body width
  
  ctx.save();

  // 1. Draw Gold Tail with Pink Wrap-around Spiral Pattern
  ctx.strokeStyle = SAFFRON_COLORS.tail;
  ctx.lineWidth = 5.5;
  ctx.lineCap = "round";
  
  const tailStartX = px;
  const tailStartY = py + 14;
  const cp1x = px - 24;
  const cp1y = py + 34;
  const cp2x = px - 40;
  const cp2y = py + 12;
  const endX = px - 52;
  const endY = py + 28;

  ctx.beginPath();
  ctx.moveTo(tailStartX, tailStartY);
  ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
  ctx.stroke();

  ctx.strokeStyle = SAFFRON_COLORS.tailSpiral;
  ctx.lineWidth = 4.0;
  
  function getBezierPoint(t: number): { x: number; y: number } {
    const x = (1-t)*(1-t)*(1-t)*tailStartX + 3*(1-t)*(1-t)*t*cp1x + 3*(1-t)*t*t*cp2x + t*t*t*endX;
    const y = (1-t)*(1-t)*(1-t)*tailStartY + 3*(1-t)*(1-t)*t*cp1y + 3*(1-t)*t*t*cp2y + t*t*t*endY;
    return { x, y };
  }

  for (let t = 0.1; t < 0.95; t += 0.15) {
    const pt = getBezierPoint(t);
    const ptNext = getBezierPoint(t + 0.05);
    ctx.beginPath();
    ctx.moveTo(pt.x - 3, pt.y - 2);
    ctx.lineTo(ptNext.x + 3, ptNext.y + 2);
    ctx.stroke();
  }

  // 2. Body
  ctx.fillStyle = SAFFRON_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.65, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = SAFFRON_COLORS.secondary;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 3. Neck & Chest area
  ctx.fillStyle = SAFFRON_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(px, py - 12, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = SAFFRON_COLORS.necklace;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(px, py - 11, 13, 0.15 * Math.PI, 0.85 * Math.PI, false);
  ctx.stroke();

  ctx.fillStyle = SAFFRON_COLORS.heart;
  const hx = px;
  const hy = py + 2;
  ctx.beginPath();
  ctx.moveTo(hx, hy);
  ctx.bezierCurveTo(hx - 5, hy - 4, hx - 8, hy + 2, hx, hy + 8);
  ctx.bezierCurveTo(hx + 8, hy + 2, hx + 5, hy - 4, hx, hy);
  ctx.fill();

  // 4. Hair
  ctx.fillStyle = SAFFRON_COLORS.head;
  ctx.beginPath();
  ctx.ellipse(px, py - 27, 24, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = SAFFRON_COLORS.hair;
  ctx.beginPath();
  ctx.moveTo(px - 18, py - 28);
  ctx.bezierCurveTo(px - 28, py - 12, px - 28, py + 8, px - 24, py + 15);
  ctx.bezierCurveTo(px - 18, py + 8, px - 20, py - 12, px - 18, py - 28);
  ctx.moveTo(px + 18, py - 28);
  ctx.bezierCurveTo(px + 28, py - 12, px + 28, py + 8, px + 24, py + 15);
  ctx.bezierCurveTo(px + 18, py + 8, px + 20, py - 12, px + 18, py - 28);
  ctx.fill();

  // 5. Tan Face
  ctx.fillStyle = SAFFRON_COLORS.face;
  ctx.beginPath();
  ctx.ellipse(px, py - 22, 20, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = SAFFRON_COLORS.face;
  ctx.beginPath();
  ctx.ellipse(px, py - 18, 11, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = SAFFRON_COLORS.head;
  ctx.beginPath();
  ctx.moveTo(px - 16, py - 30);
  ctx.quadraticCurveTo(px, py - 24, px + 16, py - 30);
  ctx.quadraticCurveTo(px, py - 33, px - 16, py - 30);
  ctx.fill();

  // 6. Ears
  ctx.fillStyle = SAFFRON_COLORS.earsOuter;
  ctx.beginPath();
  ctx.arc(px - 17, py - 31, 8, 0, Math.PI * 2);
  ctx.arc(px + 17, py - 31, 8, 0, Math.PI * 2);
  ctx.fill();

  // Apply neon saffron polka dots to outer ears
  drawEarPolkaDotPattern(ctx, px - 17, py - 31, 8);
  drawEarPolkaDotPattern(ctx, px + 17, py - 31, 8);

  ctx.fillStyle = SAFFRON_COLORS.earsInner;
  ctx.beginPath();
  ctx.arc(px - 17, py - 31, 5, 0, Math.PI * 2);
  ctx.arc(px + 17, py - 31, 5, 0, Math.PI * 2);
  ctx.fill();

  // 7. Green Eyes
  ctx.fillStyle = SAFFRON_COLORS.eyes;
  ctx.beginPath();
  ctx.arc(px - 8, py - 23, 4, 0, Math.PI * 2);
  ctx.arc(px + 8, py - 23, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(px - 9.5, py - 24.5, 1.2, 0, Math.PI * 2);
  ctx.arc(px + 6.5, py - 24.5, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // 8. Nose
  ctx.fillStyle = SAFFRON_COLORS.nose;
  ctx.beginPath();
  ctx.arc(px, py - 15, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export interface SaffronRosePatternSample {
  readonly baseHex: string;
  readonly spotIntensity: number;
  readonly stripePhase: number;
  readonly phyllotaxisAngleRad: number;
}

const GOLDEN_ANGLE_RAD = Math.PI * (3 - Math.sqrt(5));

export const SaffronRosePatternPalette = {
  characterId: "Saffron_Rose",
  primaryHex: typeof (SAFFRON_COLORS as { primary?: unknown }).primary === "string" ? ((SAFFRON_COLORS as { primary: string }).primary) : '#a8a29e',
  secondaryHex: typeof (SAFFRON_COLORS as { secondary?: unknown }).secondary === "string" ? ((SAFFRON_COLORS as { secondary: string }).secondary) : '#ffffff',
  accentHex: typeof (SAFFRON_COLORS as { accent?: unknown }).accent === "string" ? ((SAFFRON_COLORS as { accent: string }).accent) : '#ec4899',
  goldenAngleRad: GOLDEN_ANGLE_RAD,
  sampleCoatPattern(u: number, v: number, seedIndex: number = 1): SaffronRosePatternSample {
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
export interface SaffronRoseFurMicrosurface {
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

export const SaffronRoseTexturePalette = {
  characterId: "Saffron_Rose",
  baseHex: typeof (SAFFRON_COLORS as { primary?: unknown }).primary === "string" ? ((SAFFRON_COLORS as { primary: string }).primary) : '#a8a29e',
  strandDensityPerCm2: 1450,
  sampleFurMicrosurface(u: number, v: number, viewDotNormal: number = 0.75): SaffronRoseFurMicrosurface {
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
 * High-performance Geometry calculations for Saffron's character model.
 */
export const SAFFRON_GEOMETRY = {
  bodyScale: 1.5,
  headOffset: { x: 0, y: -22 },
  eyeSpacing: 16,
  earRadius: 8,
  hairLength: 43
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
export function getSaffronPixelationSettings(pixelSize: number) {
  return {
    characterId: "saffron",
    retroScaleMultiplier: pixelSize > 4 ? 0.96 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.3 : 0.0,
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
/**
 * Draws Saffron's vector polygon wireframe on Canvas
 */
export function drawSaffronPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  pWidth: number
) {
  ctx.strokeStyle = SAFFRON_COLORS.primary;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.65, 26, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(px, py - 27, 24, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const SAFFRON_PARTS = {
    head: "perched_upright (47.5in width, 46in height)",
    snout: "standard_rose_proportion",
    ears: "dark_pink_inner_red_orange_outer",
    eyes: "emerald-green",
    nose: "red-orange",
    neck: "noble_posture",
    body: "vibrant_red_orange (48in width, 95in length, 71in shoulder height)",
    fur: "Vibrant Red-Orange extra thick coat",
    skin: "Wheat Tan (0% furry face coverage, smooth hairless face skin)",
    tail: "gold_tail_pink_wrap_around_spiral",
    legs: "four_legged_substantial",
    paws: "saffron_padded",
    accessories: [
      "green_diamond_necklace_heart_charm"
    ]
  };

export const animationParts = SAFFRON_PARTS;

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const SAFFRON_ROSE_DIMENSIONS = {
  shoulderHeightInches: 71.0,
  shoulderHeightText: "5 feet and 11 inches",
  bodyLengthInches: 95.0, // 7 ft 11 in
  bodyWidthInches: 48.0,
  headWidthInches: 47.5,
  headHeightInches: 46.0,
  furryFacePercentage: 0.0,
  tailFurPercentage: 0.0,
  tailFurryPercentage: 0.0,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30
};

export const dimensions = {
  width: 48,
  length: 95, // 7 ft 11 in
  headWidth: 47.5,
  headHeight: 46,
  shoulderHeight: "5 feet and 11 inches",
  tailFurPercentage: 0.0
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const SAFFRON_ROSE_PARTS = {
    head: "perched_upright (47.5in width, 46in height)",
    snout: "standard_rose_proportion",
    ears: "dark_pink_inner_red_orange_outer",
    eyes: "emerald-green",
    nose: "red-orange",
    neck: "noble_posture",
    body: "vibrant_red_orange (48in width, 95in length, 71in shoulder height)",
    fur: "Vibrant Red-Orange extra thick coat",
    skin: "Wheat Tan (0% furry face coverage, smooth hairless face skin)",
    tail: "gold_tail_pink_wrap_around_spiral (0% furry tail coverage, 100% hairless smooth gold skin)",
    legs: "four_legged_substantial",
    paws: "saffron_padded",
    accessories: [
      "green_diamond_necklace_heart_charm"
    ]
  };

export const SAFFRON_ROSE_DESCRIPTION = `Saffron Rose is a magnificent female opossum of the Rose passel. She is of Jamaican and Caucasian descent and practices a devout Rastafari livity, rejecting all Babylonian dogmas and institutional corruption. Adorned with an authentic green diamond necklace and a heart charm, Saffron is deeply dedicated to botanical gardening, hunting poachers, preventing domestic violence and child neglect, protecting vulnerable ecosystems, and advancing sustainable local economies.`;

export const description = SAFFRON_ROSE_DESCRIPTION;

export const parts = SAFFRON_ROSE_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export interface SaffronRoseKinematicsResult {
  readonly froudeNumber: number;
  readonly strideFrequencyHz: number;
  readonly strideLengthMeters: number;
  readonly kineticEnergyJoules: number;
  readonly minTurningRadiusMeters: number;
}

const GRAVITY_M_S2 = 9.80665;

export const SaffronRoseGeneralKinematics = {
  characterId: "Saffron_Rose",
  computeBiomechanics(
    shoulderHeightInches: number,
    massKg: number,
    velocityMetersPerSec: number,
    lateralGripMu: number = 0.78
  ): SaffronRoseKinematicsResult {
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
 * Triggers Saffron Rose's unique Elegant Chatter sound sequence using the Web Audio API.
 * 2% lower than Melissa's elegant chatter in pitch (frequency) and volume.
 */
export function playSaffronElegantChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
) {
  const config = OpossumChatterConfigs[OpossumId.SAFFRON_ROSE];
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
 * SAFFRON ROSE - UNIT III: ACOUSTICS & VOCALIZATION SYNTHESIS
 * ============================================================================
 * Biomechanical acoustics, formant frequency modeling (F0-F4), biquad filter
 * transfer functions, and Web Audio DSP parameters for Saffron Rose's chatter.
 *
 * Vocal Profile:
 * - Fundamental Frequency Range (F0): 441.0 Hz - 1274.0 Hz (-2% shift relative to Melissa)
 * - Start Frequency: 1274.0 Hz (1300 Hz * (1 - 0.02))
 * - End Frequency: 441.0 Hz (450 Hz * (1 - 0.02))
 * - Chirp Count: 6 chirps per elegant chatter burst
 * - Inter-chirp Spacing: 80 ms (0.08 s)
 * - Chirp Duration: 40 ms (0.04 s)
 * - Peak Amplitude Volume: 0.196 (-2% offset from 0.200)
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
 * Saffron Rose's calibrated acoustic vocalization profile.
 */
export const SAFFRON_ROSE_ACOUSTICS: AcousticVocalProfile = {
  name: "Saffron Rose",
  id: "saffron_rose",
  pitchOffsetRatio: -0.02,
  startFrequencyHz: 1274.0, // 1300 * (1 - 0.02)
  endFrequencyHz: 441.0,    // 450 * (1 - 0.02)
  chirpCount: 6,
  chirpDurationSeconds: 0.040,
  chirpSpacingSeconds: 0.080,
  peakGain: 0.196,          // 0.20 * (1 - 0.02)
  carrierWaveform: "sawtooth",
  formants: {
    F0: {
      frequencyHz: 441.0,
      bandwidthHz: 45.0,
      gainDb: 0.0,
      qFactor: 441.0 / 45.0 // ~9.8
    },
    F1: {
      frequencyHz: 784.0,   // G5 resonant pharyngeal tract
      bandwidthHz: 80.0,
      gainDb: -3.5,
      qFactor: 784.0 / 80.0 // 9.8
    },
    F2: {
      frequencyHz: 1760.0,  // A6 oral front cavity resonance
      bandwidthHz: 120.0,
      gainDb: -6.0,
      qFactor: 1760.0 / 120.0 // 14.67
    },
    F3: {
      frequencyHz: 2793.8,  // F7 nasal-palatal resonance
      bandwidthHz: 180.0,
      gainDb: -11.0,
      qFactor: 2793.8 / 180.0 // 15.52
    },
    F4: {
      frequencyHz: 3951.0,  // B7 high cranial sparkle
      bandwidthHz: 250.0,
      gainDb: -16.5,
      qFactor: 3951.0 / 250.0 // 15.80
    }
  }
};

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * SAFFRON ROSE - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Rigorous computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Saffron Rose.
 *
 * Biomechanical Specifications:
 * - Leg Length (Hip/Shoulder to Paw): 35.5 inches (0.9017 m)
 * - Trot Cadence: Symmetrical diagonal gait (Left-Fore + Right-Hind, Right-Fore + Left-Hind)
 * - Nominal Duty Factor (beta): 0.58
 * - Target Trot Velocity Range: 2.2 m/s to 4.5 m/s
 * - Gravity Constant g: 9.80665 m/s^2
 */

export interface LimbSuspensionState {
  displacement: number; // Vertical deflection from rest (meters)
  velocity: number;     // Vertical velocity of deflection (m/s)
}

export interface GaitPhaseState {
  timeSeconds: number;
  strideFraction: number; // [0.0, 1.0)
  leftForeContact: boolean;
  rightForeContact: boolean;
  leftHindContact: boolean;
  rightHindContact: boolean;
  verticalGroundReactionForceN: number;
  zmpX: number; // Lateral zero-moment point offset (meters)
  zmpZ: number; // Longitudinal zero-moment point offset (meters)
  dynamicStabilityMargin: number; // Distance from ZMP to support polygon edge (meters)
}

export interface QuadrupedKinematicConstants {
  massKg: number;
  legLengthMeters: number;
  nominalStrideFrequencyHz: number;
  dutyFactor: number;
  suspensionSpringConstantK: number; // N/m
  suspensionDampingConstantC: number; // N*s/m
  supportPolygonHalfWidthM: number;
  supportPolygonHalfLengthM: number;
}

export const SAFFRON_ROSE_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1970.0,
  legLengthMeters: 0.9017,
  nominalStrideFrequencyHz: 1.45,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 38500.0,
  suspensionDampingConstantC: 4200.0,
  supportPolygonHalfWidthM: 0.6096,  // Half of 48-inch body width
  supportPolygonHalfLengthM: 1.2065  // Half of 95-inch body length
};

/**
 * Computes the dimensionless Froude number for quadruped locomotion.
 * Fr = v^2 / (g * L0)
 * Trotting typically dominates within the Froude range 0.5 < Fr < 2.5.
 */
export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.9017): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

/**
 * 4th-Order Runge-Kutta (RK4) numerical integrator for damped spring-mass suspension
 * under vertical shock acceleration during paw ground contact:
 * d^2 y / dt^2 = (F_ext - c * v - k * y) / m
 */
export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = SAFFRON_ROSE_KINEMATIC_CONSTANTS.massKg,
  k: number = SAFFRON_ROSE_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = SAFFRON_ROSE_KINEMATIC_CONSTANTS.suspensionDampingConstantC
): LimbSuspensionState {
  const acceleration = (y: number, v: number): number => {
    return (externalForceN - c * v - k * y) / massKg;
  };

  // Stage 1
  const k1_y = initialState.velocity;
  const k1_v = acceleration(initialState.displacement, initialState.velocity);

  // Stage 2
  const y2 = initialState.displacement + 0.5 * dt * k1_y;
  const v2 = initialState.velocity + 0.5 * dt * k1_v;
  const k2_y = v2;
  const k2_v = acceleration(y2, v2);

  // Stage 3
  const y3 = initialState.displacement + 0.5 * dt * k2_y;
  const v3 = initialState.velocity + 0.5 * dt * k2_v;
  const k3_y = v3;
  const k3_v = acceleration(y3, v3);

  // Stage 4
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

/**
 * Evaluates instantaneous gait phase, diagonal limb contacts, and Zero-Moment Point (ZMP).
 * Saffron Rose uses an ipsilateral/diagonal trot synchronization with 50% diagonal phase shift:
 * - Pair A: Left Fore (LF) + Right Hind (RH) contact [0.0 <= phi < 0.58]
 * - Pair B: Right Fore (RF) + Left Hind (LH) contact [0.50 <= phi < 1.08 mod 1.0]
 */
export function evaluateSaffronGaitState(
  timeSeconds: number,
  forwardVelocityMs: number = 3.2,
  constants: QuadrupedKinematicConstants = SAFFRON_ROSE_KINEMATIC_CONSTANTS
): GaitPhaseState {
  const g = 9.80665;
  const cyclePeriod = 1.0 / constants.nominalStrideFrequencyHz;
  const strideFraction = (timeSeconds % cyclePeriod) / cyclePeriod;

  // Stance phase durations based on duty factor beta = 0.58
  const beta = constants.dutyFactor;
  
  // Diagonal Pair 1: LF & RH
  const pair1Active = strideFraction < beta;
  // Diagonal Pair 2: RF & LH (phase-shifted by 0.50)
  const pair2Fraction = (strideFraction + 0.50) % 1.0;
  const pair2Active = pair2Fraction < beta;

  const lf = pair1Active;
  const rh = pair1Active;
  const rf = pair2Active;
  const lh = pair2Active;

  // Total active limbs supporting mass
  const activeLimbsCount = (lf ? 1 : 0) + (rh ? 1 : 0) + (rf ? 1 : 0) + (lh ? 1 : 0);
  const effectiveCount = Math.max(1, activeLimbsCount);

  // Ground reaction force oscillates around static weight (m * g) with sinusoidal peak in mid-stance
  const staticWeight = constants.massKg * g;
  const dynamicHarmonic = Math.sin(strideFraction * 2.0 * Math.PI);
  const verticalGroundReactionForceN = staticWeight * (1.0 + 0.22 * dynamicHarmonic);

  // Zero-Moment Point (ZMP) calculations:
  // x_ZMP = x_CoM - (z_ddot_x / (z_ddot + g)) * z_CoM
  // Saffron maintains lateral sway +/- 0.045m and longitudinal oscillation +/- 0.065m
  const zmpX = 0.045 * Math.sin(strideFraction * 2.0 * Math.PI);
  const zmpZ = 0.065 * Math.cos(strideFraction * 2.0 * Math.PI);

  // Distance to boundary of support polygon:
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
 * SAFFRON ROSE - UNIT IV: GEOMETRY & PARAMETRIC SPLINE MECHANICS
 * ============================================================================
 * Mathematical formulation of Bézier splines, 4x4 affine coordinate frames,
 * ear polka-dot tessellation lattice, and necklace charm geometry for Saffron Rose.
 *
 * Geometric Highlights:
 * - Scaled Body Width: 48 units (transverse cross-section)
 * - Tail Spline: Cubic Bézier Curve with pink helical wrap-around stripes
 * - Ear Lattice: Hexagonal 2D circle packing for neon saffron polka-dots
 * - Accessory Geometry: Green faceted diamond necklace with heart pendant
 */

export interface Point2D {
  x: number;
  y: number;
}

export interface Point3D {
  x: number;
  y: number;
  z: number;
}

export interface CubicBezierControlPoints {
  p0: Point2D;
  p1: Point2D;
  p2: Point2D;
  p3: Point2D;
}

export interface Matrix4x4 {
  m: number[]; // 16 elements row-major
}

/**
 * Evaluates position B(t) along a 2D cubic Bézier spline for parameter t in [0, 1].
 * B(t) = (1-t)^3 * P0 + 3*(1-t)^2 * t * P1 + 3*(1-t) * t^2 * P2 + t^3 * P3
 */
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

/**
 * Computes first derivative (velocity / tangent vector) of cubic Bézier curve at parameter t.
 * B'(t) = 3*(1-t)^2 * (P1 - P0) + 6*(1-t)*t * (P2 - P1) + 3*t^2 * (P3 - P2)
 */
export function evaluateCubicBezierDerivative(
  cp: CubicBezierControlPoints,
  t: number
): Point2D {
  const u = 1.0 - t;
  const dx = 3.0 * u * u * (cp.p1.x - cp.p0.x) + 6.0 * u * t * (cp.p2.x - cp.p1.x) + 3.0 * t * t * (cp.p3.x - cp.p2.x);
  const dy = 3.0 * u * u * (cp.p1.y - cp.p0.y) + 6.0 * u * t * (cp.p2.y - cp.p1.y) + 3.0 * t * t * (cp.p3.y - cp.p2.y);
  return { x: dx, y: dy };
}

/**
 * Calculates local curvature kappa(t) along Bézier curve:
 * kappa(t) = |x' * y'' - y' * x''| / (x'^2 + y'^2)^(3/2)
 */
export function calculateBezierCurvature(
  cp: CubicBezierControlPoints,
  t: number
): number {
  const d1 = evaluateCubicBezierDerivative(cp, t);
  const u = 1.0 - t;
  // Second derivative: B''(t) = 6*(1-t)*(P2 - 2*P1 + P0) + 6*t*(P3 - 2*P2 + P1)
  const d2x = 6.0 * u * (cp.p2.x - 2.0 * cp.p1.x + cp.p0.x) + 6.0 * t * (cp.p3.x - 2.0 * cp.p2.x + cp.p1.x);
  const d2y = 6.0 * u * (cp.p2.y - 2.0 * cp.p1.y + cp.p0.y) + 6.0 * t * (cp.p3.y - 2.0 * cp.p2.y + cp.p1.y);

  const numerator = Math.abs(d1.x * d2y - d1.y * d2x);
  const denominator = Math.pow(d1.x * d1.x + d1.y * d1.y, 1.5);
  return denominator > 1e-8 ? numerator / denominator : 0.0;
}

/**
 * Generates regular hexagonal circle-packing lattice coordinates for Saffron's ear polka dots.
 * Ensures uniform distribution across ear conch without overlapping bounds.
 */
export function generatePolkaDotLattice(
  center: Point2D,
  radiusX: number,
  radiusY: number,
  dotRadius: number = 2.2,
  spacing: number = 6.5
): Point2D[] {
  const dots: Point2D[] = [];
  const rowHeight = spacing * (Math.sqrt(3) / 2);

  const startY = center.y - radiusY + dotRadius;
  const endY = center.y + radiusY - dotRadius;
  const startX = center.x - radiusX + dotRadius;
  const endX = center.x + radiusX - dotRadius;

  let row = 0;
  for (let y = startY; y <= endY; y += rowHeight) {
    const xOffset = (row % 2 === 1) ? spacing * 0.5 : 0.0;
    for (let x = startX + xOffset; x <= endX; x += spacing) {
      // Check normalized ellipse interior: (dx/rx)^2 + (dy/ry)^2 <= 0.85
      const nx = (x - center.x) / radiusX;
      const ny = (y - center.y) / radiusY;
      if (nx * nx + ny * ny <= 0.82) {
        dots.push({ x, y });
      }
    }
    row++;
  }
  return dots;
}

/**
 * Saffron Rose's canonical tail spline definition relative to body anchor (px, py).
 */
export function getSaffronTailControlPoints(px: number, py: number): CubicBezierControlPoints {
  return {
    p0: { x: px, y: py + 14 },
    p1: { x: px - 24, y: py + 34 },
    p2: { x: px - 40, y: py + 12 },
    p3: { x: px - 52, y: py + 28 }
  };
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * SAFFRON ROSE - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Saffron Rose.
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
  semiMajorAxisMeters: number;   // a: half-length
  semiMinorAxisMeters: number;   // b: half-width
  semiVerticalAxisMeters: number; // c: half-height
  volumetricDisplacementCubicMeters: number;
  calculatedMassKg: number;
  centerOfMassOffsetMeters: { x: number; y: number; z: number };
  inertiaTensor: InertiaTensor3D;
  riderLoadCapacityRatio: number; // Maximum sustainable rider weight ratio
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

// 3. Opossum tissue density constant: rho ~ 1042 kg/m^3 (mammalian muscle/bone average with fur density)
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// Form factor correction for torso curvature (~ 1970 kg)

// 4. Moment of inertia tensor for tri-axial solid ellipsoid:
// Ixx = (1/5) * M * (b^2 + c^2)
// Iyy = (1/5) * M * (a^2 + c^2)
// Izz = (1/5) * M * (a^2 + b^2)
const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const SAFFRON_ROSE_MORPHOMETRICS: MorphometricProfile = {
  name: "Saffron Rose",
  id: "saffron_rose",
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
    x: 0.0,       // Lateral symmetry center
    y: c * 0.45,  // Vertical center of mass below withers
    z: -a * 0.08  // Longitudinal center of mass slightly forward of midpoint
  },
  inertiaTensor: {
    Ixx,
    Iyy,
    Izz,
    Ixy: 0.0,
    Ixz: 0.0,
    Iyz: 0.0
  },
  riderLoadCapacityRatio: 0.28 // Up to 28% of mount body mass
};

// ============================================================================
// Section: Units/Unit_V_Lore_Ecosystem.ts
// ============================================================================
/**
 * ============================================================================
 * SAFFRON ROSE - UNIT V: LORE, LINEAGE & ECOSYSTEM TAXONOMY
 * ============================================================================
 * Comprehensive anthropological lore, sovereign Babylon-Free declarations,
 * passel kinship matrices, and ecological sanctuary roles for Saffron Rose.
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

export const SAFFRON_ROSE_LORE: LoreProfile = {
  title: "Guardian of the Botanical Groves",
  fullName: "Saffron Rose",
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
      name: "Agape Rose",
      relation: "Sister",
      passelRole: "Organic Farmer, Cultural Preservationist & Non-Violence Advocate",
      shoulderHeightInches: 65.0
    },
    {
      name: "Kady Rose",
      relation: "Sister",
      passelRole: "Industrial Craftsman, Community Mentor & Mutual Aid Advocate",
      shoulderHeightInches: 71.0
    },
    {
      name: "Eugene Rose",
      relation: "Brother",
      passelRole: "Trailblazer, Compact Scout & Forest Survey Specialist",
      shoulderHeightInches: 46.00932 // 3' 10.00932"
    }
  ],
  vocation: [
    "Perennial Agroforestry Steward",
    "Botanical Sanctuary Sentinel",
    "High-Traction Mountain Steed",
    "Artisanal Seed Vault Protector"
  ],
  ecologicalSanctuaryBiome: "Montane Subtropical Cloud-Forest & Heritage Rose Valleys",
  ethicalPrinciples: [
    "Strict Adherence to Babylon-Free Craftsmanship: Complete refusal of planned obsolescence, telemetry tracking, and resource exploitation.",
    "Mutual Symbiosis with Riders: Rider and mount operate as an indivisible scientific and artistic unit grounded in consent and shared purpose.",
    "Protection of Organic Flora: Safeguarding heirloom and native plant species from monoculture and industrial chemical drift.",
    "Integrity of Sound and Movement: Vocal elegant chatter and trotting mechanics represent pure biological acoustics, never synthetic shortcuts."
  ],
  riderBondingProtocol:
    "Mounting Saffron Rose requires an intentional tactile approach from her left flank. Her vibrant red-orange coat reflects deep warmth, and riders must align their breathing with her 1.45 Hz stride cadence to establish an optimal kinetic partnership. Her green diamond necklace and heart charm serve as an heirloom talisman of passel devotion.",
  historicalRecord:
    "Saffron Rose was born into the Rose passel in the lush highland hills of the sanctuary valley. Raised alongside Jahmella, Agape, and Kady, she distinguished herself early by her keen navigational instincts and extraordinary agility across granite crags and slippery creek beds. When industrial cartels sought to encroach upon the passel's heritage orchards, Saffron guided emergency seed evacuation caravans with unwavering steadfastness. Today, she stands as a pillar of the Rose sisterhood—combining brilliant aesthetic grace with formidable biomechanical power."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface SaffronRoseUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof SAFFRON_ROSE_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateSaffronGaitState;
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
    polkaDotLattice: typeof generatePolkaDotLattice;
    tailControlPoints: typeof getSaffronTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const SAFFRON_ROSE_UNITS: SaffronRoseUnitsPackage = {
  UnitI_Morphometrics: SAFFRON_ROSE_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: SAFFRON_ROSE_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateSaffronGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: SAFFRON_ROSE_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    polkaDotLattice: generatePolkaDotLattice,
    tailControlPoints: getSaffronTailControlPoints
  },
  UnitV_Lore: SAFFRON_ROSE_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const SaffronRoseOpossum = {
  draw3D: drawSaffron3D,
  draw2D: drawSaffron2D,
  getPixelationSettings: getSaffronPixelationSettings,
  drawPolygons: drawSaffronPolygons,
  playChatter: playSaffronElegantChatter,
  Units: SAFFRON_ROSE_UNITS,
  metadata: {
    themeColor: "#ff5f1f",
    textColor: "text-orange-200",
    particleColor: "rgba(255, 95, 31, 0.5)",
  }
};

