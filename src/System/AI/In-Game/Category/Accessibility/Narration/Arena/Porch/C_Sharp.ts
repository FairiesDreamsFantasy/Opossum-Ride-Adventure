/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class PorchNarrationCSharp {
  private viewMode: string = "PANORAMIC";
  public setView(mode: string): string {
    this.viewMode = mode.toUpperCase();
    return this.viewMode;
  }
}
