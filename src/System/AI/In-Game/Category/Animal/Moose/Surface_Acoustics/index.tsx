/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Scientific Lateral Surface-Type & Hoofstep Acoustics Resolver for Moose (*Alces alces*).
 * Maps every arena + lateral lane / x-offset coordinate to its authentic natural ground surface,
 * Coulomb kinetic friction coefficient (mu_k), stride damping, and Web Audio acoustic signature.
 */

import { resolveCanonicalArena } from "../../../../../../../Arena/CanonicalArenaRegistry";
import { PlaceResolver } from "../../../../../../Engine/Resolver";

export type MooseSurfaceAcoustic =
  | "grass"
  | "dirt"
  | "mud"
  | "slate"
  | "gravel"
  | "stone"
  | "wood"
  | "water"
  | "snow"
  | "metal";

export interface MooseLateralSurfacePhysics {
  readonly surface: MooseSurfaceAcoustic;
  readonly kineticFrictionMu: number;
  readonly staticFrictionMu: number;
  readonly strideDamping: number; // 1.0 = optimal footing, <1.0 = soft mud/water/snow drag
  readonly clickBrightnessHz: number; // Keratin hoof clack center frequency
  readonly thudResonanceHz: number; // Low-end ground coupling resonance
  readonly clickGainScale: number; // Higher on slate/stone/metal, muted on grass/snow/mud
  readonly thudGainScale: number; // Deeper on dirt/wood/stone, softer on snow/water
  readonly noiseTextureGain: number; // Grit/splash/rustle broadband layer
  readonly noiseFilterHz: number; // Bandpass center for surface debris/splash
  readonly noiseFilterQ: number;
  readonly isAquaticFooting: boolean;
}

const SURFACE_PROFILES: Record<MooseSurfaceAcoustic, MooseLateralSurfacePhysics> = {
  grass: {
    surface: "grass",
    kineticFrictionMu: 0.74,
    staticFrictionMu: 0.84,
    strideDamping: 0.96,
    clickBrightnessHz: 540,
    thudResonanceHz: 78,
    clickGainScale: 0.42,
    thudGainScale: 0.88,
    noiseTextureGain: 0.14,
    noiseFilterHz: 1850,
    noiseFilterQ: 1.4,
    isAquaticFooting: false
  },
  dirt: {
    surface: "dirt",
    kineticFrictionMu: 0.76,
    staticFrictionMu: 0.86,
    strideDamping: 1.0,
    clickBrightnessHz: 680,
    thudResonanceHz: 84,
    clickGainScale: 0.65,
    thudGainScale: 1.0,
    noiseTextureGain: 0.18,
    noiseFilterHz: 1400,
    noiseFilterQ: 1.6,
    isAquaticFooting: false
  },
  mud: {
    surface: "mud",
    kineticFrictionMu: 0.46,
    staticFrictionMu: 0.56,
    strideDamping: 0.82,
    clickBrightnessHz: 420,
    thudResonanceHz: 66,
    clickGainScale: 0.34,
    thudGainScale: 0.78,
    noiseTextureGain: 0.28,
    noiseFilterHz: 880,
    noiseFilterQ: 2.2,
    isAquaticFooting: false
  },
  slate: {
    surface: "slate",
    kineticFrictionMu: 0.80,
    staticFrictionMu: 0.90,
    strideDamping: 1.02,
    clickBrightnessHz: 1180,
    thudResonanceHz: 96,
    clickGainScale: 1.22,
    thudGainScale: 0.92,
    noiseTextureGain: 0.11,
    noiseFilterHz: 2600,
    noiseFilterQ: 3.1,
    isAquaticFooting: false
  },
  gravel: {
    surface: "gravel",
    kineticFrictionMu: 0.64,
    staticFrictionMu: 0.74,
    strideDamping: 0.92,
    clickBrightnessHz: 960,
    thudResonanceHz: 88,
    clickGainScale: 0.95,
    thudGainScale: 0.86,
    noiseTextureGain: 0.32,
    noiseFilterHz: 3100,
    noiseFilterQ: 1.8,
    isAquaticFooting: false
  },
  stone: {
    surface: "stone",
    kineticFrictionMu: 0.70,
    staticFrictionMu: 0.82,
    strideDamping: 0.98,
    clickBrightnessHz: 1320,
    thudResonanceHz: 102,
    clickGainScale: 1.32,
    thudGainScale: 0.96,
    noiseTextureGain: 0.12,
    noiseFilterHz: 2900,
    noiseFilterQ: 3.6,
    isAquaticFooting: false
  },
  wood: {
    surface: "wood",
    kineticFrictionMu: 0.72,
    staticFrictionMu: 0.82,
    strideDamping: 0.98,
    clickBrightnessHz: 790,
    thudResonanceHz: 118,
    clickGainScale: 0.94,
    thudGainScale: 1.12,
    noiseTextureGain: 0.09,
    noiseFilterHz: 1200,
    noiseFilterQ: 2.8,
    isAquaticFooting: false
  },
  water: {
    surface: "water",
    kineticFrictionMu: 0.42,
    staticFrictionMu: 0.50,
    strideDamping: 0.74,
    clickBrightnessHz: 510,
    thudResonanceHz: 62,
    clickGainScale: 0.28,
    thudGainScale: 0.65,
    noiseTextureGain: 0.42,
    noiseFilterHz: 1550,
    noiseFilterQ: 0.9,
    isAquaticFooting: true
  },
  snow: {
    surface: "snow",
    kineticFrictionMu: 0.48,
    staticFrictionMu: 0.58,
    strideDamping: 0.84,
    clickBrightnessHz: 460,
    thudResonanceHz: 68,
    clickGainScale: 0.30,
    thudGainScale: 0.72,
    noiseTextureGain: 0.26,
    noiseFilterHz: 2400,
    noiseFilterQ: 1.5,
    isAquaticFooting: false
  },
  metal: {
    surface: "metal",
    kineticFrictionMu: 0.56,
    staticFrictionMu: 0.68,
    strideDamping: 0.94,
    clickBrightnessHz: 1680,
    thudResonanceHz: 132,
    clickGainScale: 1.45,
    thudGainScale: 0.84,
    noiseTextureGain: 0.16,
    noiseFilterHz: 3800,
    noiseFilterQ: 5.0,
    isAquaticFooting: false
  }
};

export function getMooseSurfacePhysics(surface: MooseSurfaceAcoustic): MooseLateralSurfacePhysics {
  return SURFACE_PROFILES[surface] || SURFACE_PROFILES.dirt;
}

/**
 * Resolves the authentic natural surface type LATERALLY based on the arena placeId,
 * the moose's lane (-1, 0, 1), lateral xOffset, and optional levelName.
 *
 * Examples:
 * - Crop/Vegetable Fields: Center lane (0) is the slate path ("slate"), while lateral lanes (-1, 1)
 *   step onto tilled agricultural soil ("dirt") or damp irrigated soil ("mud" for rice fields).
 * - Forests/Bayous/Floodplains/Lakes/Rivers/Oceans: Center trail is packed "dirt", while lateral
 *   edges transition to "grass", "mud", or shallow "water" where moose cool off and eat underwater plants.
 * - Mines: Center track has "stone", while lateral edges hit metallic mine rails ("metal") or "gravel".
 * - Mountains/Quarry: Center is "gravel"/"stone", while outer ledges hit "snow" (glacial/alpine) or "stone".
 * - Farms/Orchards: Center path is packed "dirt", while outer verges are natural "grass".
 */
export function resolveMooseLateralSurface(
  placeId: string,
  lane: number,
  xOffset: number = 0,
  levelName?: string
): MooseLateralSurfacePhysics {
  const pid = (placeId || "").trim().toLowerCase();
  const combined = `${pid} ${(levelName || "").trim().toLowerCase()}`;
  const absLateral = Math.abs(lane) + Math.abs(xOffset) * 0.25;
  const isOuterLateral = absLateral >= 0.65;

  // 1. Aquatic / Riparian / Coastal / Wetland Arenas (lakes, rivers, oceans, bayous, floodplains, rice)
  if (
    combined.includes("ocean") ||
    combined.includes("lake") ||
    combined.includes("river") ||
    combined.includes("pond") ||
    combined.includes("stream") ||
    combined.includes("creek") ||
    combined.includes("coast") ||
    combined.includes("fjord") ||
    combined.includes("estuary")
  ) {
    // Outer lanes are deeper shoreline water; center is wet bank/shallows
    return isOuterLateral ? SURFACE_PROFILES.water : SURFACE_PROFILES.mud;
  }

  if (
    combined.includes("bayou") ||
    combined.includes("marsh") ||
    combined.includes("swamp") ||
    combined.includes("wetland") ||
    combined.includes("floodplain") ||
    combined.includes("rice_field") ||
    combined.includes("rice")
  ) {
    return isOuterLateral ? SURFACE_PROFILES.water : SURFACE_PROFILES.mud;
  }

  // 2. Crop Fields & Vegetable Fields (Slate center path vs lateral tilled crop soil)
  if (
    pid.includes("crop_field") ||
    pid.includes("vegetable_field") ||
    pid.includes("_field") ||
    pid === "wheat_field" ||
    pid === "corn_field" ||
    pid === "barley_field" ||
    pid === "oats_field" ||
    pid === "sorghum_field" ||
    pid === "carrot_field" ||
    pid === "potato_field" ||
    pid === "tomato_field"
  ) {
    return isOuterLateral ? SURFACE_PROFILES.dirt : SURFACE_PROFILES.slate;
  }

  // 3. Mines & Subterranean Caves (Stone floor center; lateral mine rails or loose scree gravel)
  if (pid.includes("mine")) {
    return isOuterLateral && Math.abs(lane) === 1 && Math.abs(xOffset) < 0.3
      ? SURFACE_PROFILES.metal
      : (isOuterLateral ? SURFACE_PROFILES.gravel : SURFACE_PROFILES.stone);
  }
  if (pid.includes("cave") || pid.includes("grotto") || pid.includes("cavern") || pid.includes("rift")) {
    return isOuterLateral ? SURFACE_PROFILES.gravel : SURFACE_PROFILES.stone;
  }

  // 4. Mountains, Alpine, Glacial, Tundra
  if (
    combined.includes("glacial") ||
    combined.includes("glacier") ||
    combined.includes("snow") ||
    combined.includes("tundra") ||
    combined.includes("arctic") ||
    combined.includes("winter")
  ) {
    return isOuterLateral ? SURFACE_PROFILES.snow : SURFACE_PROFILES.gravel;
  }
  if (pid.includes("mountain") || pid.includes("quarry") || pid.includes("basalt") || pid.includes("gorge") || pid.includes("karst")) {
    return isOuterLateral ? SURFACE_PROFILES.stone : SURFACE_PROFILES.gravel;
  }

  // 5. Orchards, Groves, Farms, Plains, Forests
  if (pid.includes("orchard") || pid.includes("grove") || pid.includes("farm")) {
    return isOuterLateral ? SURFACE_PROFILES.grass : SURFACE_PROFILES.dirt;
  }
  if (pid.includes("forest") || pid.includes("taiga") || pid.includes("redwood") || pid.includes("maple") || pid.includes("bamboo")) {
    return isOuterLateral ? SURFACE_PROFILES.grass : SURFACE_PROFILES.dirt;
  }
  if (pid.includes("plain") || pid.includes("prairie") || pid.includes("meadow") || pid.includes("steppe") || pid.includes("moorland")) {
    return SURFACE_PROFILES.grass;
  }

  // 6. Temple & City
  if (pid.includes("temple") || pid.includes("courtyard") || pid.includes("city") || pid.includes("plaza")) {
    return isOuterLateral ? SURFACE_PROFILES.stone : SURFACE_PROFILES.slate;
  }

  // 7. Bridges / Wooden Decking
  if (combined.includes("bridge") || combined.includes("deck") || combined.includes("boardwalk") || combined.includes("pier")) {
    return SURFACE_PROFILES.wood;
  }

  // 8. Data-driven fallback from PlaceResolver + CanonicalArenaRegistry (handles all AI-generated arenas!)
  const resolved = PlaceResolver.resolvePlace(pid, levelName);
  const canonical = resolveCanonicalArena(pid);
  const resolvedSurface = (resolved?.surfaceType || "").toLowerCase();

  if (resolvedSurface === "stone") return isOuterLateral ? SURFACE_PROFILES.gravel : SURFACE_PROFILES.stone;
  if (resolvedSurface === "metal") return SURFACE_PROFILES.metal;
  if (resolvedSurface === "wood") return SURFACE_PROFILES.wood;
  if (resolvedSurface === "grass") return SURFACE_PROFILES.grass;
  if (resolvedSurface === "water") return SURFACE_PROFILES.water;
  if (resolvedSurface === "snow") return SURFACE_PROFILES.snow;

  // Modulate friction from canonical physics if present
  const baseProfile = isOuterLateral ? SURFACE_PROFILES.grass : SURFACE_PROFILES.dirt;
  return {
    ...baseProfile,
    kineticFrictionMu: canonical.physics.kineticFrictionMu || baseProfile.kineticFrictionMu,
    staticFrictionMu: canonical.physics.staticFrictionMu || baseProfile.staticFrictionMu
  };
}
