/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Ruth_Kone-Reynolds — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 23 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { drawEarDiamondPattern } from "../../../System/Utilities/Drawing_Utils";
import { OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const RUTH_COLOR_PALETTE = {
  furColor: "#f472b6", // Pink
  furAccent: "#ec4899",
  skinColor: "#3d2712", // Dark-Brown (honey-toned)
  faceColor: "#3d2712",
  eyeColor: "#38bdf8", // Sky Blue
  noseColor: "#fbcfe8", // Light Pink (no nostrils)
  tailColor: "#f472b6", // Pink
  outerEarColor: "#f472b6", // Pink
  innerEarColor: "#78350f", // Reddish-brown
  pawColor: "#f97316", // Orange
  accessoryColor: "#eab308", // Yellow earrings / necklace
  goldCharmColor: "#fbbf24",
  flowerColors: [
    "#eab308", // yellow
    "#3b82f6", // blue
    "#ef4444", // red
    "#ffffff", // white
    "#8b5cf6", // violet
    "#22c55e", // green
    "#4338ca", // indigo
    "#fef3c7", // cream
    "#e9d5ff", // lavender
    "#10b981", // emerald
    "#84cc16", // yellow-green
    "#f97316", // red-orange
    "#06b6d4", // blue-green
    "#7c3aed", // blue-violet
    "#db2777", // red-violet
    "#fbcfe8", // light-pink
    "#1e3a8a", // dark-blue
    "#fbbf24", // gold
    "#94a3b8", // silver
    "#cd7f32", // bronze
    "#d97706", // amber
    "#f5f5dc", // beige
    "#ea580c", // saffron
    "#f59e0b", // marigold
    "#ffdab9"  // peach
  ]
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
export function drawRuth2D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.fillStyle = RUTH_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 18, 28, 0, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
export function drawRuth3D(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  // Pink flexible winding tail
  ctx.strokeStyle = RUTH_COLOR_PALETTE.tailColor;
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y + 12);
  ctx.bezierCurveTo(x - 24, y + 32, x - 40, y + 12, x - 52, y + 28);
  ctx.stroke();

  // Pink Fur Body (45 in width)
  ctx.fillStyle = RUTH_COLOR_PALETTE.furColor;
  ctx.beginPath();
  ctx.ellipse(x, y, 45 * 0.62, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draw floral accents across the coat
  const flowerOffsets = [
    { dx: -18, dy: -6, color: RUTH_COLOR_PALETTE.flowerColors[0] },
    { dx: -6, dy: 4, color: RUTH_COLOR_PALETTE.flowerColors[1] },
    { dx: 8, dy: -8, color: RUTH_COLOR_PALETTE.flowerColors[2] },
    { dx: 18, dy: 6, color: RUTH_COLOR_PALETTE.flowerColors[9] },
    { dx: -12, dy: 10, color: RUTH_COLOR_PALETTE.flowerColors[12] },
    { dx: 6, dy: 12, color: RUTH_COLOR_PALETTE.flowerColors[17] }
  ];
  flowerOffsets.forEach(fl => {
    ctx.fillStyle = fl.color;
    ctx.beginPath();
    ctx.arc(x + fl.dx, y + fl.dy, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.5;
    ctx.stroke();
  });

  // Outer Ears (Pink with rainbow diamond hints), Inner Ears (Reddish-brown)
  ctx.fillStyle = RUTH_COLOR_PALETTE.outerEarColor;
  ctx.beginPath();
  ctx.arc(x - 16, y - 20, 10, 0, Math.PI * 2);
  ctx.arc(x + 16, y - 20, 10, 0, Math.PI * 2);
  ctx.fill();

  // Rainbow Diamond Patterns
  drawEarDiamondPattern(ctx, x - 16, y - 20, 10, RUTH_COLOR_PALETTE.flowerColors);
  drawEarDiamondPattern(ctx, x + 16, y - 20, 10, RUTH_COLOR_PALETTE.flowerColors);

  ctx.fillStyle = RUTH_COLOR_PALETTE.innerEarColor;
  ctx.beginPath();
  ctx.arc(x - 16, y - 20, 6.2, 0, Math.PI * 2);
  ctx.arc(x + 16, y - 20, 6.2, 0, Math.PI * 2);
  ctx.fill();

  // Head (43.33 in width, 44.88 in height) - Perched on top of neck, Dark-brown face (0% furry)
  ctx.fillStyle = RUTH_COLOR_PALETTE.faceColor;
  ctx.beginPath();
  ctx.ellipse(x, y - 16, 43.33 * 0.44, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sky Blue Eyes
  ctx.fillStyle = RUTH_COLOR_PALETTE.eyeColor;
  ctx.beginPath();
  ctx.arc(x - 9, y - 17, 3.4, 0, Math.PI * 2);
  ctx.arc(x + 9, y - 17, 3.4, 0, Math.PI * 2);
  ctx.fill();

  // Eye highlights
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x - 10, y - 18, 1, 0, Math.PI * 2);
  ctx.arc(x + 8, y - 18, 1, 0, Math.PI * 2);
  ctx.fill();

  // Light Pink Nose (no nostrils)
  ctx.fillStyle = RUTH_COLOR_PALETTE.noseColor;
  ctx.beginPath();
  ctx.arc(x, y - 21, 5, 0, Math.PI * 2);
  ctx.fill();

  // Accessories: 4-inch Yellow Earrings & Yellow chain necklace with Gold Flower charm
  ctx.strokeStyle = RUTH_COLOR_PALETTE.accessoryColor;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(x - 22, y - 16, 3.5, 0, Math.PI * 2);
  ctx.arc(x + 22, y - 16, 3.5, 0, Math.PI * 2);
  ctx.stroke();

  // Necklace
  ctx.beginPath();
  ctx.arc(x, y - 4, 12, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
  // Gold Flower Charm
  ctx.fillStyle = RUTH_COLOR_PALETTE.goldCharmColor;
  ctx.beginPath();
  ctx.arc(x, y + 8, 3, 0, Math.PI * 2);
  ctx.fill();

  // Orange Paws
  ctx.fillStyle = RUTH_COLOR_PALETTE.pawColor;
  ctx.beginPath();
  ctx.ellipse(x - 14, y + 22, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 14, y + 22, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Accessories/index.tsx
// ============================================================================
export const RUTH_ACCESSORIES = {
  hasAccessories: true,
  earrings: "4-inch diameter yellow hoop earrings",
  necklace: "yellow chain necklace with gold flower charm",
  items: ["yellow_earrings_4in", "yellow_chain_necklace", "gold_flower_charm"]
};

// ============================================================================
// Section: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================
export const RUTH_PATTERN_PALETTE = {
  patternType: "Multi_Color_25_Flower_Grid",
  flowerDiameterInches: 4.0,
  flowerBorderWidthCm: 0.5,
  flowerSpacingCm: 0.78,
  earPattern: "Rainbow_Diamond_Grid_1cm"
};

// ============================================================================
// Section: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================
export const RUTH_TEXTURE_PALETTE = {
  pelageDensity: 0.98,
  roughness: 0.32,
  shadingProfile: "Pink_Floral_Silk"
};

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const RUTH_GEOMETRY = {
  aspectRatio: 96.0 / 45.0,
  headBodyRatio: 43.33 / 96.0,
  torsoHeightScale: 0.62,
  snoutLengthScale: 1.0
};

// ============================================================================
// Section: Animations/Movements/index.tsx
// ============================================================================
export const RUTH_MOVEMENTS = {
  gait: "elegant_trot",
  strideFrequency: 3.4,
  jumpCurve: "parabolic_sine"
};

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getRuthPixelationSettings(blockSize: number) {
  return {
    characterId: "ruth_kone_reynolds",
    retroScaleMultiplier: blockSize > 4 ? 0.94 : 1.0,
    ditherIntensity: blockSize > 1 ? 0.20 : 0
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
export function drawRuthPolygons(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.strokeStyle = RUTH_COLOR_PALETTE.furColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(x, y, 45 * 0.62, 24, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y - 16, 43.33 * 0.44, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
}

// ============================================================================
// Section: Animations/index.tsx
// ============================================================================
export const RUTH_PARTS = {
    head: "perched_upright (43.33in width, 44.88in height)",
    snout: "standard_kone_reynolds",
    ears: "pink_rainbow_diamond_pattern_reddish_brown_inner",
    eyes: "serene_sky_blue",
    nose: "light_pink",
    neck: "perched_serenity",
    body: "pink_25_color_flower_motifs (45in width, 96in length, 72in shoulder height)",
    fur: "Pink fur patterned with 25-color flower motifs (4-inch flower diameter)",
    skin: "Honey Dark-Brown (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_pink",
    legs: "four_legged_tall",
    paws: "orange_padded",
    earrings: "yellow_earrings_4in",
    necklace: "yellow_necklace_gold_flower",
    accessories: [
      "yellow_earrings_4in",
      "yellow_necklace_gold_flower"
    ]
  };

export const RuthAnimations = {
  draw2D: drawRuth2D,
  draw3D: drawRuth3D,
  drawPolygons: drawRuthPolygons,
  getPixelationSettings: getRuthPixelationSettings,
  ColorPalette: RUTH_COLOR_PALETTE,
  Geometry: RUTH_GEOMETRY,
  Parts: RUTH_PARTS,
  Movements: RUTH_MOVEMENTS,
  Accessories: RUTH_ACCESSORIES
};

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const RUTH_KONE_REYNOLDS_DIMENSIONS = {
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
  flowerDiameterInches: 4.0,
  flowerBorderWidthCm: 0.5,
  flowerSpacingCm: 0.78
};

export const dimensions = {
  width: 45.0,
  length: 96.0, // 8 ft
  headWidth: 43.33,
  headHeight: 44.88,
  shoulderHeight: "6 feet"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const RUTH_KONE_REYNOLDS_PARTS = {
    head: "perched_upright (43.33in width, 44.88in height)",
    snout: "standard_kone_reynolds",
    ears: "pink_rainbow_diamond_pattern_reddish_brown_inner",
    eyes: "serene_sky_blue",
    nose: "light_pink",
    neck: "perched_serenity",
    body: "pink_25_color_flower_motifs (45in width, 96in length, 72in shoulder height)",
    fur: "Pink fur patterned with 25-color flower motifs (4-inch flower diameter)",
    skin: "Honey Dark-Brown (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_pink",
    legs: "four_legged_tall",
    paws: "orange_padded",
    earrings: "yellow_earrings_4in",
    necklace: "yellow_necklace_gold_flower",
    accessories: [
      "yellow_earrings_4in",
      "yellow_necklace_gold_flower"
    ]
  };

export const RUTH_KONE_REYNOLDS_DESCRIPTION = `Ruth Kone-Reynolds is a knowledgeable, ecologically conscious female opossum of the Kone-Reynolds passel. Sister to Roxanne Kone-Reynolds and kin to Dagmar and Arden-Rosie, Ruth is a master botanist, educator, and cashier at an authentic store selling certified Babylon-Free goods. Mother to 8 idren whom she lovingly guides in environmental conservation and natural sciences, Ruth rejects institutional materialism and Babylonian norms, maintaining an unwavering commitment to peaceful livity and ecological balance.`;

export const description = RUTH_KONE_REYNOLDS_DESCRIPTION;

export const parts = RUTH_KONE_REYNOLDS_PARTS;

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
export function playRuthChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
): void {
  const config = OpossumChatterConfigs[OpossumId.RUTH_KONE_REYNOLDS];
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
export class RuthKoneReynoldsGeneralEngine {
  public static readonly characterId = "ruth_kone_reynolds";
  public static readonly characterName = "Ruth Kone-Reynolds";

  public static getProfile() {
    return {
      id: "ruth_kone_reynolds",
      name: "Ruth Kone-Reynolds",
      gender: "Female",
      sex: "Female",
      shoulderHeight: RUTH_KONE_REYNOLDS_DIMENSIONS.shoulderHeightText,
      width: RUTH_KONE_REYNOLDS_DIMENSIONS.bodyWidthInches,
      length: RUTH_KONE_REYNOLDS_DIMENSIONS.bodyLengthInches,
      headWidth: RUTH_KONE_REYNOLDS_DIMENSIONS.headWidthInches,
      headHeight: RUTH_KONE_REYNOLDS_DIMENSIONS.headHeightInches,
      color: "Pink",
      eyeColor: "Sky Blue",
      noseColor: "Light Pink",
      tailColor: "Pink",
      innerEarColor: "Reddish-brown",
      outerEarColor: "Pink",
      pawColor: "Orange",
      skinColor: "Dark-Brown",
      headOrientation: "perched on top of her neck",
      description: RUTH_KONE_REYNOLDS_DESCRIPTION,
      strideFrequency: 3.4,
      chatterStartFreq: 1162.377216,
      chatterEndFreq: 402.361344,
      chatterVolume: 0.198,
      isBabylonFree: true,
      isFancyOpossum: true,
      furryFacePercentage: RUTH_KONE_REYNOLDS_DIMENSIONS.furryFacePercentage
    };
  }

  public static render(ctx: CanvasRenderingContext2D, x: number, y: number, is3D: boolean = true): void {
    if (is3D) {
      RuthAnimations.draw3D(ctx, x, y);
    } else {
      RuthAnimations.draw2D(ctx, x, y);
    }
  }

  public static vocalize(ctx: AudioContext, destination?: AudioNode): void {
    playRuthChatter(ctx, false, destination);
  }
}

// ============================================================================
// Section: Sounds/Synthesizer/index.ts
// ============================================================================
export const RuthSynthesizer = {
  playChatter: playRuthChatter,
  baseFrequency: 1162.377216,
  endFrequency: 402.361344,
  strideFrequency: 3.4
};

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
/**
 * ============================================================================
 * RUTH KONE-REYNOLDS - UNIT III: ACOUSTICS & VOCALIZATION SYNTHESIS
 * ============================================================================
 * Biomechanical acoustics, formant frequency modeling (F0-F4), biquad filter
 * transfer functions, and Web Audio DSP parameters for Ruth's chatter.
 *
 * Vocal Profile:
 * - Fundamental Frequency Range (F0): 402.36 Hz - 1162.38 Hz (-10.5864% offset)
 * - Start Frequency: 1162.377216 Hz
 * - End Frequency: 402.361344 Hz
 * - Chirp Count: 6 chirps per elegant chatter burst
 * - Inter-chirp Spacing: 80 ms (0.08 s)
 * - Chirp Duration: 40 ms (0.04 s)
 * - Peak Amplitude Volume: 0.179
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

export const RUTH_KONE_REYNOLDS_ACOUSTICS: AcousticVocalProfile = {
  name: "Ruth Kone-Reynolds",
  id: "ruth_kone_reynolds",
  pitchOffsetRatio: -0.10586368,
  startFrequencyHz: 1162.377216,
  endFrequencyHz: 402.361344,
  chirpCount: 6,
  chirpDurationSeconds: 0.040,
  chirpSpacingSeconds: 0.080,
  peakGain: 0.179,
  carrierWaveform: "sawtooth",
  formants: {
    F0: {
      frequencyHz: 402.36,
      bandwidthHz: 44.0,
      gainDb: 0.0,
      qFactor: 402.36 / 44.0 // ~9.14
    },
    F1: {
      frequencyHz: 732.0,   // Resonant lower botanical pharynx
      bandwidthHz: 76.0,
      gainDb: -3.0,
      qFactor: 732.0 / 76.0 // 9.63
    },
    F2: {
      frequencyHz: 1605.0,  // Serene oral cavity resonance
      bandwidthHz: 116.0,
      gainDb: -5.6,
      qFactor: 1605.0 / 116.0 // 13.84
    },
    F3: {
      frequencyHz: 2580.0,  // Floral nasal resonance
      bandwidthHz: 172.0,
      gainDb: -10.2,
      qFactor: 2580.0 / 172.0 // 15.00
    },
    F4: {
      frequencyHz: 3730.0,  // Upper cranial tone
      bandwidthHz: 242.0,
      gainDb: -15.8,
      qFactor: 3730.0 / 242.0 // 15.41
    }
  }
};

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
/**
 * ============================================================================
 * RUTH KONE-REYNOLDS - UNIT II: KINEMATICS & QUADRUPED GAIT MECHANICS
 * ============================================================================
 * Computational kinematics, quadruped trot footfall timing matrix,
 * 4th-order Runge-Kutta (RK4) spring-damper suspension integration, and
 * dynamic Zero-Moment Point (ZMP) stability envelope for Ruth.
 *
 * Biomechanical Specifications:
 * - Leg Length (Hip/Shoulder to Paw): 36.0 inches (0.9144 m)
 * - Trot Cadence: Stately, high-stability botanical diagonal gait (LF + RH, RF + LH)
 * - Nominal Duty Factor (beta): 0.59
 * - Target Trot Velocity Range: 2.1 m/s to 4.4 m/s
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

export const RUTH_KONE_REYNOLDS_KINEMATIC_CONSTANTS: QuadrupedKinematicConstants = {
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
  massKg: number = RUTH_KONE_REYNOLDS_KINEMATIC_CONSTANTS.massKg,
  k: number = RUTH_KONE_REYNOLDS_KINEMATIC_CONSTANTS.suspensionSpringConstantK,
  c: number = RUTH_KONE_REYNOLDS_KINEMATIC_CONSTANTS.suspensionDampingConstantC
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

export function evaluateRuthGaitState(
  timeSeconds: number,
  forwardVelocityMs: number = 3.2,
  constants: QuadrupedKinematicConstants = RUTH_KONE_REYNOLDS_KINEMATIC_CONSTANTS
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

  // Stately, serene rhythmic stride:
  const zmpX = 0.041 * Math.sin(strideFraction * 2.0 * Math.PI);
  const zmpZ = 0.065 * Math.cos(strideFraction * 2.0 * Math.PI);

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
 * RUTH KONE-REYNOLDS - UNIT IV: GEOMETRY & PARAMETRIC SPLINE MECHANICS
 * ============================================================================
 * Mathematical formulation of Bézier splines, 25-color flower petal equations,
 * rainbow ear diamond pattern lattice, and jewelry coordinates for Ruth.
 *
 * Geometric Highlights:
 * - Scaled Body Width: 45 units (transverse cross-section)
 * - Winding Tail Spline: Cubic Bézier Curve (Pink `#EC4899`, line width 4.5)
 * - Botanical Flower Motifs: Parametric 5-petal rose curves (diameter 4 inches)
 * - Ear Rainbow Diamond Lattice: 1 cm multi-chromatic rhombic diamond lattice
 * - Accessories: 4-inch yellow hoop earrings & yellow necklace with flower charm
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
 * Parametric 5-petal flower curve: r(theta) = R * cos(5 * theta)
 * Models Ruth's 4-inch floral body motifs.
 */
export function evaluateBotanicalPetalPoints(
  center: Point2D,
  petalRadius: number = 8.0,
  thetaSteps: number = 40
): Point2D[] {
  const points: Point2D[] = [];
  const dTheta = (2.0 * Math.PI) / thetaSteps;

  for (let i = 0; i <= thetaSteps; i++) {
    const theta = i * dTheta;
    const r = petalRadius * Math.abs(Math.cos(2.5 * theta));
    const x = center.x + r * Math.cos(theta);
    const y = center.y + r * Math.sin(theta);
    points.push({ x, y });
  }

  return points;
}

/**
 * Ruth's canonical tail spline control points relative to (px, py).
 */
export function getRuthTailControlPoints(px: number, py: number): CubicBezierControlPoints {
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
 * RUTH KONE-REYNOLDS - UNIT I: MORPHOMETRICS & VOLUMETRIC BIOMECHANICS
 * ============================================================================
 * Mathematical specification of physical mass, volumetric displacement,
 * center-of-mass distribution, and 3-D moment of inertia tensor for Ruth.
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

export const RUTH_KONE_REYNOLDS_MORPHOMETRICS: MorphometricProfile = {
  name: "Ruth Kone-Reynolds",
  id: "ruth_kone_reynolds",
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
  riderLoadCapacityRatio: 0.30
};

// ============================================================================
// Section: Units/Unit_V_Lore_Ecosystem.ts
// ============================================================================
/**
 * ============================================================================
 * RUTH KONE-REYNOLDS - UNIT V: LORE, LINEAGE & ECOSYSTEM TAXONOMY
 * ============================================================================
 * Anthropological lore, sovereign Babylon-Free declarations, passel kinship
 * matrices, and botanical education roles for Ruth Kone-Reynolds.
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

export const RUTH_KONE_REYNOLDS_LORE: LoreProfile = {
  title: "Master Botanist, Educator & Certified Sovereign Merchant",
  fullName: "Ruth Kone-Reynolds",
  passelAffiliation: "Kone-Reynolds Passel",
  sovereigntyStatus: "Babylon-Free Sovereign Mount",
  kinshipNetwork: [
    {
      name: "Roxanne Kone-Reynolds",
      relation: "Sister",
      passelRole: "Factory Safety Manager & Industrial Integrity Advocate",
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
    "Master Botanist & Herbal Pharmacologist",
    "Natural Sciences Educator",
    "Cashier at Certified Babylon-Free Cooperative Store",
    "Mother of 8 Idren within the Sovereign Sanctuary"
  ],
  ecologicalSanctuaryBiome: "Botanical Research Greenhouses & Alpine Medicinal Meadows",
  ethicalPrinciples: [
    "Strict Adherence to Babylon-Free Commerce: Serving only unadulterated, certified chemical-free goods at fair mutualist exchange.",
    "Botanical Integrity & Indigenous Flora Defense: Protecting natural ecosystems against patent monopolies and synthetic monoculture.",
    "Pedagogical Devotion to Children: Nurturing 8 idren and community youth in natural science, botany, and moral courage.",
    "Serene Poise & Gentle Pacing: 6-foot stature delivering massive stability and harmonious shock absorption."
  ],
  riderBondingProtocol:
    "Mounting Ruth Kone-Reynolds requires a tranquil, respectful demeanor. Standing 6 feet at the shoulder adorned with her 25-color flower motifs and yellow necklace, she greets riders with profound calmness. Her stately 1.42 Hz stride provides unmatched stability, allowing riders to study botanical landscapes in serene comfort.",
  historicalRecord:
    "Ruth is revered across the sanctuary valleys as an unshakeable pillar of community nourishment and botanical wisdom. Sister to Roxanne, Ruth established the first sovereign botanical apothecary and co-founded the community's certified Babylon-Free store, ensuring families had direct access to clean organic foods and herbal medicine without reliance on commercial food conglomerates. Her 8 idren actively manage the experimental seed bank she founded."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface RuthKoneReynoldsUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof RUTH_KONE_REYNOLDS_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateRuthGaitState;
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
    botanicalPetals: typeof evaluateBotanicalPetalPoints;
    tailControlPoints: typeof getRuthTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const RUTH_KONE_REYNOLDS_UNITS: RuthKoneReynoldsUnitsPackage = {
  UnitI_Morphometrics: RUTH_KONE_REYNOLDS_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: RUTH_KONE_REYNOLDS_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateRuthGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: RUTH_KONE_REYNOLDS_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    botanicalPetals: evaluateBotanicalPetalPoints,
    tailControlPoints: getRuthTailControlPoints
  },
  UnitV_Lore: RUTH_KONE_REYNOLDS_LORE
};

// ============================================================================
// Section: index.tsx
// ============================================================================
export const RuthKoneReynolds = {
  id: "ruth_kone_reynolds",
  name: "Ruth Kone-Reynolds",
  General: RuthKoneReynoldsGeneralEngine,
  Animations: RuthAnimations,
  Description: RUTH_KONE_REYNOLDS_DESCRIPTION,
  Dimensions: RUTH_KONE_REYNOLDS_DIMENSIONS,
  draw2D: RuthAnimations.draw2D,
  draw3D: RuthAnimations.draw3D,
  drawPolygons: RuthAnimations.drawPolygons,
  getPixelationSettings: RuthAnimations.getPixelationSettings,
  playChatter: playRuthChatter,
  Units: RUTH_KONE_REYNOLDS_UNITS,
  metadata: {
    themeColor: "#f472b6",
    textColor: "text-pink-300",
    particleColor: "rgba(244, 114, 182, 0.4)"
  }
};

export default RuthKoneReynolds;
