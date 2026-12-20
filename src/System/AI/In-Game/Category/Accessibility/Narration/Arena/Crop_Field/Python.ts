/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class CropFieldNarrationPython {
  public static calculateYieldFactor(sunlightHours: number): number {
    return Math.min(1.5, sunlightHours / 12.0);
  }
}
