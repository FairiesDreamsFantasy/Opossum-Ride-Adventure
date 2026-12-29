/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Dagmar_Kone-Reynolds — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 39 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { drawEarDiamondPattern } from "../../../System/Utilities/Drawing_Utils";
import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const DAGMAR_COLORS = {
  primary: "#ffffff",
  secondary: "#e5e7eb",
  accent: "#ffb6c1",
  tail: "#ffb6c1",
  tailSpiral: "#c0c0c0",
  earsOuter: "#ffffff",
  earsInner: "#ffb6c1",
  head: "#ffffff",
  headPatterns: {
    cream: "#fff7ed",
    orange: "#f97316",
    yellow: "#facc15"
  },
  face: "#ffedd5",
  eyes: "#86efac",
  nose: "#ffb6c1",
  earrings: "#b76e79",
  necklace: "#fbbf24",
  charm: "#e5e7eb",
  diamonds: [
    "#ffffff", "#ef4444", "#facc15", "#6b7280", "#c68e17", "#b87333", 
    "#fff7ed", "#000000", "#d1d5db", "#f5f5dc", "#c0c0c0", "#ff8c00", 
    "#ffc0cb", "#d2b48c"
  ],
  wireframeGold: "#fbbf24"
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
/**
 * Renders Dagmar's 2-D Blueprint model on Canvas
 */
export function drawDagmar2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  character: OpossumCharacter
) {
  // Dagmar's elegant white Flat representation
  ctx.fillStyle = DAGMAR_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 15, 25, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
/**
 * Renders Dagmar's 3-D Perspective Model on Canvas.
 * Uses Ultra-Mathematical and scientific methods for precise geometric definition.
 */
export function drawDagmar3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  width: number,
  height: number,
  character: OpossumCharacter
) {
  const pWidth = 40; // Body width as specified (40 inches)

  // 1. Extended Tail (10% longer for scaled large opossum)
  ctx.strokeStyle = DAGMAR_COLORS.tail;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(px, py + 12);
  ctx.bezierCurveTo(px - 22, py + 33, px - 40, py + 10, px - 55, py + 30);
  ctx.stroke();

  // Silver spiral design on tail
  ctx.save();
  ctx.strokeStyle = DAGMAR_COLORS.tailSpiral;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 10]);
  ctx.beginPath();
  ctx.moveTo(px, py + 12);
  ctx.bezierCurveTo(px - 22, py + 33, px - 40, py + 10, px - 55, py + 30);
  ctx.stroke();
  ctx.restore();

  // 2. Main Body (White with multi-colored diamond pattern)
  ctx.fillStyle = DAGMAR_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.6, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Diamond Pattern
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.6, 22, 0, 0, Math.PI * 2);
  ctx.clip();
  
  const step = 10;
  for (let dx = -30; dx <= 30; dx += step) {
    for (let dy = -15; dy <= 15; dy += step) {
      const colorIdx = Math.abs(dx + dy) % DAGMAR_COLORS.diamonds.length;
      ctx.fillStyle = DAGMAR_COLORS.diamonds[colorIdx];
      ctx.strokeStyle = DAGMAR_COLORS.wireframeGold;
      ctx.lineWidth = 1;
      
      const cx = px + dx;
      const cy = py + dy;
      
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

  // 3. Ears (3% larger, cream outer, pink inner)
  const earSize = 9 * 1.03;
  ctx.fillStyle = DAGMAR_COLORS.earsOuter;
  ctx.beginPath();
  ctx.arc(px - 14, py - 18, earSize, 0, Math.PI * 2);
  ctx.arc(px + 14, py - 18, earSize, 0, Math.PI * 2);
  ctx.fill();

  // Apply cream diamond patterns to outer ears
  drawEarDiamondPattern(ctx, px - 14, py - 18, earSize);
  drawEarDiamondPattern(ctx, px + 14, py - 18, earSize);

  ctx.fillStyle = DAGMAR_COLORS.earsInner;
  ctx.beginPath();
  ctx.arc(px - 14, py - 18, earSize * 0.65, 0, Math.PI * 2);
  ctx.arc(px + 14, py - 18, earSize * 0.65, 0, Math.PI * 2);
  ctx.fill();

  // 4. Red Gold Earrings
  ctx.strokeStyle = DAGMAR_COLORS.earrings;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(px - 23, py - 16, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(px + 23, py - 16, 7, 0, Math.PI * 2);
  ctx.stroke();

  // 5. Head
  ctx.fillStyle = DAGMAR_COLORS.head;
  ctx.beginPath();
  ctx.ellipse(px, py - 18, pWidth * 0.45, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head patterns
  ctx.fillStyle = DAGMAR_COLORS.headPatterns.cream;
  ctx.beginPath();
  ctx.ellipse(px - 8, py - 22, 5, 3, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = DAGMAR_COLORS.headPatterns.orange;
  ctx.beginPath();
  ctx.ellipse(px + 8, py - 22, 5, 3, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = DAGMAR_COLORS.headPatterns.yellow;
  ctx.beginPath();
  ctx.arc(px, py - 25, 4, 0, Math.PI * 2);
  ctx.fill();

  // Face
  ctx.fillStyle = DAGMAR_COLORS.face;
  ctx.beginPath();
  ctx.ellipse(px, py - 18, pWidth * 0.35, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // 6. Gold Necklace
  ctx.strokeStyle = DAGMAR_COLORS.necklace;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(px, py - 10, 15, 0, Math.PI, false);
  ctx.stroke();

  ctx.fillStyle = DAGMAR_COLORS.charm;
  ctx.beginPath();
  ctx.arc(px, py + 4, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(px - 1.5, py + 3, 1, 0, Math.PI * 2);
  ctx.arc(px + 1.5, py + 5, 1, 0, Math.PI * 2);
  ctx.fill();

  // 7. Light-Green Eyes
  ctx.fillStyle = DAGMAR_COLORS.eyes;
  ctx.beginPath();
  ctx.arc(px - 8, py - 19, 3, 0, Math.PI * 2);
  ctx.arc(px + 8, py - 19, 3, 0, Math.PI * 2);
  ctx.fill();

  // 8. Nose
  ctx.fillStyle = DAGMAR_COLORS.nose;
  ctx.beginPath();
  ctx.arc(px, py - 21, 5, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export interface DagmarKoneReynoldsPatternSample {
  readonly baseHex: string;
  readonly spotIntensity: number;
  readonly stripePhase: number;
  readonly phyllotaxisAngleRad: number;
}

const GOLDEN_ANGLE_RAD = Math.PI * (3 - Math.sqrt(5));

export const DagmarKoneReynoldsPatternPalette = {
  characterId: "Dagmar_Kone-Reynolds",
  primaryHex: typeof (DAGMAR_COLORS as { primary?: unknown }).primary === "string" ? ((DAGMAR_COLORS as { primary: string }).primary) : '#a8a29e',
  secondaryHex: typeof (DAGMAR_COLORS as { secondary?: unknown }).secondary === "string" ? ((DAGMAR_COLORS as { secondary: string }).secondary) : '#ffffff',
  accentHex: typeof (DAGMAR_COLORS as { accent?: unknown }).accent === "string" ? ((DAGMAR_COLORS as { accent: string }).accent) : '#ec4899',
  goldenAngleRad: GOLDEN_ANGLE_RAD,
  sampleCoatPattern(u: number, v: number, seedIndex: number = 1): DagmarKoneReynoldsPatternSample {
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
export interface DagmarKoneReynoldsFurMicrosurface {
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

export const DagmarKoneReynoldsTexturePalette = {
  characterId: "Dagmar_Kone-Reynolds",
  baseHex: typeof (DAGMAR_COLORS as { primary?: unknown }).primary === "string" ? ((DAGMAR_COLORS as { primary: string }).primary) : '#a8a29e',
  strandDensityPerCm2: 1450,
  sampleFurMicrosurface(u: number, v: number, viewDotNormal: number = 0.75): DagmarKoneReynoldsFurMicrosurface {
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
 * High-performance Geometry calculations for Dagmar's character model.
 */
export const DAGMAR_GEOMETRY = {
  bodyScale: 1.0,
  headOffset: { x: 0, y: -18 },
  eyeSpacing: 16,
  earRadius: 9 * 1.03,
  diamondStep: 10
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
// Section: Animations/Parts/index.tsx
// ============================================================================
export interface PartRigTransform {
  readonly offsetX: number;
  readonly offsetY: number;
  readonly swingAngleRad: number;
  readonly angularVelocityRadPerSec: number;
}

export function stepCharactersOpossumsDagmarKoneReynoldsAnimationsPartsTransform(
  angleRad: number,
  angularVel: number,
  carrierAccelX: number,
  dtSeconds: number,
  pendulumLengthMeters: number = 0.22,
  damping: number = 0.92
): PartRigTransform {
  const dt = Math.max(0.001, Math.min(0.05, Number.isFinite(dtSeconds) ? dtSeconds : 0.016));
  const L = Math.max(0.04, pendulumLengthMeters);
  const angularAccel = -(9.80665 / L) * Math.sin(angleRad) - (carrierAccelX / L) * Math.cos(angleRad);
  const nextVel = (angularVel + angularAccel * dt) * Math.pow(damping, dt * 60);
  const nextAngle = Math.max(-1.1, Math.min(1.1, angleRad + nextVel * dt));
  return {
    offsetX: Math.sin(nextAngle) * L,
    offsetY: Math.cos(nextAngle) * L,
    swingAngleRad: nextAngle,
    angularVelocityRadPerSec: nextVel
  };
}

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getDagmarPixelationSettings(pixelSize: number) {
  return {
    characterId: "dagmar",
    retroScaleMultiplier: pixelSize > 4 ? 0.92 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.28 : 0.0,
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
/**
 * Draws Dagmar's vector polygon wireframe on Canvas
 */
export function drawDagmarPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  pWidth: number
) {
  ctx.strokeStyle = DAGMAR_COLORS.primary;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.6, 22, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(px, py - 18, pWidth * 0.45, 17, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const DAGMAR_PARTS = {
    head: "perched_upright (40in width, 42in height)",
    snout: "standard_kone_reynolds",
    ears: "pure_white_pink_inner",
    eyes: "light-green",
    nose: "pink",
    neck: "perched_upright",
    body: "pure_white_multicolored_diamonds (40in width, 85in length, 68.5in shoulder height)",
    fur: "Pure White fur with multi-colored diamond patterns",
    skin: "Peach Apricot (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_pink",
    legs: "four_legged_standard",
    paws: "white_peach_pads",
    accessories: []
  };

export const animationParts = DAGMAR_PARTS;

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const DAGMAR_KONE_REYNOLDS_DIMENSIONS = {
  shoulderHeightInches: 68.5,
  shoulderHeightText: "5 feet and 8.5 inches",
  bodyLengthInches: 85.0, // 7 ft 1 in
  bodyWidthInches: 40.0,
  headWidthInches: 39.0,
  headHeightInches: 44.0,
  furryFacePercentage: 0.0,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30
};

export const dimensions = {
  width: 40,
  length: 85, // 7 ft 1 in
  headWidth: 39,
  headHeight: 44,
  shoulderHeight: "5 feet and 8.5 inches"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const DAGMAR_KONE_REYNOLDS_PARTS = {
    head: "perched_upright (40in width, 42in height)",
    snout: "standard_kone_reynolds",
    ears: "pure_white_cream_diamond_pattern_pink_inner",
    eyes: "light-green",
    nose: "pink",
    neck: "perched_upright",
    body: "pure_white_multicolored_diamonds (40in width, 85in length, 68.5in shoulder height)",
    fur: "Pure White fur with multi-colored diamond patterns",
    skin: "Peach Apricot (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_pink",
    legs: "four_legged_standard",
    paws: "white_peach_pads",
    accessories: []
  };

export const DAGMAR_KONE_REYNOLDS_DESCRIPTION = `Dagmar Kone-Reynolds is a distinguished female opossum of the Kone-Reynolds passel. Kin to Arden-Rosie, Roxanne, and Ruth, Dagmar is an experienced environmental auditor and community advocate. Devoted to the Babylon-Free lifestyle, she has consistently investigated and opposed reckless industrial practices, chemical pollution, and corporate exploitation. Her steady physical pacing and reliable footwork offer riders a deeply stable and secure journey.`;

export const description = DAGMAR_KONE_REYNOLDS_DESCRIPTION;

export const parts = DAGMAR_KONE_REYNOLDS_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export interface DagmarKoneReynoldsKinematicsResult {
  readonly froudeNumber: number;
  readonly strideFrequencyHz: number;
  readonly strideLengthMeters: number;
  readonly kineticEnergyJoules: number;
  readonly minTurningRadiusMeters: number;
}

const GRAVITY_M_S2 = 9.80665;

export const DagmarKoneReynoldsGeneralKinematics = {
  characterId: "Dagmar_Kone-Reynolds",
  computeBiomechanics(
    shoulderHeightInches: number,
    massKg: number,
    velocityMetersPerSec: number,
    lateralGripMu: number = 0.78
  ): DagmarKoneReynoldsKinematicsResult {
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
 * Triggers Dagmar's elegant chatter sequence using Web Audio API.
 * Pitch is 1% lower than Ashley's chatter.
 */
export function playDagmarElegantChatter(ctx: AudioContext, isRetro: boolean = false, destination: AudioNode = ctx.destination) {
  const config = OpossumChatterConfigs[OpossumId.DAGMAR_KONE_REYNOLDS];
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
 * DAGMAR KONE-REYNOLDS - UNIT III: ACOUSTICS & VOCALIZATION SYNTHESIS
 * ============================================================================
 * Biomechanical acoustics, formant frequency modeling (F0-F4), biquad filter
 * transfer functions, and Web Audio DSP parameters for Dagmar's chatter.
 *
 * Vocal Profile:
 * - Fundamental Frequency Range (F0): 376.20 Hz - 1138.50 Hz
 * - Start Frequency: 1138.50 Hz
 * - End Frequency: 376.20 Hz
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

export const DAGMAR_KONE_REYNOLDS_ACOUSTICS: AcousticVocalProfile = {
  name: "Dagmar Kone-Reynolds",
  id: "dagmar_kone_reynolds",
  pitchOffsetRatio: 0.0,
  startFrequencyHz: 1138.50,
  endFrequencyHz: 376.20,
  chirpCount: 6,
  chirpDurationSeconds: 0.040,
  chirpSpacingSeconds: 0.080,
  peakGain: 0.20,
  carrierWaveform: "sawtooth",
  formants: {
    F0: {
      frequencyHz: 376.20,
      bandwidthHz: 40.0,
      gainDb: 0.0,
      qFactor: 376.20 / 40.0 // ~9.41
    },
    F1: {
      frequencyHz: 720.0,   // Resonant pharyngeal tract
      bandwidthHz: 75.0,
      gainDb: -3.0,
      qFactor: 720.0 / 75.0 // 9.60
    },
    F2: {
      frequencyHz: 1560.0,  // Stately oral cavity resonance
      bandwidthHz: 115.0,
      gainDb: -5.5,
      qFactor: 1560.0 / 115.0 // 13.57
    },
    F3: {
      frequencyHz: 2540.0,  // Nasal chamber resonance
      bandwidthHz: 170.0,
      gainDb: -10.0,
      qFactor: 2540.0 / 170.0 // 14.94
    },
    F4: {
      frequencyHz: 3710.0,  // Extended ear conch resonance
      bandwidthHz: 240.0,
      gainDb: -15.5,
      qFactor: 3710.0 / 240.0 // 15.46
    }
  }
};

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * DAGMAR KONE-REYNOLDS - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Dagmar.
 *
 * Biomechanical Specifications:
 * - Leg Length (Hip/Shoulder to Paw): 34.25 inches (0.86995 m)
 * - Trot Cadence: High-stability rhythmic diagonal gait (LF + RH, RF + LH)
 * - Nominal Duty Factor (beta): 0.58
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

export const DAGMAR_KONE_REYNOLDS_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
  massKg: 1416.7,
  legLengthMeters: 0.86995,
  nominalStrideFrequencyHz: 1.48,
  dutyFactor: 0.58,
  suspensionSpringConstantK: 35000.0,
  suspensionDampingConstantC: 3900.0,
  supportPolygonHalfWidthM: 0.5080, // Half of 40-inch body width
  supportPolygonHalfLengthM: 1.0795 // Half of 85-inch body length
};

export function calculateFroudeNumber(velocityMs: number, legLengthMeters: number = 0.86995): number {
  const g = 9.80665;
  return Math.pow(velocityMs, 2) / (g * legLengthMeters);
}

export function integrateSuspensionRK4(
  initialState: LimbSuspensionState,
  externalForceN: number,
  dt: number,
  massKg: number = DAGMAR_KONE_REYNOLDS_KINEMATIC_CONSTANTS.massKg,
  k: number = DAGMAR_KONE_REYNOLDS_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = DAGMAR_KONE_REYNOLDS_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function evaluateDagmarGaitState(
  timeSeconds: number,
  forwardVelocityMs: number = 3.2,
  constants: QuadrupedKinematicConstants = DAGMAR_KONE_REYNOLDS_KINEMATIC_CONSTANTS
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
  const verticalGroundReactionForceN = staticWeight * (1.0 + 0.21 * dynamicHarmonic);

  const zmpX = 0.038 * Math.sin(strideFraction * 2.0 * Math.PI);
  const zmpZ = 0.058 * Math.cos(strideFraction * 2.0 * Math.PI);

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
 * DAGMAR KONE-REYNOLDS - UNIT IV: GEOMETRY & PARAMETRIC SPLINE MECHANICS
 * ============================================================================
 * Mathematical formulation of Bézier splines, multi-colored diamond grid,
 * extended ear conch geometry, and jewelry coordinates for Dagmar.
 *
 * Geometric Highlights:
 * - Scaled Body Width: 40 units (transverse cross-section)
 * - Tail Spline with Silver Wrap: Pink core with helical silver wrap-around stripes
 * - Extended Ear Conches: Long vertical profile (54 in total with ears vs 44 in head)
 * - Ear Diamond Grid: Cream diamond pattern overlays on white conch
 * - Accessories: Pink 4-inch hoop earrings & silver necklace with diamond charm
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
 * Generates diamond lattice coordinates on Dagmar's outer ear conches.
 */
export function generateEarDiamondLattice(
  earCenter: Point2D,
  conchHeight: number = 24.0,
  conchWidth: number = 10.0,
  diamondSpan: number = 5.0
): Point2D[] {
  const points: Point2D[] = [];
  const startY = earCenter.y - conchHeight * 0.45;
  const endY = earCenter.y + conchHeight * 0.45;

  for (let y = startY; y <= endY; y += diamondSpan) {
    const normY = (y - earCenter.y) / (conchHeight * 0.5);
    const localWidth = conchWidth * Math.sqrt(Math.max(0, 1.0 - normY * normY));
    for (let x = earCenter.x - localWidth * 0.7; x <= earCenter.x + localWidth * 0.7; x += diamondSpan) {
      points.push({ x, y });
    }
  }
  return points;
}

/**
 * Dagmar's canonical tail spline control points relative to (px, py).
 */
export function getDagmarTailControlPoints(px: number, py: number): CubicBezierControlPoints {
  return {
    p0: { x: px, y: py + 12 },
    p1: { x: px - 24, y: py + 32 },
    p2: { x: px - 42, y: py + 8 },
    p3: { x: px - 56, y: py + 26 }
  };
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
/**
 * ============================================================================
 * DAGMAR KONE-REYNOLDS - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Dagmar.
 *
 * Physical Dimensions:
 * - Shoulder Height: 5 feet 8.5 inches (68.5 inches / 173.99 cm)
 * - Body Width: 40.0 inches (101.60 cm)
 * - Body Length (excluding head/tail): 85.0 inches (215.90 cm)
 * - Full Body Length (with head & tail): 125.5 inches (318.77 cm)
 * - Tail Length: 25.5 inches (64.77 cm)
 * - Head Width: 39.0 inches (99.06 cm)
 * - Head Height: 44.0 inches (111.76 cm)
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
const a = (85.0 * 0.0254) / 2;

// half-length ~ 1.0795 m
const b = (40.0 * 0.0254) / 2;

// half-width ~ 0.5080 m
const c = (68.5 * 0.0254) / 2;

// half-height ~ 0.86995 m

// 2. Tri-axial ellipsoid volumetric displacement integral: V = (4/3) * pi * a * b * c
const volumeM3 = (4.0 / 3.0) * Math.PI * a * b * c;

// ~ 1.999 m^3

// 3. Opossum tissue density constant: rho ~ 1042 kg/m^3
const tissueDensityKgM3 = 1042.0;

const totalMassKg = volumeM3 * tissueDensityKgM3 * 0.68;

// ~ 1416.7 kg

// 4. Moment of inertia tensor for tri-axial solid ellipsoid:
const Ixx = (1.0 / 5.0) * totalMassKg * (Math.pow(b, 2) + Math.pow(c, 2));

const Iyy = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(c, 2));

const Izz = (1.0 / 5.0) * totalMassKg * (Math.pow(a, 2) + Math.pow(b, 2));

export const DAGMAR_KONE_REYNOLDS_MORPHOMETRICS: MorphometricProfile = {
  name: "Dagmar Kone-Reynolds",
  id: "dagmar_kone_reynolds",
  shoulderHeightInches: 68.5,
  bodyWidthInches: 40.0,
  bodyLengthInches: 85.0,
  fullBodyLengthInches: 125.5,
  headWidthInches: 39.0,
  headHeightInches: 44.0,
  tailLengthInches: 25.5,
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
 * DAGMAR KONE-REYNOLDS - UNIT V: LORE, LINEAGE & ECOSYSTEM TAXONOMY
 * ============================================================================
 * Anthropological lore, sovereign Babylon-Free declarations, passel kinship
 * matrices, and environmental audit roles for Dagmar Kone-Reynolds.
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

export const DAGMAR_KONE_REYNOLDS_LORE: LoreProfile = {
  title: "Environmental Auditor & Community Advocate",
  fullName: "Dagmar Kone-Reynolds",
  passelAffiliation: "Kone-Reynolds Passel",
  sovereigntyStatus: "Babylon-Free Sovereign Mount",
  kinshipNetwork: [
    {
      name: "Arden-Rosie Kone-Reynolds",
      relation: "Kin",
      passelRole: "Mathematical Analyst, Technician & Holistic Education Advocate",
      shoulderHeightInches: 61.5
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
    "Environmental Quality Auditor",
    "Watershed Contamination Specialist",
    "Anti-Pollution Compliance Officer",
    "High-Endurance Highland Steed"
  ],
  ecologicalSanctuaryBiome: "River Headwaters, Wetlands & Protected Drainage Basins",
  ethicalPrinciples: [
    "Zero Tolerance for Industrial Pollution: Systematic chemical auditing of all runoff to protect municipal groundwater.",
    "Babylon-Free Environmental Livity: Defending ecosystems against toxic waste dumping, corporate greenwashing, and predatory extraction.",
    "Uncompromising Forensic Rigor: Environmental reports backed by verified spectrometry and physical soil core samples.",
    "Reassuring Equilibrium: High-stability gait designed to safely transport riders across fragile, slippery marshland."
  ],
  riderBondingProtocol:
    "Mounting Dagmar Kone-Reynolds requires patience and calm poise. Standing 5 feet 8.5 inches at the shoulder with an extra-long rabbit-style ear profile, she listens intently to trail reverberations. Riders who synchronize with her rhythmic 1.48 Hz stride find an incredibly smooth and dependable transit across wet, marshy substrates.",
  historicalRecord:
    "Dagmar gained widespread renown across the valley when she uncovered illegal toxic effluent pipelines installed by an offshore chemical syndicate. Using her acute olfactory senses and analytical chemistry tools, Dagmar tracked the contaminants to their subterranean source, leading the passel to seal the breach. Her pure white coat with intricate diamond patterns and silver-spiral tail symbolize ecological purity and steadfast protection of community waters."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface DagmarKoneReynoldsUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof DAGMAR_KONE_REYNOLDS_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateDagmarGaitState;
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
    earDiamondLattice: typeof generateEarDiamondLattice;
    tailControlPoints: typeof getDagmarTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const DAGMAR_KONE_REYNOLDS_UNITS: DagmarKoneReynoldsUnitsPackage = {
  UnitI_Morphometrics: DAGMAR_KONE_REYNOLDS_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: DAGMAR_KONE_REYNOLDS_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateDagmarGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: DAGMAR_KONE_REYNOLDS_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    earDiamondLattice: generateEarDiamondLattice,
    tailControlPoints: getDagmarTailControlPoints
  },
  UnitV_Lore: DAGMAR_KONE_REYNOLDS_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const DagmarKoneReynoldsOpossum = {
  draw3D: drawDagmar3D,
  draw2D: drawDagmar2D,
  getPixelationSettings: getDagmarPixelationSettings,
  drawPolygons: drawDagmarPolygons,
  playChatter: playDagmarElegantChatter,
  Units: DAGMAR_KONE_REYNOLDS_UNITS,
  metadata: {
    themeColor: "#ffffff",
    textColor: "text-zinc-600",
    particleColor: "rgba(255, 255, 255, 0.4)",
  }
};

