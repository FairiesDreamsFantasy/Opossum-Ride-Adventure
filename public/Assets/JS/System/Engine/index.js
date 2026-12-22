/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 * 
 * Opossum Ride Adventure - System Physics & Math Engine JS Module Asset
 */

export const ENGINE_ASSET_METADATA = {
  wasmBridge: "PhysicsWasmBridge",
  rk4Integration: true,
  precision: "64-Bit Float"
};

export function getEngineAssetSummary() {
  return "64-bit RK4 trajectory suspension math and WebAssembly C compute engine.";
}
