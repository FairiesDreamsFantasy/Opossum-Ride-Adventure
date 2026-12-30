/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Arden-Rosie_Kone-Reynolds — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 39 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const ARDEN_ROSIE_COLORS = {
  primary: "#fff7ed",
  secondary: "#ffedd5",
  accent: "#db2777",
  tail: "#db2777",
  earsOuter: "#fff7ed",
  earsInner: "#db2777",
  head: "#ffedd5",
  eyes: "#7dd3fc",
  nose: "#db2777",
  earrings: "#fbbf24",
  diamonds: ["#ef4444", "#facc15", "#f472b6", "#fbbf24", "#6b7280", "#f97316", "#ffffff"]
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
/**
 * Renders Arden-Rosie's 2-D Blueprint model on Canvas
 */
export function drawArdenRosie2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  character: OpossumCharacter
) {
  // Arden-Rosie's elegant cream Flat representation
  ctx.fillStyle = ARDEN_ROSIE_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 15, 25, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
/**
 * Renders Arden-Rosie's 3-D Perspective Model on Canvas.
 * Uses Mathematical (elliptical/arc) drawing methods with sophisticated diamond patterns.
 */
export function drawArdenRosie3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  width: number,
  height: number,
  character: OpossumCharacter
) {
  const pWidth = 45; // Sturdy body width similar to Ashley

  // 1. Tail (3% thicker than Ashley's which is 4) -> ~4.12
  ctx.strokeStyle = ARDEN_ROSIE_COLORS.tail;
  ctx.lineWidth = 4.12;
  ctx.beginPath();
  ctx.moveTo(px, py + 12);
  ctx.bezierCurveTo(px - 20, py + 30, px - 35, py + 10, px - 45, py + 25);
  ctx.stroke();

  // 2. Main Body (Cream color)
  ctx.fillStyle = ARDEN_ROSIE_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.6, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3. Diamond Pattern Overlay (Mathematical grid)
  const step = 8;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.6, 22, 0, 0, Math.PI * 2);
  ctx.clip();
  
  for (let dx = -30; dx <= 30; dx += step) {
    for (let dy = -15; dy <= 15; dy += step) {
      const colorIdx = Math.abs(dx + dy) % ARDEN_ROSIE_COLORS.diamonds.length;
      ctx.fillStyle = ARDEN_ROSIE_COLORS.diamonds[colorIdx];
      ctx.strokeStyle = "#374151"; // Dark-gray borders
      ctx.lineWidth = 0.5;
      
      const cx = px + dx;
      const cy = py + dy;
      
      ctx.beginPath();
      ctx.moveTo(cx, cy - 3);
      ctx.lineTo(cx + 3, cy);
      ctx.lineTo(cx, cy + 3);
      ctx.lineTo(cx - 3, cy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();

  // 4. Ears (Dark-Pink inner ears)
  ctx.fillStyle = ARDEN_ROSIE_COLORS.earsOuter;
  ctx.beginPath();
  ctx.arc(px - 14, py - 18, 9, 0, Math.PI * 2);
  ctx.arc(px + 14, py - 18, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = ARDEN_ROSIE_COLORS.earsInner;
  ctx.beginPath();
  ctx.arc(px - 14, py - 18, 6, 0, Math.PI * 2);
  ctx.arc(px + 14, py - 18, 6, 0, Math.PI * 2);
  ctx.fill();

  // 5. Gold Earrings (Exquisite circles)
  ctx.strokeStyle = ARDEN_ROSIE_COLORS.earrings;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(px - 22, py - 15, 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(px + 22, py - 15, 3, 0, Math.PI * 2);
  ctx.stroke();

  // 6. Head (Peach Face, Furry)
  ctx.fillStyle = ARDEN_ROSIE_COLORS.head;
  ctx.beginPath();
  ctx.ellipse(px, py - 18, pWidth * 0.42, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Furry face accents
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(px - 10 + i * 2.5, py - 25);
    ctx.lineTo(px - 12 + i * 2.5, py - 28);
    ctx.stroke();
  }

  // 7. Light-Blue Eyes
  ctx.fillStyle = ARDEN_ROSIE_COLORS.eyes;
  ctx.beginPath();
  ctx.arc(px - 8, py - 19, 3, 0, Math.PI * 2);
  ctx.arc(px + 8, py - 19, 3, 0, Math.PI * 2);
  ctx.fill();

  // 8. Nose (Dark-Pink, no nostrils)
  ctx.fillStyle = ARDEN_ROSIE_COLORS.nose;
  ctx.beginPath();
  ctx.arc(px, py - 22, 5, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export interface ArdenRosieKoneReynoldsPatternSample {
  readonly baseHex: string;
  readonly spotIntensity: number;
  readonly stripePhase: number;
  readonly phyllotaxisAngleRad: number;
}

const GOLDEN_ANGLE_RAD = Math.PI * (3 - Math.sqrt(5));

export const ArdenRosieKoneReynoldsPatternPalette = {
  characterId: "Arden-Rosie_Kone-Reynolds",
  primaryHex: typeof (ARDEN_ROSIE_COLORS as { primary?: unknown }).primary === "string" ? ((ARDEN_ROSIE_COLORS as { primary: string }).primary) : '#a8a29e',
  secondaryHex: typeof (ARDEN_ROSIE_COLORS as { secondary?: unknown }).secondary === "string" ? ((ARDEN_ROSIE_COLORS as { secondary: string }).secondary) : '#ffffff',
  accentHex: typeof (ARDEN_ROSIE_COLORS as { accent?: unknown }).accent === "string" ? ((ARDEN_ROSIE_COLORS as { accent: string }).accent) : '#ec4899',
  goldenAngleRad: GOLDEN_ANGLE_RAD,
  sampleCoatPattern(u: number, v: number, seedIndex: number = 1): ArdenRosieKoneReynoldsPatternSample {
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
export interface ArdenRosieKoneReynoldsFurMicrosurface {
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

export const ArdenRosieKoneReynoldsTexturePalette = {
  characterId: "Arden-Rosie_Kone-Reynolds",
  baseHex: typeof (ARDEN_ROSIE_COLORS as { primary?: unknown }).primary === "string" ? ((ARDEN_ROSIE_COLORS as { primary: string }).primary) : '#a8a29e',
  strandDensityPerCm2: 1450,
  sampleFurMicrosurface(u: number, v: number, viewDotNormal: number = 0.75): ArdenRosieKoneReynoldsFurMicrosurface {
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
 * High-performance Geometry calculations for Arden-Rosie's character model.
 */
export const ARDEN_ROSIE_GEOMETRY = {
  bodyScale: 1.2,
  headOffset: { x: 0, y: -18 },
  eyeSpacing: 16,
  earRadius: 9,
  diamondStep: 8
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
// Section: Animations/Parts/Body/Tail/index.tsx
// ============================================================================
export interface TailSegmentPose {
  readonly segmentIndex: number;
  readonly x: number;
  readonly y: number;
  readonly tangentAngleRad: number;
}

export function computeCharactersOpossumsArdenRosieKoneReynoldsAnimationsPartsBodyTailChain(
  timeSeconds: number,
  strideSpeed: number,
  segments: number = 8,
  segmentLength: number = 0.14
): TailSegmentPose[] {
  const count = Math.max(2, Math.min(24, Math.floor(segments)));
  const result: TailSegmentPose[] = [];
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const amp = 0.18 + 0.34 * u * u;
    const angle = amp * Math.sin(timeSeconds * (2.6 + strideSpeed * 0.45) - u * 2.4);
    cx -= Math.cos(angle) * segmentLength;
    cy += Math.sin(angle) * segmentLength;
    result.push({ segmentIndex: i, x: cx, y: cy, tangentAngleRad: angle });
  }
  return result;
}

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getArdenRosiePixelationSettings(pixelSize: number) {
  return {
    characterId: "arden_rosie",
    retroScaleMultiplier: pixelSize > 4 ? 0.95 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.25 : 0.0,
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
/**
 * Draws Arden-Rosie's vector polygon wireframe on Canvas
 */
export function drawArdenRosiePolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  pWidth: number
) {
  ctx.strokeStyle = ARDEN_ROSIE_COLORS.primary;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.6, 22, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(px, py - 18, pWidth * 0.42, 16, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const ARDEN_ROSIE_PARTS = {
    head: "perched_upright (37in width, 36in height)",
    snout: "standard_kone_reynolds",
    ears: "cream_matching_dark_pink_inner",
    eyes: "light-blue",
    nose: "dark-pink",
    neck: "perched_upright",
    body: "subtle_cream_geometric_diamonds (38in width, 78in length, 61.5in shoulder height)",
    fur: "Subtle Cream coat with geometric diamonds",
    skin: "Peach Apricot (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_dark_pink",
    legs: "four_legged_compact",
    paws: "cream_peach_pads",
    accessories: []
  };

export const animationParts = ARDEN_ROSIE_PARTS;

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const ARDEN_ROSIE_DIMENSIONS = {
  shoulderHeightInches: 61.5,
  shoulderHeightText: "5 feet and 1.5 inches",
  bodyLengthInches: 78.0, // 6 ft 6 in
  bodyWidthInches: 38.0,
  headWidthInches: 36.5,
  headHeightInches: 40.0,
  furryFacePercentage: 0.0,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30
};

export const dimensions = {
  width: 38,
  length: 78, // 6 ft 6 in
  headWidth: 36.5,
  headHeight: 40,
  shoulderHeight: "5 feet and 1.5 inches"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const ARDEN_ROSIE_KONE_REYNOLDS_PARTS = {
    head: "perched_upright (37in width, 36in height)",
    snout: "standard_kone_reynolds",
    ears: "cream_matching_dark_pink_inner",
    eyes: "light-blue",
    nose: "dark-pink",
    neck: "perched_upright",
    body: "subtle_cream_geometric_diamonds (38in width, 78in length, 61.5in shoulder height)",
    fur: "Subtle Cream coat with geometric diamonds",
    skin: "Peach Apricot (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_dark_pink",
    legs: "four_legged_compact",
    paws: "cream_peach_pads",
    accessories: []
  };

export const ARDEN_ROSIE_DESCRIPTION = `Arden-Rosie Kone-Reynolds is a mathematically gifted female opossum of the Kone-Reynolds passel. Kin to Dagmar, Roxanne, and Ruth in the expansive Kone-Reynolds family, Arden-Rosie is a technician and mathematical analyst who rejects Babylonian commercial gimmicks in favor of rigorous science, logic, and holistic education. Her compact, balanced physical dimensions give her rapid acceleration and exceptional maneuverability in tight architectural corridors.`;

export const description = ARDEN_ROSIE_DESCRIPTION;

export const parts = ARDEN_ROSIE_KONE_REYNOLDS_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export interface ArdenRosieKoneReynoldsKinematicsResult {
  readonly froudeNumber: number;
  readonly strideFrequencyHz: number;
  readonly strideLengthMeters: number;
  readonly kineticEnergyJoules: number;
  readonly minTurningRadiusMeters: number;
}

const GRAVITY_M_S2 = 9.80665;

export const ArdenRosieKoneReynoldsGeneralKinematics = {
  characterId: "Arden-Rosie_Kone-Reynolds",
  computeBiomechanics(
    shoulderHeightInches: number,
    massKg: number,
    velocityMetersPerSec: number,
    lateralGripMu: number = 0.78
  ): ArdenRosieKoneReynoldsKinematicsResult {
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
 * Triggers Arden-Rosie's elegant chatter sequence using Web Audio API.
 * Pitch is 7% lower than Ashley's chatter.
 */
export function playArdenRosieElegantChatter(ctx: AudioContext, isRetro: boolean = false, destination: AudioNode = ctx.destination) {
  const config = OpossumChatterConfigs[OpossumId.ARDEN_ROSIE];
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
 * ARDEN-ROSIE KONE-REYNOLDS - UNIT III: ACOUSTICS & VOCALIZATION SYNTHESIS
 * ============================================================================
 * Biomechanical acoustics, formant frequency modeling (F0-F4), biquad filter
 * transfer functions, and Web Audio DSP parameters for Arden-Rosie's chatter.
 *
 * Vocal Profile:
 * - Fundamental Frequency Range (F0): 353.40 Hz - 1069.50 Hz
 * - Start Frequency: 1069.50 Hz
 * - End Frequency: 353.40 Hz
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

export const ARDEN_ROSIE_ACOUSTICS: AcousticVocalProfile = {
  name: "Arden-Rosie Kone-Reynolds",
  id: "arden_rosie",
  pitchOffsetRatio: 0.0,
  startFrequencyHz: 1069.50,
  endFrequencyHz: 353.40,
  chirpCount: 6,
  chirpDurationSeconds: 0.040,
  chirpSpacingSeconds: 0.080,
  peakGain: 0.20,
  carrierWaveform: "sawtooth",
  formants: {
    F0: {
      frequencyHz: 353.40,
      bandwidthHz: 38.0,
      gainDb: 0.0,
      qFactor: 353.40 / 38.0 // ~9.30
    },
    F1: {
      frequencyHz: 695.0,   // Resonant lower throat tract
      bandwidthHz: 74.0,
      gainDb: -3.0,
      qFactor: 695.0 / 74.0 // 9.39
    },
    F2: {
      frequencyHz: 1510.0,  // Compact oral resonance
      bandwidthHz: 112.0,
      gainDb: -5.4,
      qFactor: 1510.0 / 112.0 // 13.48
    },
    F3: {
      frequencyHz: 2470.0,  // Analytical nasal resonance
      bandwidthHz: 168.0,
      gainDb: -9.8,
      qFactor: 2470.0 / 168.0 // 14.70
    },
    F4: {
      frequencyHz: 3620.0,  // Cranial tone
      bandwidthHz: 235.0,
      gainDb: -15.2,
      qFactor: 3620.0 / 235.0 // 15.40
    }
  }
};

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * ARDEN-ROSIE KONE-REYNOLDS - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Arden-Rosie.
 *
 * Biomechanical Specifications:
 * - Leg Length (Hip/Shoulder to Paw): 30.75 inches (0.78105 m)
 * - Trot Cadence: High-agility rapid diagonal gait (LF + RH, RF + LH)
 * - Nominal Duty Factor (beta): 0.58
 * - Target Trot Velocity Range: 2.2 m/s to 4.6 m/s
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

export const ARDEN_ROSIE_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1109.0,
  legLengthMeters: 0.78105,
  nominalStrideFrequencyHz: 1.56,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 32000.0,
  suspensionDampingConstantC: 3600.0,
  supportPolygonHalfWidthM: 0.4826, // Half of 38-inch body width
  supportPolygonHalfLengthM: 0.9906 // Half of 78-inch body length
};

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.78105): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = ARDEN_ROSIE_KINEMATIC_CONSTANTS.massKg,
  k: number = ARDEN_ROSIE_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = ARDEN_ROSIE_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function evaluateArdenRosieGaitState(
  timeSeconds: number,
  forwardVelocityMs: number = 3.2,
  constants: QuadrupedKinematicConstants = ARDEN_ROSIE_KINEMATIC_CONSTANTS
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

  // Agile, tight turning radius:
  const zmpX = 0.035 * Math.sin(strideFraction * 2.0 * Math.PI);
  const zmpZ = 0.052 * Math.cos(strideFraction * 2.0 * Math.PI);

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
 * ARDEN-ROSIE KONE-REYNOLDS - UNIT IV: GEOMETRY & PARAMETRIC SPLINE MECHANICS
 * ============================================================================
 * Mathematical formulation of Bézier splines, diamond pattern tessellation grid,
 * solid outer ear geometry, and jewelry coordinates for Arden-Rosie.
 *
 * Geometric Highlights:
 * - Scaled Body Width: 38 units (transverse cross-section)
 * - Winding Tail Spline: Cubic Bézier Curve (Dark Pink, line width 4.5)
 * - Outer Ear Conch: Plain solid subtle cream (authentic zero diamond patterns)
 * - Torso Diamond Lattice: Parametric rhombic tessellation across cream fur
 * - Jewelry: Gold 4-inch hoop earrings & heart charm necklace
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
 * Generates regular rhombic diamond tessellation vertices across Arden-Rosie's torso fur.
 */
export function generateTorsoDiamondLattice(
  px: number,
  py: number,
  semiAxisX: number = 23.5,
  semiAxisY: number = 24.0,
  diamondSpanX: number = 8.0,
  diamondSpanY: number = 10.0
): { center: Point2D; top: Point2D; right: Point2D; bottom: Point2D; left: Point2D }[] {
  const diamonds: { center: Point2D; top: Point2D; right: Point2D; bottom: Point2D; left: Point2D }[] = [];

  for (let dy = -20; dy <= 20; dy += diamondSpanY) {
    const rowOffset = (dy / diamondSpanY) % 2 === 0 ? 0 : diamondSpanX * 0.5;
    for (let dx = -25; dx <= 25; dx += diamondSpanX) {
      const cx = px + dx + rowOffset;
      const cy = py + dy;

      const nx = (cx - px) / semiAxisX;
      const ny = (cy - py) / semiAxisY;
      if (nx * nx + ny * ny <= 0.85) {
        diamonds.push({
          center: { x: cx, y: cy },
          top: { x: cx, y: cy - diamondSpanY * 0.45 },
          right: { x: cx + diamondSpanX * 0.45, y: cy },
          bottom: { x: cx, y: cy + diamondSpanY * 0.45 },
          left: { x: cx - diamondSpanX * 0.45, y: cy }
        });
      }
    }
  }

  return diamonds;
}

/**
 * Arden-Rosie's canonical tail spline control points relative to (px, py).
 */
export function getArdenRosieTailControlPoints(px: number, py: number): CubicBezierControlPoints {
  return {
    p0: { x: px, y: py + 12 },
    p1: { x: px - 22, y: py + 30 },
    p2: { x: px - 36, y: py + 10 },
    p3: { x: px - 48, y: py + 24 }
  };
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * ARDEN-ROSIE KONE-REYNOLDS - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Arden-Rosie.
 *
 * Physical Dimensions:
 * - Shoulder Height: 5 feet 1.5 inches (61.5 inches / 156.21 cm)
 * - Body Width: 38.0 inches (96.52 cm)
 * - Body Length (excluding head/tail): 78.0 inches (198.12 cm)
 * - Full Body Length (with head & tail): 115.4 inches (293.12 cm)
 * - Tail Length: 23.4 inches (59.44 cm)
 * - Head Width: 36.5 inches (92.71 cm)
 * - Head Height: 40.0 inches (101.60 cm)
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
const a = (78.0 * 0.0254) / 2;

// half-length ~ 0.9906 m
const b = (38.0 * 0.0254) / 2;

// half-width ~ 0.4826 m
const c = (61.5 * 0.0254) / 2;

// half-height ~ 0.78105 m

// 2. Tri-axial ellipsoid volumetric displacement integral: V = (4/3) * pi * a * b * c
const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 1.565 m^3

// 3. Opossum tissue density constant: rho ~ 1042 kg/m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// ~ 1109.0 kg

// 4. Moment of inertia tensor for tri-axial solid ellipsoid:
const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const ARDEN_ROSIE_MORPHOMETRICS: MorphometricProfile = {
  name: "Arden-Rosie Kone-Reynolds",
  id: "arden_rosie",
  shoulderHeightInches: 61.5,
  bodyWidthInches: 38.0,
  bodyLengthInches: 78.0,
  fullBodyLengthInches: 115.4,
  headWidthInches: 36.5,
  headHeightInches: 40.0,
  tailLengthInches: 23.4,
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
 * ARDEN-ROSIE KONE-REYNOLDS - UNIT V: LORE, LINEAGE & ECOSYSTEM TAXONOMY
 * ============================================================================
 * Anthropological lore, sovereign Babylon-Free declarations, passel kinship
 * matrices, and mathematical analysis roles for Arden-Rosie Kone-Reynolds.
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

export const ARDEN_ROSIE_LORE: LoreProfile = {
  title: "Master Technician & Mathematical Analyst",
  fullName: "Arden-Rosie Kone-Reynolds",
  passelAffiliation: "Kone-Reynolds Passel",
  sovereigntyStatus: "Babylon-Free Sovereign Mount",
  kinshipNetwork: [
    {
      name: "Dagmar Kone-Reynolds",
      relation: "Kin",
      passelRole: "Environmental Auditor, Community Advocate & Anti-Pollution Specialist",
      shoulderHeightInches: 68.5
    },
    {
      name: "Roxanne Kone-Reynolds",
      relation: "Kin",
      passelRole: "Factory Safety Manager & Industrial Integrity Advocate",
      shoulderHeightInches: 72.0
    },
    {
      name: "Ruth Kone-Reynolds",
      relation: "Kin",
      passelRole: "Master Botanist, Educator & Certified Store Cashier",
      shoulderHeightInches: 72.0
    },
    {
      name: "Rudy Kone-Reynolds",
      relation: "Brother",
      passelRole: "Acrobatic Tactician & High-Precision Compact Jack",
      shoulderHeightInches: 43.5 // 3' 7.5"
    },
    {
      name: "Drake Kone-Reynolds",
      relation: "Brother",
      passelRole: "Heavy Industrial Crafter & Defensive Trail Sentinel",
      shoulderHeightInches: 47.0
    }
  ],
  vocation: [
    "Mathematical Analyst & Signal Technician",
    "Holistic Education & Logic Instructor",
    "Precision Agile Mountain Steed",
    "Architectural Acoustic Surveyor"
  ],
  ecologicalSanctuaryBiome: "Limestone Valley Observatories & Alpine Geodetic Stations",
  ethicalPrinciples: [
    "Unyielding Standard of Computer Science & Discrete Mathematics: Rejection of pseudoscience, shortcuts, and speculative assumptions.",
    "Babylon-Free Sovereignty: Opposing corporate software bloat, black-box algorithms, and extractive commercial platforms.",
    "Holistic Pedagogical Ethics: Empowering riders and students with verified physical first-principles and reproducible logic.",
    "Compact Architectural Agility: Calibrated dimensions providing agile navigation in confined ancient library vaults."
  ],
  riderBondingProtocol:
    "Mounting Arden-Rosie requires an intentional alignment with her analytical posture. Standing at 5 feet 1.5 inches at the withers, she maintains a centered stance. Riders who respect her swift, precise gait (1.56 Hz) benefit from her extraordinary cornering agility and near-zero lateral drift across high limestone ledges.",
  historicalRecord:
    "Arden-Rosie emerged as the chief scientific mind of the Kone-Reynolds passel during the Great Archive Reconstruction. When industrial cartels sought to wipe out open-source engineering records, Arden-Rosie calculated topological escape routes through limestone caves, preserving millennia of geometric, agricultural, and astronomical manuscripts. Adorned with gold earrings and her iconic heart charm, she embodies pure analytical brilliance married to uncorrupted sovereign dedication."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface ArdenRosieUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof ARDEN_ROSIE_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateArdenRosieGaitState;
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
    tailControlPoints: typeof getArdenRosieTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const ARDEN_ROSIE_UNITS: ArdenRosieUnitsPackage = {
  UnitI_Morphometrics: ARDEN_ROSIE_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: ARDEN_ROSIE_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateArdenRosieGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: ARDEN_ROSIE_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    torsoDiamondLattice: generateTorsoDiamondLattice,
    tailControlPoints: getArdenRosieTailControlPoints
  },
  UnitV_Lore: ARDEN_ROSIE_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const ArdenRosieOpossum = {
  draw3D: drawArdenRosie3D,
  draw2D: drawArdenRosie2D,
  getPixelationSettings: getArdenRosiePixelationSettings,
  drawPolygons: drawArdenRosiePolygons,
  playChatter: playArdenRosieElegantChatter,
  Units: ARDEN_ROSIE_UNITS,
  metadata: {
    themeColor: "#fff7ed",
    textColor: "text-orange-100",
    particleColor: "rgba(255, 247, 237, 0.4)",
  }
};

