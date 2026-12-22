/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class PorchNarrationPython {
  public static scoreAcousticHorizon(distanceKm: number): number {
    return Math.max(0.0, 1.0 - distanceKm / 50.0);
  }
}
