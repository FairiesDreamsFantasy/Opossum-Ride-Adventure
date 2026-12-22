/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 * 
 * C Input Polling & Hardware Interrupt Ring Buffer
 */

export class CInputNativeBufferBridge {
  public static copyKeyStates(dest: Uint32Array, src: Uint32Array): void {
    dest.set(src);
  }
}

export default CInputNativeBufferBridge;
