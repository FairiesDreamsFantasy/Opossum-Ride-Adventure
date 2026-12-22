/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class FoyerNarrationCPP {
  public static calculatePhonemeDecay(textLength: number, speechRateWpm: number): number {
    return Math.max(0.1, (textLength / 5.0) * (60.0 / Math.max(60, speechRateWpm)));
  }
}
