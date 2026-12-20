/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class GardenNarrationRust {
  private cache: Map<string, string> = new Map();
  public get(key: string): string | undefined {
    return this.cache.get(key);
  }
  public set(key: string, val: string): void {
    if (this.cache.size < 64) this.cache.set(key, val);
  }
}
