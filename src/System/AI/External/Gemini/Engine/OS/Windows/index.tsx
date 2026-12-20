/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class WindowsBridge {
  public static readonly architecture = "x64";
  public static callWinAPI(fn: string): number {
    return 0; // SUCCESS
  }
}
