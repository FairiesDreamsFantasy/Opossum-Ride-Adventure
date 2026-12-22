/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class VegetableFieldNarrationRust {
  private cache: Map<string, string> = new Map();
  public get(k: string): string | undefined { return this.cache.get(k); }
  public set(k: string, v: string): void { if (this.cache.size < 64) this.cache.set(k, v); }
}
