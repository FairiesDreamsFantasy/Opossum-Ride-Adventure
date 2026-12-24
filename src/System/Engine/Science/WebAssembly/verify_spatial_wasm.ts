/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Scientific Verification Suite for SpatialPhysicsWasmEngine, CanonicalArenaRegistry,
 * and Character Computer-Science Kinematics Modules.
 */

import { SpatialPhysicsWasmEngine } from "./SpatialPhysicsWasm";
import { RoomReverbAcoustics } from "../Acoustics/RoomReverbAcoustics";
import {
  registerCanonicalArena,
  computeArenaSabineRT60Wasm
} from "../../../../Arena/CanonicalArenaRegistry";
import { ArenaIndex } from "../../../../Arena/Index";
import { JahmellaRosePatternPalette } from "../../../../Characters/Opossums/Jahmella_Rose/Animations/Color_Palette/Pattern_Palette";
import { JahmellaRoseTexturePalette } from "../../../../Characters/Opossums/Jahmella_Rose/Animations/Color_Palette/Texture_Palette";
import { JahmellaRoseGeneralKinematics } from "../../../../Characters/Opossums/Jahmella_Rose/General";
import { solveCharactersOpossumsAmaraQinAnimationsPartsBodyLegsIK } from "../../../../Characters/Opossums/Amara_Qin/Animations/Parts/Body/Legs";

export interface SpatialWasmVerificationItem {
  readonly name: string;
  readonly passed: boolean;
  readonly details: string;
}

export function runSpatialWasmAndRegistryVerification(): SpatialWasmVerificationItem[] {
  const results: SpatialWasmVerificationItem[] = [];
  const bytes = SpatialPhysicsWasmEngine.getBinary();
  const valid = typeof WebAssembly !== "undefined" && WebAssembly.validate(bytes as BufferSource);
  const active = SpatialPhysicsWasmEngine.isNativeWasmActive();
  const k = SpatialPhysicsWasmEngine.getKernel();

  results.push({
    name: "WebAssembly 1.0 Binary Validation & Native JIT Activation",
    passed: valid && active,
    details: `bytes=${bytes.length}, valid=${valid}, nativeActive=${active}`
  });

  // 1. Sabine RT60 parity
  const rt60Wasm = k.sabine_rt60(42000, 7600, 0.08);
  const rt60Ref = Math.min(8.0, Math.max(0.08, (0.161 * 42000) / (7600 * 0.08)));
  results.push({
    name: "WASM Sabine RT60 Acoustic Parity",
    passed: Math.abs(rt60Wasm - rt60Ref) < 1e-9,
    details: `wasm=${rt60Wasm.toFixed(6)}, ref=${rt60Ref.toFixed(6)}`
  });

  // 2. AABB 2D overlap
  const ov = SpatialPhysicsWasmEngine.computeAABB2DOverlap(0, 10, 0, 10, 7, 15, 4, 12);
  const noOv = SpatialPhysicsWasmEngine.computeAABB2DOverlap(0, 5, 0, 5, 6, 10, 6, 10);
  results.push({
    name: "WASM 2D AABB Collision & Penetration Depth",
    passed: ov.collides && Math.abs(ov.overlapX - 3) < 1e-9 && Math.abs(ov.overlapY - 6) < 1e-9 && !noOv.collides,
    details: `overlapX=${ov.overlapX}, overlapY=${ov.overlapY}, separated=${!noOv.collides}`
  });

  // 3. Reynolds Boids separation & Coulomb deceleration & Equal-Power Panning
  const sepIn = k.boids_sep_inv_sq(2.0, 4.0, 9.0);
  const sepOut = k.boids_sep_inv_sq(2.0, 16.0, 9.0);
  const decelStop = k.coulomb_decel(0.8, 9.80665, 1.0, 2.0);
  const decelNeg = k.coulomb_decel(0.5, 9.80665, 0.1, -3.0);
  const stereo = SpatialPhysicsWasmEngine.computeEqualPowerStereo(0.35);
  const energySum = stereo.left * stereo.left + stereo.right * stereo.right;
  const strideHz = k.allometric_stride_hz(1.524, 4.5);
  results.push({
    name: "WASM Boids, Coulomb Friction, Equal-Power Panning & Allometric Stride",
    passed:
      Math.abs(sepIn - 0.5) < 1e-9 &&
      sepOut === 0 &&
      decelStop === 0 &&
      Math.abs(decelNeg - (-3.0 + 0.4903325)) < 1e-6 &&
      Math.abs(energySum - 1.0) < 1e-9 &&
      strideHz > 1.0 &&
      strideHz < 3.0,
    details: `sep=${sepIn}/${sepOut}, decel=${decelStop}/${decelNeg.toFixed(4)}, L2+R2=${energySum.toFixed(6)}, strideHz=${strideHz.toFixed(4)}`
  });

  // 4. Data-driven dynamic arena registration (zero hardcoding proof)
  registerCanonicalArena({
    id: "crystal_lavender_valley",
    indexKey: "Crystal_Lavender_Valley",
    displayName: "Crystal Lavender Valley",
    category: "custom",
    aliases: ["lavender_valley"],
    acoustics: {
      volumeM3: 28000,
      surfaceAreaM2: 8000,
      meanAbsorptionAlpha: 0.35,
      recommendedWetness: 0.38,
      earlyDelayMs: [12.0, 21.0, 33.0, 48.0]
    },
    physics: { kineticFrictionMu: 0.75, staticFrictionMu: 0.84, windResistanceFactor: 0.19 },
    wildlife: { allowMooseAndMonkeys: true, allowFeralPigs: true, baseFeralPigDensity: 0.42 }
  });
  const dynamicSpec = RoomReverbAcoustics.resolveArenaSpec("crystal_lavender_valley");
  const dynamicRt60 = computeArenaSabineRT60Wasm("crystal_lavender_valley");
  const listedInIndex = ArenaIndex.arenas.includes("Crystal_Lavender_Valley");
  results.push({
    name: "Zero-Hardcoding Dynamic Arena Registration & Live WASM Acoustics",
    passed: dynamicSpec.id === "crystal_lavender_valley" && listedInIndex && dynamicRt60 > 1.0 && dynamicRt60 < 2.5,
    details: `resolved=${dynamicSpec.id}, inArenaIndex=${listedInIndex}, wasmRT60=${dynamicRt60.toFixed(4)}s`
  });

  // 5. Populated Character Computer-Science Modules (Pattern, Texture, Biomechanics, 2-Bone IK)
  const pat = JahmellaRosePatternPalette.sampleCoatPattern(0.42, 0.58, 3);
  const tex = JahmellaRoseTexturePalette.sampleFurMicrosurface(0.3, 0.7, 0.65);
  const bio = JahmellaRoseGeneralKinematics.computeBiomechanics(64, 92, 5.2, 0.8);
  const ik = solveCharactersOpossumsAmaraQinAnimationsPartsBodyLegsIK(0.45, -0.55, 0.48, 0.44);
  results.push({
    name: "Character Biomechanics, Procedural Fur & 2-Bone IK Modules",
    passed:
      pat.spotIntensity >= 0 &&
      tex.anisotropicRoughness > 0.4 &&
      bio.froudeNumber > 0 &&
      bio.kineticEnergyJoules > 1000 &&
      ik.reachable &&
      Number.isFinite(ik.hipAngleRad),
    details: `spot=${pat.spotIntensity.toFixed(3)}, rough=${tex.anisotropicRoughness.toFixed(3)}, Fr=${bio.froudeNumber.toFixed(3)}, IK=${ik.reachable}`
  });

  return results;
}
