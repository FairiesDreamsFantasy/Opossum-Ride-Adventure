/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class WildernessStateMachineCSharp {
  private biomeState: string = "EXPLORING_WILDERNESS";
  public updateBiome(altitude: number): string {
    if (altitude > 3000) this.biomeState = "ALPINE_PEAK";
    else if (altitude < 200) this.biomeState = "DESERT_OR_BASIN";
    else this.biomeState = "FOREST_OR_PLAIN";
    return this.biomeState;
  }
}
