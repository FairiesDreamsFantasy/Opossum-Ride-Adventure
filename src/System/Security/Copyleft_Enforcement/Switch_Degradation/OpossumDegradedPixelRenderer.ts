/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Switch Pirated DRM Degraded Pixel Renderer
 *
 * Renders the controlled degraded 384x216 full-screen canvas exclusively for
 * unauthorized pirated Nintendo Switch DRM cartridges:
 *  - Dedicated HTML HUD removed -> in-canvas Visual HUD bar at top.
 *  - Watermark drawn strictly at BOTTOM-LEFT ONLY on pirated DRM media.
 *  - 100x100 ft Christian Home (replaces Manor) + Christian/Babylon Prayer & Hymn Hall
 *    (replaces Tea Room; zero tea, zero pastries, zero Dynamic Picture Frame).
 *  - 13 Christian-themed Path Levels (replaces Garden) with Level 1's 6'12" (84")
 *    Rainbow-Winged Babylon-Free Fairy carrying the Anti-DRM Sign.
 *  - 4 replacement riders: Josh & Simone ride generic gray opossums (24" Jill / 12" Jack);
 *    Joseph & Susan toggle between Walk Alongside Only (POV) and a "Babylonian" Wooden
 *    Carriage pulled by a generic gray opossum.
 *  - Feral pigs increased by +30% (1.3x) and Monkeys riding malicious moose + unmounted
 *    moose spawned in greater numbers (1.35x).
 */

import { drawBottomLeftDrmWatermark } from "./OpossumSwitchWatermarkAsset";

export const DEGRADED_CANVAS_WIDTH = 384;
export const DEGRADED_CANVAS_HEIGHT = 216;
export const DEGRADED_MAX_ARENA_LEVELS = 13;

export type DegradedRiderId = "josh" | "simone" | "joseph" | "susan";
export type DegradedTransportMode =
  | "RIDING_GENERIC_OPOSSUM"
  | "WALK_ALONGSIDE"
  | "BABYLONIAN_CARRIAGE";
export type GenericOpossumSize = "JILL_24" | "JACK_12";
export type DegradedSceneMode =
  | "CHRISTIAN_HOME_FOYER"
  | "CHRISTIAN_PRAYER_HYMN_HALL"
  | "CHRISTIAN_PATH_LEVEL"
  | "EXPLORATION_ARENA"
  | "GAME_OVER_13";

export interface DegradedRiderProfile {
  readonly id: DegradedRiderId;
  readonly name: string;
  readonly tunicColor: string;
  readonly accentColor: string;
  readonly hairColor: string;
  readonly skinColor: string;
  readonly canRideOpossumDirectly: boolean;
  readonly allowedTransportModes: readonly DegradedTransportMode[];
  readonly defaultTransportMode: DegradedTransportMode;
  readonly attireDescription: string;
}

export const OPOSSUM_DEGRADED_RIDERS: Record<DegradedRiderId, DegradedRiderProfile> = {
  josh: {
    id: "josh",
    name: "Josh",
    tunicColor: "#1D4ED8",
    accentColor: "#FBBF24",
    hairColor: "#451A03",
    skinColor: "#FDE68A",
    canRideOpossumDirectly: true,
    allowedTransportModes: ["RIDING_GENERIC_OPOSSUM"],
    defaultTransportMode: "RIDING_GENERIC_OPOSSUM",
    attireDescription: "Christian royal-blue tunic & gold cross"
  },
  simone: {
    id: "simone",
    name: "Simone",
    tunicColor: "#BE185D",
    accentColor: "#FEF3C7",
    hairColor: "#27272A",
    skinColor: "#92400E",
    canRideOpossumDirectly: true,
    allowedTransportModes: ["RIDING_GENERIC_OPOSSUM"],
    defaultTransportMode: "RIDING_GENERIC_OPOSSUM",
    attireDescription: "Christian rose modest dress & cross pin"
  },
  joseph: {
    id: "joseph",
    name: "Joseph",
    tunicColor: "#A16207",
    accentColor: "#FEF08A",
    hairColor: "#292524",
    skinColor: "#FDBA74",
    canRideOpossumDirectly: false,
    allowedTransportModes: ["WALK_ALONGSIDE", "BABYLONIAN_CARRIAGE"],
    defaultTransportMode: "WALK_ALONGSIDE",
    attireDescription: "Christian tan robe & Babylonian carriage option"
  },
  susan: {
    id: "susan",
    name: "Susan",
    tunicColor: "#15803D",
    accentColor: "#FDE68A",
    hairColor: "#78350F",
    skinColor: "#FED7AA",
    canRideOpossumDirectly: false,
    allowedTransportModes: ["WALK_ALONGSIDE", "BABYLONIAN_CARRIAGE"],
    defaultTransportMode: "BABYLONIAN_CARRIAGE",
    attireDescription: "Christian emerald modest dress & Babylonian carriage option"
  }
};

export const CHRISTIAN_PATH_LEVEL_TITLES: readonly string[] = [
  "Lvl 1: Christian Covenant Path",
  "Lvl 2: Shepherd's Tract Trail",
  "Lvl 3: Straight & Narrow Walk",
  "Lvl 4: Chapel Brick Lane",
  "Lvl 5: Parish Meadow Mile",
  "Lvl 6: Hymnal Hollow Crossing",
  "Lvl 7: Pulpit Ridge Road",
  "Lvl 8: Tract Bearer Causeway",
  "Lvl 9: Babylon Market Gate",
  "Lvl 10: Tollgate Cobblestone",
  "Lvl 11: Oppression Wall Pass",
  "Lvl 12: Commercial Lock Bridge",
  "Lvl 13: Babylon Tollway Outpost"
];

export interface DegradedPathEntity {
  id: number;
  kind: "feral_pig" | "moose_monkey" | "wild_moose" | "obstacle" | "tract";
  z: number;
  lane: -1 | 0 | 1;
  collected?: boolean;
  label?: string;
}

export interface DegradedRenderState {
  scene: DegradedSceneMode;
  levelNumber: number; // 1..13
  score: number;
  riderId: DegradedRiderId;
  transportMode: DegradedTransportMode;
  opossumSize: GenericOpossumSize;
  /** Home/Hall normalized coordinates (0..100 ft). */
  roomX: number;
  roomY: number;
  facing: "N" | "S" | "E" | "W";
  /** Forward distance along current Christian path level (0..levelTargetDistance). */
  pathDistance: number;
  levelTargetDistance: number;
  lane: -1 | 0 | 1;
  jumpHeight: number;
  stridePhase: number;
  /** 4-way exploration arena coords. */
  arenaX: number;
  arenaY: number;
  entities: readonly DegradedPathEntity[];
  statusBanner: string;
  fingerprintTag: string;
  isPiratedDrmMedia: boolean;
}

/**
 * Generates deterministic entities for a Christian path level with:
 *  - +30% Feral Pigs (Math.ceil(basePigCount * 1.3))
 *  - Boosted Monkeys riding Malicious Moose + Unmounted Wild Moose (Math.ceil(baseOppCount * 1.35))
 */
export function buildDegradedPathEntities(
  levelNumber: number,
  targetDistance: number
): DegradedPathEntity[] {
  const entities: DegradedPathEntity[] = [];
  let nextId = 1;
  const lanes: readonly (-1 | 0 | 1)[] = [-1, 0, 1];

  // Baseline feral pigs spaced every ~75m, boosted by +30% (1.30x)
  const basePigCount = Math.max(4, Math.floor((targetDistance - 60) / 75));
  const boostedPigCount = Math.ceil(basePigCount * 1.3);
  for (let i = 0; i < boostedPigCount; i++) {
    const z = 55 + ((i * (targetDistance - 90)) / Math.max(1, boostedPigCount));
    entities.push({
      id: nextId++,
      kind: "feral_pig",
      z: Math.round(z),
      lane: lanes[(i + levelNumber) % 3],
      label: i % 2 === 0 ? "Feral Boar (+30%)" : "Feral Sow (+30%)"
    });
  }

  // Baseline malicious moose opponents spaced every ~95m, boosted by 1.35x
  const baseMooseCount = Math.max(3, Math.floor((targetDistance - 70) / 95));
  const boostedMooseCount = Math.ceil(baseMooseCount * 1.35);
  for (let i = 0; i < boostedMooseCount; i++) {
    const z = 75 + ((i * (targetDistance - 105)) / Math.max(1, boostedMooseCount));
    const isUnmounted = i % 3 === 2;
    entities.push({
      id: nextId++,
      kind: isUnmounted ? "wild_moose" : "moose_monkey",
      z: Math.round(z),
      lane: lanes[(i * 2 + levelNumber) % 3],
      label: isUnmounted ? "Unmounted Wild Moose" : "Monkey Riding Malicious Moose"
    });
  }

  // Wooden crosses / pew hurdles
  const obstacleCount = Math.max(3, Math.floor((targetDistance - 100) / 110));
  for (let i = 0; i < obstacleCount; i++) {
    const z = 90 + i * 110;
    if (z < targetDistance - 40) {
      entities.push({
        id: nextId++,
        kind: "obstacle",
        z,
        lane: lanes[(i + 1) % 3],
        label: "Christian Wooden Barrier"
      });
    }
  }

  // Collectible tracts
  const tractCount = Math.max(6, Math.floor(targetDistance / 65));
  for (let i = 0; i < tractCount; i++) {
    entities.push({
      id: nextId++,
      kind: "tract",
      z: 35 + i * 62,
      lane: lanes[i % 3],
      collected: false
    });
  }

  return entities;
}

function drawGenericGrayOpossumSprite(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  stridePhase: number,
  hasRider?: DegradedRiderProfile
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const bob = Math.sin(stridePhase * 2) * 1.5;

  // Shadow
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillRect(-16, 12, 32, 4);

  // Pink hairless tail
  ctx.fillStyle = "#E5989B";
  ctx.fillRect(10, 2 + bob, 11, 3);
  ctx.fillRect(19, 0 + bob, 4, 2);

  // Legs
  const stepA = Math.sin(stridePhase * 2) * 2;
  const stepB = -stepA;
  ctx.fillStyle = "#52555A";
  ctx.fillRect(-11, 7 + stepA, 4, 6);
  ctx.fillRect(5, 7 + stepB, 4, 6);

  // Generic Gray Body (#8A8D91) — stripped of all crafted opossum patterns/tiaras
  ctx.fillStyle = "#8A8D91";
  ctx.fillRect(-13, -3 + bob, 25, 11);
  ctx.fillStyle = "#6E7176";
  ctx.fillRect(-12, -3 + bob, 23, 3);

  // Head & pale snout
  ctx.fillStyle = "#D1D5DB";
  ctx.fillRect(-19, -2 + bob, 8, 7);
  // Pink nose
  ctx.fillStyle = "#F472B6";
  ctx.fillRect(-20, 0 + bob, 2, 2);
  // Eye
  ctx.fillStyle = "#111827";
  ctx.fillRect(-16, -1 + bob, 2, 2);

  // Rounded dark gray ear
  ctx.fillStyle = "#4B5563";
  ctx.fillRect(-13, -6 + bob, 4, 4);
  ctx.fillStyle = "#F472B6";
  ctx.fillRect(-12, -5 + bob, 2, 2);

  // Optional Rider Seated (Josh or Simone ONLY)
  if (hasRider) {
    // Christian Tunic / Dress
    ctx.fillStyle = hasRider.tunicColor;
    ctx.fillRect(-5, -15 + bob, 10, 12);
    // Gold/Cream Cross Emblem
    ctx.fillStyle = hasRider.accentColor;
    ctx.fillRect(-1, -13 + bob, 2, 6);
    ctx.fillRect(-3, -11 + bob, 6, 2);
    // Head
    ctx.fillStyle = hasRider.skinColor;
    ctx.fillRect(-4, -22 + bob, 8, 7);
    ctx.fillStyle = hasRider.hairColor;
    ctx.fillRect(-5, -24 + bob, 10, 3);
  }

  ctx.restore();
}

function drawBabylonianCarriageAndOpossum(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  opossumScale: number,
  stridePhase: number,
  rider: DegradedRiderProfile
): void {
  const bob = Math.sin(stridePhase * 2) * 1.2;

  // Generic gray opossum pulling ahead on left
  drawGenericGrayOpossumSprite(ctx, cx - 28, cy + 4, opossumScale * 0.9, stridePhase);

  // Wooden yoke / harness shaft connecting opossum to Babylonian carriage
  ctx.fillStyle = "#78350F";
  ctx.fillRect(cx - 14, cy + 2 + bob, 16, 2);

  // "Babylonian" Wooden Carriage Body (Christian Old-World Oppression Motif)
  ctx.fillStyle = "#451A03";
  ctx.fillRect(cx - 2, cy - 16 + bob, 32, 22);
  ctx.fillStyle = "#78350F";
  ctx.fillRect(cx, cy - 14 + bob, 28, 17);
  // Roof canopy
  ctx.fillStyle = "#92400E";
  ctx.fillRect(cx - 3, cy - 22 + bob, 34, 6);
  // Cross insignia on carriage side
  ctx.fillStyle = "#FBBF24";
  ctx.fillRect(cx + 12, cy - 7 + bob, 2, 8);
  ctx.fillRect(cx + 10, cy - 5 + bob, 6, 2);

  // Rider visible inside carriage window (Joseph or Susan)
  ctx.fillStyle = "#18181B";
  ctx.fillRect(cx + 8, cy - 13 + bob, 12, 9);
  ctx.fillStyle = rider.skinColor;
  ctx.fillRect(cx + 11, cy - 12 + bob, 6, 5);
  ctx.fillStyle = rider.tunicColor;
  ctx.fillRect(cx + 10, cy - 7 + bob, 8, 3);

  // Spoked wooden wheels
  ctx.fillStyle = "#292524";
  ctx.fillRect(cx + 2, cy + 4, 8, 8);
  ctx.fillRect(cx + 20, cy + 4, 8, 8);
  ctx.fillStyle = "#B45309";
  ctx.fillRect(cx + 5, cy + 7, 2, 2);
  ctx.fillRect(cx + 23, cy + 7, 2, 2);
}

function drawFeralPigSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  phase: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const bob = Math.sin(phase) * 1.1;
  // Dark bristled hog body
  ctx.fillStyle = "#5C4033";
  ctx.fillRect(-10, -5 + bob, 20, 10);
  ctx.fillStyle = "#3E2723";
  ctx.fillRect(-9, -6 + bob, 17, 3); // Dorsal bristles
  // Snout + Tusks
  ctx.fillStyle = "#8D6E63";
  ctx.fillRect(-13, -2 + bob, 4, 5);
  ctx.fillStyle = "#FEF3C7";
  ctx.fillRect(-14, 1 + bob, 2, 2);
  // Legs
  ctx.fillStyle = "#292524";
  ctx.fillRect(-8, 5, 3, 4);
  ctx.fillRect(5, 5, 3, 4);
  ctx.restore();
}

function drawMooseSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  hasMonkeyRider: boolean,
  phase: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const bob = Math.sin(phase * 1.5) * 1.4;

  // Hulking Moose Body
  ctx.fillStyle = "#451A03";
  ctx.fillRect(-14, -12 + bob, 28, 15);
  // Legs
  ctx.fillStyle = "#292524";
  ctx.fillRect(-12, 3, 4, 11);
  ctx.fillRect(8, 3, 4, 11);
  // Head & Antlers
  ctx.fillStyle = "#78350F";
  ctx.fillRect(-20, -16 + bob, 8, 9);
  ctx.fillStyle = "#D6D3D1";
  ctx.fillRect(-22, -23 + bob, 10, 3);
  ctx.fillRect(-22, -25 + bob, 2, 4);
  ctx.fillRect(-14, -25 + bob, 2, 4);

  if (hasMonkeyRider) {
    // Malicious Monkey Rider atop the Moose
    ctx.fillStyle = "#92400E";
    ctx.fillRect(-4, -22 + bob, 8, 10);
    ctx.fillStyle = "#FDBA74";
    ctx.fillRect(-3, -25 + bob, 6, 4);
    ctx.fillStyle = "#EF4444"; // Red malicious eyes
    ctx.fillRect(-2, -24 + bob, 1, 1);
    ctx.fillRect(1, -24 + bob, 1, 1);
  }

  ctx.restore();
}

function drawLevel1BabylonFreeFairyAndSign(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  phase: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const hover = Math.sin(phase) * 2;

  // 84-inch (6 ft 12 in) Tall Rainbow-Winged Babylon-Free Fairy
  const wingColors = ["#EF4444", "#F59E0B", "#EAB308", "#22C55E", "#3B82F6", "#A855F7"];
  wingColors.forEach((color, idx) => {
    ctx.fillStyle = color;
    ctx.fillRect(-22, -32 + idx * 4 + hover, 14, 3);
    ctx.fillRect(8, -32 + idx * 4 + hover, 14, 3);
  });

  // Dress & Bodice
  ctx.fillStyle = "#38BDF8";
  ctx.fillRect(-6, -24 + hover, 12, 24);
  ctx.fillStyle = "#FDE68A";
  ctx.fillRect(-4, -33 + hover, 8, 8);
  ctx.fillStyle = "#78350F";
  ctx.fillRect(-5, -36 + hover, 10, 4);

  // Anti-DRM Sign held aloft
  ctx.fillStyle = "#78350F";
  ctx.fillRect(9, -36 + hover, 2, 34);
  ctx.fillStyle = "#FEF3C7";
  ctx.fillRect(2, -46 + hover, 34, 15);
  ctx.strokeStyle = "#B45309";
  ctx.lineWidth = 1;
  ctx.strokeRect(2, -46 + hover, 34, 15);
  ctx.fillStyle = "#991B1B";
  ctx.font = "bold 5px monospace";
  ctx.fillText("ANTI-DRM", 4, -38 + hover);
  ctx.fillText("ZION FREE", 4, -33 + hover);
  ctx.restore();
}

function drawChristianHomeFoyer(
  ctx: CanvasRenderingContext2D,
  state: DegradedRenderState
): void {
  const w = DEGRADED_CANVAS_WIDTH;
  const h = DEGRADED_CANVAS_HEIGHT;

  // Warm drywall Christian Household backdrop (No stars/nebula/manor sky foyer)
  ctx.fillStyle = "#EFE6D5";
  ctx.fillRect(0, 16, w, 102);
  ctx.fillStyle = "#DDD0BA";
  ctx.fillRect(0, 114, w, 4);

  // Khaki & Gray Household/Rental Striped Carpet Flooring (No checkerboard stone)
  for (let row = 0; row < 10; row++) {
    ctx.fillStyle = row % 2 === 0 ? "#C9B99B" : "#9CA3AF";
    ctx.fillRect(0, 118 + row * 10, w, 10);
  }

  // Left Framed Cross & Scripture Plaque
  ctx.fillStyle = "#78350F";
  ctx.fillRect(36, 36, 44, 42);
  ctx.fillStyle = "#FFFBEB";
  ctx.fillRect(39, 39, 38, 36);
  ctx.fillStyle = "#92400E";
  ctx.fillRect(56, 44, 4, 24);
  ctx.fillRect(49, 51, 18, 4);

  // Center North Swinging Gray Household Door -> Level 1
  ctx.fillStyle = "#6B7280";
  ctx.fillRect(w / 2 - 26, 32, 52, 86);
  ctx.strokeStyle = "#374151";
  ctx.lineWidth = 2;
  ctx.strokeRect(w / 2 - 26, 32, 52, 86);
  ctx.fillStyle = "#FBBF24";
  ctx.fillRect(w / 2 + 16, 74, 4, 4);
  ctx.fillStyle = "#F9FAFB";
  ctx.font = "bold 6px monospace";
  ctx.fillText("NORTH -> LVL 1", w / 2 - 24, 28);

  // East Doorway -> Christian Prayer & Hymn Hall (Replaces Tea Room)
  ctx.fillStyle = "#78350F";
  ctx.fillRect(w - 54, 42, 40, 76);
  ctx.fillStyle = "#451A03";
  ctx.fillRect(w - 50, 46, 32, 72);
  ctx.fillStyle = "#FEF3C7";
  ctx.font = "bold 6px monospace";
  ctx.fillText("HYMN HALL ->", w - 62, 37);

  // Shrunk non-rideable generic gray opossum standing 5 ft west of door
  drawGenericGrayOpossumSprite(ctx, 118, 134, 0.52, state.stridePhase * 0.4);

  // Draw active player / mount on household carpet
  const rider = OPOSSUM_DEGRADED_RIDERS[state.riderId];
  const opossumScale = state.opossumSize === "JILL_24" ? 1.0 : 0.55;
  const px = Math.max(24, Math.min(w - 24, (state.roomX / 100) * w));
  const py = 128 + ((state.roomY / 100) * 64);

  if (state.transportMode === "RIDING_GENERIC_OPOSSUM" && rider.canRideOpossumDirectly) {
    drawGenericGrayOpossumSprite(ctx, px, py, opossumScale, state.stridePhase, rider);
  } else if (state.transportMode === "BABYLONIAN_CARRIAGE") {
    drawBabylonianCarriageAndOpossum(ctx, px, py, opossumScale, state.stridePhase, rider);
  } else {
    // Walk Alongside Only (POV): Generic gray opossum walks at left of player viewport
    drawGenericGrayOpossumSprite(ctx, px - 26, py, opossumScale, state.stridePhase);
    ctx.fillStyle = rider.tunicColor;
    ctx.fillRect(px - 6, py - 24, 12, 22);
    ctx.fillStyle = rider.accentColor;
    ctx.fillRect(px - 1, py - 20, 2, 7);
    ctx.fillRect(px - 3, py - 18, 6, 2);
  }
}

function drawChristianPrayerHymnHall(
  ctx: CanvasRenderingContext2D,
  state: DegradedRenderState
): void {
  const w = DEGRADED_CANVAS_WIDTH;
  // Replacing the Tea Room: Christian Prayer & Hymn Hall (Babylon Tract Room)
  ctx.fillStyle = "#E5DCCB";
  ctx.fillRect(0, 16, w, 102);

  // Plain stained-glass arched windows
  [78, 192, 306].forEach((wx) => {
    ctx.fillStyle = "#1E3A8A";
    ctx.fillRect(wx - 14, 28, 28, 44);
    ctx.fillStyle = "#F59E0B";
    ctx.fillRect(wx - 3, 33, 6, 34);
    ctx.fillRect(wx - 10, 44, 20, 5);
  });

  // Plain rental oak/gray floor
  for (let row = 0; row < 10; row++) {
    ctx.fillStyle = row % 2 === 0 ? "#B8A88A" : "#9CA3AF";
    ctx.fillRect(0, 118 + row * 10, w, 10);
  }

  // Wooden pews & lectern (NO tea, NO pastries, NO dynamic picture frame)
  ctx.fillStyle = "#78350F";
  ctx.fillRect(62, 132, 82, 12);
  ctx.fillRect(240, 132, 82, 12);
  ctx.fillRect(w / 2 - 16, 104, 32, 24);
  ctx.fillStyle = "#FBBF24";
  ctx.fillRect(w / 2 - 1, 108, 2, 12);
  ctx.fillRect(w / 2 - 5, 112, 10, 2);

  ctx.fillStyle = "#1F2937";
  ctx.font = "bold 6px monospace";
  ctx.fillText("<- HOME FOYER | HYMN & TRACT HALL (NO TEA ROOM)", 14, 26);

  const rider = OPOSSUM_DEGRADED_RIDERS[state.riderId];
  const opossumScale = state.opossumSize === "JILL_24" ? 1.0 : 0.55;
  const px = Math.max(24, Math.min(w - 24, (state.roomX / 100) * w));
  const py = 136 + ((state.roomY / 100) * 55);

  if (state.transportMode === "RIDING_GENERIC_OPOSSUM" && rider.canRideOpossumDirectly) {
    drawGenericGrayOpossumSprite(ctx, px, py, opossumScale, state.stridePhase, rider);
  } else if (state.transportMode === "BABYLONIAN_CARRIAGE") {
    drawBabylonianCarriageAndOpossum(ctx, px, py, opossumScale, state.stridePhase, rider);
  } else {
    drawGenericGrayOpossumSprite(ctx, px - 24, py, opossumScale, state.stridePhase);
  }
}

function drawChristianPathLevel(
  ctx: CanvasRenderingContext2D,
  state: DegradedRenderState
): void {
  const w = DEGRADED_CANVAS_WIDTH;
  const h = DEGRADED_CANVAS_HEIGHT;
  const horizonY = 82;

  // Daytime Sky (Babylon worldly daylight; NOT night-sky manor theme)
  ctx.fillStyle = "#7DD3FC";
  ctx.fillRect(0, 16, w, horizonY - 16);
  ctx.fillStyle = "#FEF08A";
  ctx.fillRect(w - 54, 26, 18, 18);

  // Christian-themed grass & cobblestone path replacing the Garden
  ctx.fillStyle = "#4D7C0F";
  ctx.fillRect(0, horizonY, w, h - horizonY);

  // 3-lane perspective road
  ctx.fillStyle = "#D6D3D1";
  ctx.beginPath();
  ctx.moveTo(w / 2 - 22, horizonY);
  ctx.lineTo(w / 2 + 22, horizonY);
  ctx.lineTo(w / 2 + 135, h);
  ctx.lineTo(w / 2 - 135, h);
  ctx.closePath();
  ctx.fill();

  // Roadside wooden crosses
  for (let i = 0; i < 4; i++) {
    const t = ((i * 0.25 + (state.pathDistance % 40) / 160) % 1);
    const sideY = horizonY + t * (h - horizonY);
    const spread = 28 + t * 130;
    const ch = Math.max(4, Math.floor(4 + t * 16));
    ctx.fillStyle = "#78350F";
    ctx.fillRect(w / 2 - spread - 2, sideY - ch, 3, ch);
    ctx.fillRect(w / 2 - spread - 5, sideY - ch + 3, 9, 2);
    ctx.fillRect(w / 2 + spread, sideY - ch, 3, ch);
    ctx.fillRect(w / 2 + spread - 3, sideY - ch + 3, 9, 2);
  }

  // Level 1: 6 ft 12 in (84 in) Rainbow-Winged Babylon-Free Fairy holding Anti-DRM sign
  if (state.levelNumber === 1 && state.pathDistance < 120) {
    const t = Math.max(0.15, 1 - state.pathDistance / 120);
    const fy = horizonY + t * (h - horizonY - 40);
    const fx = w / 2 - (38 + t * 82);
    drawLevel1BabylonFreeFairyAndSign(ctx, fx, fy, 0.5 + t * 0.65, state.stridePhase);
  }

  // Draw upcoming path entities (back-to-front)
  const visible = state.entities
    .filter((e) => !e.collected && e.z >= state.pathDistance - 4 && e.z <= state.pathDistance + 125)
    .sort((a, b) => b.z - a.z);

  for (const ent of visible) {
    const dz = Math.max(1, ent.z - state.pathDistance);
    const depthNorm = Math.max(0.06, 1 - dz / 125);
    const sy = horizonY + depthNorm * (h - horizonY - 22);
    const laneOffset = ent.lane * (16 + depthNorm * 72);
    const sx = w / 2 + laneOffset;
    const scale = 0.35 + depthNorm * 0.78;

    if (ent.kind === "feral_pig") {
      drawFeralPigSprite(ctx, sx, sy, scale, state.stridePhase + ent.id);
    } else if (ent.kind === "moose_monkey") {
      drawMooseSprite(ctx, sx, sy, scale, true, state.stridePhase + ent.id);
    } else if (ent.kind === "wild_moose") {
      drawMooseSprite(ctx, sx, sy, scale, false, state.stridePhase + ent.id);
    } else if (ent.kind === "obstacle") {
      ctx.fillStyle = "#78350F";
      ctx.fillRect(sx - 12 * scale, sy - 10 * scale, 24 * scale, 10 * scale);
      ctx.fillStyle = "#FBBF24";
      ctx.fillRect(sx - 1 * scale, sy - 9 * scale, 2 * scale, 8 * scale);
    } else if (ent.kind === "tract") {
      ctx.fillStyle = "#FEF08A";
      ctx.fillRect(sx - 4 * scale, sy - 6 * scale, 8 * scale, 6 * scale);
      ctx.fillStyle = "#B45309";
      ctx.fillRect(sx - 1 * scale, sy - 5 * scale, 2 * scale, 4 * scale);
    }
  }

  // Draw player + mount at bottom foreground
  const rider = OPOSSUM_DEGRADED_RIDERS[state.riderId];
  const opossumScale = state.opossumSize === "JILL_24" ? 1.0 : 0.55;
  const playerX = w / 2 + state.lane * 84;
  const playerY = h - 34 - state.jumpHeight;

  if (state.transportMode === "RIDING_GENERIC_OPOSSUM" && rider.canRideOpossumDirectly) {
    drawGenericGrayOpossumSprite(ctx, playerX, playerY, opossumScale, state.stridePhase, rider);
  } else if (state.transportMode === "BABYLONIAN_CARRIAGE") {
    drawBabylonianCarriageAndOpossum(ctx, playerX, playerY, opossumScale, state.stridePhase, rider);
  } else {
    // Walk Alongside Only (POV) — generic gray opossum on side
    drawGenericGrayOpossumSprite(ctx, playerX - 42, playerY - 2, opossumScale, state.stridePhase);
  }
}

function drawExplorationArena(
  ctx: CanvasRenderingContext2D,
  state: DegradedRenderState
): void {
  const w = DEGRADED_CANVAS_WIDTH;
  const h = DEGRADED_CANVAS_HEIGHT;

  // Game Boy 4-way Centered Exploratory Arena (Christian cobblestone & field tiles)
  ctx.fillStyle = "#65A30D";
  ctx.fillRect(0, 16, w, h - 16);

  const offsetX = Math.floor(state.arenaX % 24);
  const offsetY = Math.floor(state.arenaY % 24);
  ctx.fillStyle = "#4D7C0F";
  for (let gx = -offsetX; gx < w; gx += 24) {
    for (let gy = 16 - offsetY; gy < h; gy += 24) {
      ctx.fillRect(gx, gy, 10, 10);
    }
  }

  // Roaming Feral Pigs (+30%) & Malicious Moose in exploration view
  drawFeralPigSprite(ctx, 72, 92, 0.85, state.stridePhase);
  drawFeralPigSprite(ctx, 312, 144, 0.85, state.stridePhase + 1.2);
  drawFeralPigSprite(ctx, 118, 174, 0.85, state.stridePhase + 2.4);
  drawMooseSprite(ctx, 294, 72, 0.8, true, state.stridePhase);
  drawMooseSprite(ctx, 64, 152, 0.8, false, state.stridePhase + 0.9);

  // Centered player
  const rider = OPOSSUM_DEGRADED_RIDERS[state.riderId];
  const opossumScale = state.opossumSize === "JILL_24" ? 1.0 : 0.55;
  if (state.transportMode === "RIDING_GENERIC_OPOSSUM" && rider.canRideOpossumDirectly) {
    drawGenericGrayOpossumSprite(ctx, w / 2, h / 2 + 8, opossumScale, state.stridePhase, rider);
  } else if (state.transportMode === "BABYLONIAN_CARRIAGE") {
    drawBabylonianCarriageAndOpossum(ctx, w / 2, h / 2 + 8, opossumScale, state.stridePhase, rider);
  } else {
    drawGenericGrayOpossumSprite(ctx, w / 2 - 22, h / 2 + 8, opossumScale, state.stridePhase);
  }
}

function drawVisualHudBar(
  ctx: CanvasRenderingContext2D,
  state: DegradedRenderState
): void {
  const w = DEGRADED_CANVAS_WIDTH;
  const rider = OPOSSUM_DEGRADED_RIDERS[state.riderId];

  // Visual HUD inside canvas (dedicated HTML HUD removed)
  ctx.fillStyle = "rgba(9, 11, 16, 0.92)";
  ctx.fillRect(0, 0, w, 16);
  ctx.fillStyle = "#B45309";
  ctx.fillRect(0, 15, w, 1);

  const modeShort =
    state.transportMode === "RIDING_GENERIC_OPOSSUM"
      ? `Ride Gray Opossum (${state.opossumSize === "JILL_24" ? '24"' : '12"'})`
      : state.transportMode === "BABYLONIAN_CARRIAGE"
      ? "Babylonian Carriage"
      : "Walk Alongside (POV)";

  ctx.fillStyle = "#FDE68A";
  ctx.font = "bold 6px monospace";
  ctx.fillText(
    `LVL ${state.levelNumber}/${DEGRADED_MAX_ARENA_LEVELS} | SCR:${state.score} | ${rider.name} (${modeShort})`,
    5,
    10
  );

  const pct =
    state.scene === "CHRISTIAN_PATH_LEVEL"
      ? `${Math.min(100, Math.round((state.pathDistance / Math.max(1, state.levelTargetDistance)) * 100))}%`
      : state.scene === "CHRISTIAN_PRAYER_HYMN_HALL"
      ? "HYMN HALL"
      : state.scene === "EXPLORATION_ARENA"
      ? "ARENA"
      : "100x100 HOME";

  ctx.fillStyle = "#93C5FD";
  ctx.fillText(`PIG+30% MOOSE+ | ${pct}`, w - 102, 10);
}

export function renderOpossumDegradedFrame(
  ctx: CanvasRenderingContext2D,
  state: DegradedRenderState
): void {
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, DEGRADED_CANVAS_WIDTH, DEGRADED_CANVAS_HEIGHT);

  if (state.scene === "CHRISTIAN_HOME_FOYER") {
    drawChristianHomeFoyer(ctx, state);
  } else if (state.scene === "CHRISTIAN_PRAYER_HYMN_HALL") {
    drawChristianPrayerHymnHall(ctx, state);
  } else if (state.scene === "EXPLORATION_ARENA") {
    drawExplorationArena(ctx, state);
  } else {
    drawChristianPathLevel(ctx, state);
  }

  // Visual HUD drawn cleanly inside canvas
  drawVisualHudBar(ctx, state);

  // Subtle status strip above bottom-left watermark
  if (state.statusBanner) {
    ctx.fillStyle = "rgba(0,0,0,0.72)";
    ctx.fillRect(6, 18, Math.min(DEGRADED_CANVAS_WIDTH - 12, state.statusBanner.length * 4 + 10), 11);
    ctx.fillStyle = "#FEF3C7";
    ctx.font = "6px monospace";
    ctx.fillText(state.statusBanner.slice(0, 86), 10, 26);
  }

  // Watermark drawn STRICTLY at BOTTOM-LEFT ONLY when pirated DRM media is active
  drawBottomLeftDrmWatermark(
    ctx,
    DEGRADED_CANVAS_WIDTH,
    DEGRADED_CANVAS_HEIGHT,
    state.fingerprintTag,
    state.isPiratedDrmMedia
  );
}
