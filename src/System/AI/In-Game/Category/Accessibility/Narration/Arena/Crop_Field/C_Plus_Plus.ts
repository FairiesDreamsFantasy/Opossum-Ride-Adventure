/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class CropFieldNarrationCPP {
  public static calculateStalkResonance(densityPerSqM: number, heightM: number): number {
    return Math.max(0.1, densityPerSqM * heightM * 0.05);
  }
}
