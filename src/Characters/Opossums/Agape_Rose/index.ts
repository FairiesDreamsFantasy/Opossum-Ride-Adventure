/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Agape_Rose — Finalized Flattened Character Artwork Module
 * Losslessly consolidated from 19 source modules into a single flat file.
 */

import { playCraftedOpossumElegantChatterA } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/A";
import { OpossumChatterConfigs } from "../../../System/Sound/SFX/Category/Opossum/Elegant/Chatter/General";
import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Section: Animations/Color_Palette/index.tsx
// ============================================================================
export const AGAPE_COLORS = {
  primary: "#ffd700", // Gold base
  circlePattern: "#ec4899", // Pink 3.5" circles
  circleBorder: "#8b5cf6", // Purple 1-cm thick border
  skin: "#5c3d2e", // Dark-Brown honey skin
  nose: "#db2777", // Dark-Pink
  tail: "#db2777", // Dark-Pink with 2% gold fur
  innerEar: "#db2777",
  paws: "#f97316", // Orange
  eyes: "#86efac", // Light-Green
  tiara: "#e2e8f0" // White Gold / Silver
};

// ============================================================================
// Section: Animations/2-D/index.tsx
// ============================================================================
/**
 * Renders Agape Rose's 2-D Blueprint model on Canvas
 */
export function drawAgape2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  _character: OpossumCharacter
) {
  // Gold body flat representation with pink circle accents
  ctx.fillStyle = AGAPE_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 16, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pink circles with purple border
  ctx.fillStyle = AGAPE_COLORS.circlePattern;
  ctx.strokeStyle = AGAPE_COLORS.circleBorder;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(plX - 5, plY - 5, 4, 0, Math.PI * 2);
  ctx.arc(plX + 5, plY + 5, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

// ============================================================================
// Section: Animations/3-D/index.tsx
// ============================================================================
export function drawAgape3D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  _width?: number,
  _height?: number,
  _character?: OpossumCharacter
) {
  // Gold body with 3D gradient, forward head orientation, white gold tiara
  ctx.save();
  ctx.fillStyle = AGAPE_COLORS.primary;
  ctx.beginPath();
  ctx.ellipse(plX, plY, 18, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  // White Gold Tiara with moon gem on top of head
  ctx.strokeStyle = AGAPE_COLORS.tiara;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(plX, plY - 22, 6, Math.PI, 0);
  ctx.stroke();

  // Circular white moon gem
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(plX, plY - 25, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ============================================================================
// Section: Animations/Geometry/index.tsx
// ============================================================================
export const AGAPE_GEOMETRY = {
  bodyWidthRatio: 1.15,
  earAngle: 0.2,
  tiaraRadius: 6
};

// ============================================================================
// Section: Animations/Pixelations/index.tsx
// ============================================================================
export function getAgapePixelationSettings() {
  return {
    pixelSize: 2,
    paletteLimit: 12,
    colorScheme: "Gold-Lunar"
  };
}

// ============================================================================
// Section: Animations/Polygons/index.tsx
// ============================================================================
export function drawAgapePolygons(ctx: CanvasRenderingContext2D, x: number, y: number, _pWidth?: number) {
  ctx.fillStyle = "#ffd700";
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
export const AGAPE_PARTS = {
    head: "perched_upright (40in width, 42in height)",
    snout: "standard_rose_proportion",
    ears: "gold_dark_pink_inner",
    eyes: "Light-Green",
    nose: "dark-pink",
    neck: "perched_upright",
    body: "rich_gold_pink_circles (42in width, 90.1in length, 65in shoulder height)",
    fur: "Rich Gold coat with pink circles",
    skin: "Honey Dark-Brown (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_dark_pink",
    legs: "four_legged_standard",
    paws: "Orange",
    tiara: "White Gold with Moon Gem",
    earrings: "Green Earrings",
    accessories: [
      "white_gold_tiara_moon_gem",
      "green_earrings"
    ]
  };

export const animationParts = AGAPE_PARTS;

// ============================================================================
// Section: Description/Dimensions/index.tsx
// ============================================================================
export const AGAPE_ROSE_DIMENSIONS = {
  shoulderHeightInches: 65.0,
  shoulderHeightText: "5 feet and 5 inches",
  bodyLengthInches: 90.100090888, // 7 ft 6.100090888 in
  bodyWidthInches: 42.0,
  headWidthInches: 40.5,
  headHeightInches: 46.0,
  furryFacePercentage: 0.0,
  earScaleFactor: 1.0,
  snoutLengthFactor: 1.0,
  tailLengthScaleRatio: 0.30,
  tailGoldFurLayerPercentage: 2.0
};

export const dimensions = {
  width: 42,
  length: 90.1, // 7 ft 6.1 in
  headWidth: 40.5,
  headHeight: 46,
  shoulderHeight: "5 feet and 5 inches"
};

// ============================================================================
// Section: Description/index.tsx
// ============================================================================
export const AGAPE_ROSE_PARTS = {
    head: "perched_upright (40in width, 42in height)",
    snout: "standard_rose_proportion",
    ears: "gold_dark_pink_inner",
    eyes: "Light-Green",
    nose: "dark-pink",
    neck: "perched_upright",
    body: "rich_gold_pink_circles (42in width, 90.1in length, 65in shoulder height)",
    fur: "Rich Gold coat with pink circles",
    skin: "Honey Dark-Brown (0% furry face coverage, smooth face skin)",
    tail: "flexible_winding_dark_pink",
    legs: "four_legged_standard",
    paws: "Orange",
    tiara: "White Gold with Moon Gem",
    earrings: "Green Earrings",
    accessories: [
      "white_gold_tiara_moon_gem",
      "green_earrings"
    ]
  };

export const AGAPE_ROSE_DESCRIPTION = `Agape Rose is an inspiring and radiant female opossum of the Rose passel. Sister to Saffron, Jahmella, and Kady in the Rose passel, Agape is deeply rooted in Rastafari spirituality, peaceful non-violence, cultural preservation, and organic farming. Her forward-leaning posture and broad stance allow her to tackle uneven ground with dynamic rhythm and balanced poise.`;

export const description = AGAPE_ROSE_DESCRIPTION;

export const parts = AGAPE_ROSE_PARTS;

// ============================================================================
// Section: General/index.tsx
// ============================================================================
export const AGAPE_ROSE_GENERAL = {
  name: "Agape Rose",
  gender: "Female",
  babylonFree: true,
  fancyOpossum: true,
  furryFace: false,
  headOrientation: "forward leaning posture",
  religion: "Rastafari/Buddhism/Shintoism (Rastafari 2/3 majority)",
  shoulderHeight: "5 feet and 5 inches",
  bodyLengthInches: 90.100090888, // 7 ft 6.100090888 in
  bodyWidthInches: 42,
  headWidthInches: 40.5,
  headHeightInches: 46,
  baseColor: "Gold",
  circles: "Pink 3.5-inch circles with 1-cm thick purple borders",
  outerEarColor: "Gold",
  skinColor: "Dark-Brown to resemble honey",
  noseColor: "Dark-Pink",
  tailColor: "Dark-Pink with 2% gold fur layer",
  innerEarColor: "Dark-Pink",
  pawColor: "Orange",
  eyeColor: "Light-Green",
  chatterPitchOffset: -0.04, // 4% lower than Saffron Rose
  accessories: ["Green Earrings", "White Gold Tiara with circular white moon gem"]
};

// ============================================================================
// Section: Sounds/Elegant_Chatter/index.ts
// ============================================================================
/**
 * Triggers Agape Rose's unique Elegant Chatter sound sequence using the Web Audio API.
 * 4% lower frequency pitch than Saffron Rose's elegant chatter.
 */
export function playAgapeElegantChatter(
  ctx: AudioContext,
  isRetro: boolean = false,
  destination: AudioNode = ctx.destination
) {
  const config = OpossumChatterConfigs[OpossumId.AGAPE_ROSE];
  playCraftedOpossumElegantChatterA(ctx, destination, isRetro, config.pitchOffsetRatio, config.startFreq, config.endFreq);
}

// ============================================================================
// Section: Sounds/Synthesizer/index.tsx
// ============================================================================
export const AGAPE_ROSE_SYNTHESIZER = {
  version: "1.0.0",
  character: "Agape Rose",
  chatterType: "Elegant Chatter (4% lower pitch)",
  baseFrequency: 1392,
  harmonics: ["Gold-Lunar Resonant", "Sub-Bass Harmonic"]
};

// ============================================================================
// Section: Units/Unit_III_Acoustics.ts
// ============================================================================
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

export function calculateBiquadBandpassCoefficients(fc: number, Q: number, fs: number = 44100) {
  const w0 = (2.0 * Math.PI * fc) / fs;
  const alpha = Math.sin(w0) / (2.0 * Q);
  return {
    b0: alpha / (1.0 + alpha),
    b1: 0,
    b2: -alpha / (1.0 + alpha),
    a0: 1.0,
    a1: (-2.0 * Math.cos(w0)) / (1.0 + alpha),
    a2: (1.0 - alpha) / (1.0 + alpha)
  };
}

export function evaluateChirpFrequency(t: number, duration: number, fStart: number, fEnd: number): number {
  if (t <= 0) return fStart;
  if (t >= duration) return fEnd;
  return fStart * Math.pow(fEnd / fStart, t / duration);
}

export const AGAPE_ROSE_ACOUSTICS: AcousticVocalProfile = {
  name: "Agape Rose",
  id: "agape_rose",
  pitchOffsetRatio: -0.0592,
  startFrequencyHz: 1223.04,
  endFrequencyHz: 423.36,
  chirpCount: 6,
  chirpDurationSeconds: 0.040,
  chirpSpacingSeconds: 0.080,
  peakGain: 0.188,
  carrierWaveform: "sawtooth",
  formants: {
    F0: { frequencyHz: 423.36, bandwidthHz: 42.0, gainDb: 0.0, qFactor: 10.0 },
    F1: { frequencyHz: 750.0, bandwidthHz: 75.0, gainDb: -3.0, qFactor: 10.0 },
    F2: { frequencyHz: 1680.0, bandwidthHz: 110.0, gainDb: -6.0, qFactor: 15.0 },
    F3: { frequencyHz: 2650.0, bandwidthHz: 170.0, gainDb: -11.0, qFactor: 15.5 },
    F4: { frequencyHz: 3800.0, bandwidthHz: 240.0, gainDb: -16.0, qFactor: 15.8 }
  }
};

// ============================================================================
// Section: Units/Unit_II_Kinematics.ts
// ============================================================================
export const AGAPE_ROSE_KINEMATIC_CONSTANTS = {
  massKg: 320.0,
  strideLengthMeters: 2.1,
  maxSpeedMetersPerSecond: 13.5,
  springConstantNPerM: 8500.0,
  dampingCoefficientNsm: 420.0
};

export function evaluateAgapeRoseGaitState(speed: number) {
  if (speed < 1.0) return "Stand";
  if (speed < 4.5) return "Walk";
  if (speed < 9.0) return "Trot";
  return "Gallop";
}

export function calculateFroudeNumber(velocity: number, legLengthMeters: number = 1.65): number {
  return (velocity * velocity) / (9.81 * legLengthMeters);
}

export function integrateSuspensionRK4(y: number, vy: number, dt: number) {
  const k = AGAPE_ROSE_KINEMATIC_CONSTANTS.springConstantNPerM;
  const m = AGAPE_ROSE_KINEMATIC_CONSTANTS.massKg;
  const accel = (-k * y) / m;
  return {
    newY: y + vy * dt,
    newVy: vy + accel * dt
  };
}

// ============================================================================
// Section: Units/Unit_IV_Geometry.ts
// ============================================================================
export function evaluateCubicBezier2D(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  t: number
) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y
  };
}

export function evaluateCubicBezierDerivative(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  t: number
) {
  const u = 1 - t;
  return {
    x: 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
    y: 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y)
  };
}

export function calculateBezierCurvature(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  t: number
): number {
  const d1 = evaluateCubicBezierDerivative(p0, p1, p2, p3, t);
  const num = Math.abs(d1.x * d1.y - d1.y * d1.x);
  const den = Math.pow(d1.x * d1.x + d1.y * d1.y, 1.5);
  return den === 0 ? 0 : num / den;
}

export function generateTorsoDiamondLattice(width: number, length: number) {
  return [
    { x: 0, y: -length / 2 },
    { x: width / 2, y: 0 },
    { x: 0, y: length / 2 },
    { x: -width / 2, y: 0 }
  ];
}

export function getAgapeRoseTailControlPoints() {
  return [
    { x: 0, y: 0 },
    { x: 15, y: -10 },
    { x: 25, y: -5 },
    { x: 40, y: 0 }
  ];
}

// ============================================================================
// Section: Units/Unit_I_Morphometrics.ts
// ============================================================================
export interface MorphometricProfile {
  name: string;
  id: string;
  shoulderHeightInches: number;
  bodyWidthInches: number;
  bodyLengthInches: number;
  headWidthInches: number;
  headHeightInches: number;
  gender: "Female";
  furCoatDesign: string;
  skinType: string;
  eyeColor: string;
  noseColor: string;
  innerEarColor: string;
  outerEarColor: string;
  tailDesign: string;
  pawColor: string;
  faceFurryPercentage: number;
  accessories: string[];
}

export const AGAPE_ROSE_MORPHOMETRICS: MorphometricProfile = {
  name: "Agape Rose",
  id: "agape_rose",
  shoulderHeightInches: 65.0,
  bodyWidthInches: 42.0,
  bodyLengthInches: 90.1,
  headWidthInches: 40.0,
  headHeightInches: 42.0,
  gender: "Female",
  furCoatDesign: "Rich Gold coat with pink circles",
  skinType: "Honey Dark-Brown",
  eyeColor: "Light-Green",
  noseColor: "Dark-Pink",
  innerEarColor: "Dark-Pink",
  outerEarColor: "Gold",
  tailDesign: "Flexible winding dark pink tail",
  pawColor: "Orange",
  faceFurryPercentage: 0,
  accessories: ["White Gold Tiara with Moon Gem", "Green Earrings"]
};

// ============================================================================
// Section: Units/Unit_V_Lore_Ecosystem.ts
// ============================================================================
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

export const AGAPE_ROSE_LORE: LoreProfile = {
  title: "Organic Farmer & Cultural Preservationist",
  fullName: "Agape Rose",
  passelAffiliation: "Rose Passel",
  sovereigntyStatus: "Babylon-Free Sovereign Mount",
  kinshipNetwork: [
    {
      name: "Jahmella Rose",
      relation: "Elder Sister",
      passelRole: "Master Landscape Architect",
      shoulderHeightInches: 72.0
    },
    {
      name: "Saffron Rose",
      relation: "Sister",
      passelRole: "Botanical Sanctuary Sentinel",
      shoulderHeightInches: 66.0
    },
    {
      name: "Kady Rose",
      relation: "Sister",
      passelRole: "Industrial Craftsman",
      shoulderHeightInches: 71.0
    },
    {
      name: "Eugene Rose",
      relation: "Brother",
      passelRole: "Compact Scout",
      shoulderHeightInches: 46.00932
    }
  ],
  vocation: [
    "Organic Farming Steward",
    "Rastafari Cultural Preservationist",
    "Peaceful Non-Violence Advocate"
  ],
  ecologicalSanctuaryBiome: "Highland Organic Agriculture & Sanctuary Groves",
  ethicalPrinciples: [
    "Strict Adherence to Babylon-Free Craftsmanship",
    "Peaceful non-violence and organic agriculture advocacy",
    "Deep Rastafari spiritual devotion and passel solidarity"
  ],
  riderBondingProtocol:
    "Mounting Agape Rose requires an gentle approach aligned with her balanced stride and spiritual composure.",
  historicalRecord:
    "Agape Rose is an inspiring and radiant female opossum of the Rose passel, dedicated to organic farming, non-violence, and cultural preservation."
};

// ============================================================================
// Section: Units/index.ts
// ============================================================================
export interface AgapeRoseUnitsPackage {
  UnitI_Morphometrics: MorphometricProfile;
  UnitII_Kinematics: {
    constants: typeof AGAPE_ROSE_KINEMATIC_CONSTANTS;
    evaluateGait: typeof evaluateAgapeRoseGaitState;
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
    tailControlPoints: typeof getAgapeRoseTailControlPoints;
  };
  UnitV_Lore: LoreProfile;
}

export const AGAPE_ROSE_UNITS: AgapeRoseUnitsPackage = {
  UnitI_Morphometrics: AGAPE_ROSE_MORPHOMETRICS,
  UnitII_Kinematics: {
    constants: AGAPE_ROSE_KINEMATIC_CONSTANTS,
    evaluateGait: evaluateAgapeRoseGaitState,
    froudeNumber: calculateFroudeNumber,
    suspensionRK4: integrateSuspensionRK4
  },
  UnitIII_Acoustics: {
    profile: AGAPE_ROSE_ACOUSTICS,
    biquadCoefficients: calculateBiquadBandpassCoefficients,
    chirpEvaluator: evaluateChirpFrequency
  },
  UnitIV_Geometry: {
    evaluateSpline: evaluateCubicBezier2D,
    splineDerivative: evaluateCubicBezierDerivative,
    curvature: calculateBezierCurvature,
    torsoDiamondLattice: generateTorsoDiamondLattice,
    tailControlPoints: getAgapeRoseTailControlPoints
  },
  UnitV_Lore: AGAPE_ROSE_LORE
};

// ============================================================================
// Section: index.ts
// ============================================================================
export const AgapeRoseOpossum = {
  draw3D: drawAgape3D,
  draw2D: drawAgape2D,
  getPixelationSettings: getAgapePixelationSettings,
  drawPolygons: drawAgapePolygons,
  playChatter: playAgapeElegantChatter,
  Units: AGAPE_ROSE_UNITS,
  metadata: {
    themeColor: "#ffd700",
    textColor: "text-amber-300",
    particleColor: "rgba(255, 215, 0, 0.6)",
  }
};

