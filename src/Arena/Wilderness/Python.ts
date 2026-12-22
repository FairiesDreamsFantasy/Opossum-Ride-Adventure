/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class WildernessTerrainModelPython {
  public static calculateErosion(slopeRad: number, rainfallMm: number): number {
    return Math.max(0.01, Math.sin(slopeRad) * rainfallMm * 0.045);
  }
}
