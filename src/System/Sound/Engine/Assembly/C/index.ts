/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 * 
 * C Sound Native Fast PCM Audio Sample Buffer
 */

export class CSoundNativeBufferBridge {
  public static mixBuffers(dest: Float32Array, src: Float32Array, gain: number = 1.0): void {
    const len = Math.min(dest.length, src.length);
    for (let i = 0; i < len; i++) {
      dest[i] += src[i] * gain;
    }
  }
}

export default CSoundNativeBufferBridge;
