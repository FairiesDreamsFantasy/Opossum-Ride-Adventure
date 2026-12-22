/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class VegetableFieldNarrationPython {
  public static scoreNutrientIndex(npkRatio: number): number {
    return Math.min(1.0, npkRatio / 10.0);
  }
}
