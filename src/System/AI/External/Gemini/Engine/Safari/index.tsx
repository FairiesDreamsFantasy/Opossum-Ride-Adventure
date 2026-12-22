/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 * 
 * Safari Browser Engine Simulation (WebKit)
 */

export class SafariBrowserBridge {
  public static readonly platform = "MacIntel";

  /**
   * Simulates Safari WebKit-specific hardware acceleration.
   */
  public static enableAcceleratedCompositing(): boolean {
    return true;
  }
}

export default SafariBrowserBridge;
