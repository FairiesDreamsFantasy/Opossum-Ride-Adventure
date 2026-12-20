/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class VegetableFieldNarrationCPP {
  public static calculateLeafMoistureReverb(humidity: number): number {
    return Math.max(0.2, humidity * 0.01 * 0.8);
  }
}
