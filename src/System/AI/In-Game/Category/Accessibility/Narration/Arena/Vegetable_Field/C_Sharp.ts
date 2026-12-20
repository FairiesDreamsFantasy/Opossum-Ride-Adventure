/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class VegetableFieldNarrationCSharp {
  private irrigationState: string = "ACTIVE";
  public setIrrigation(active: boolean): string {
    this.irrigationState = active ? "ACTIVE" : "STANDBY";
    return this.irrigationState;
  }
}
