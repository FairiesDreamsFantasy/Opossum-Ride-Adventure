/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class WorldProgressionFSM_CSharp {
  private currentStage: number = 1;
  public advance(): number {
    this.currentStage = Math.min(40, this.currentStage + 1);
    return this.currentStage;
  }
}
