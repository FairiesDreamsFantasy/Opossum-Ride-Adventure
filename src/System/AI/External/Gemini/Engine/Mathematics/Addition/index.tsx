/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class GeminiMathAddition {
  public static add(a: number, b: number): number {
    return a + b;
  }
  public static sum(values: number[]): number {
    return values.reduce((a, b) => a + b, 0);
  }
}
