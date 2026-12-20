/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class GardenNarrationCSharp {
  private subState: string = "DEFAULT";
  public setSubArea(areaName: string): string {
    this.subState = areaName.toUpperCase();
    return this.subState;
  }
}
