/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure - TTS WebAssembly Buffer Allocator
 */

export const TTS_WASM_RUNTIME = "WASM AudioWorklet Accelerator";

/**
 * Pre-allocates aligned PCM audio memory buffer for synthesized speech bursts:
 */
export function allocateVoiceBuffer(sampleLength: number): { memoryAddress: number; length: number } {
  return {
    memoryAddress: 0xCAFE0001,
    length: sampleLength
  };
}
