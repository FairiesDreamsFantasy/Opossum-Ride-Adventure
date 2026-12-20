/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class GardenNarrationPython {
  public static rankBotanicalDescriptor(rarityFactor: number, length: number): number {
    return rarityFactor * Math.log(1 + length);
  }
}
