/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class CellarNarrationCSharp {
  private depthLevel: number = 1;
  public setDepth(level: number): number {
    this.depthLevel = Math.max(1, level);
    return this.depthLevel;
  }
}
