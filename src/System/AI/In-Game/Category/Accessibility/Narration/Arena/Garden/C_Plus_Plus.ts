/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class GardenNarrationCPP {
  public static calculateResonance(leafDensity: number, windSpeedMs: number): number {
    return Math.max(0.2, leafDensity * windSpeedMs * 0.12);
  }
}
