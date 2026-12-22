/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class WildernessAcousticsCPP {
  public static calculateReverbDecay(altitudeMeters: number, roughness: number): number {
    return Math.max(0.2, 3.5 * (1.0 - altitudeMeters / 5000.0) * (1.0 + roughness * 0.5));
  }
}
