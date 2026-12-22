/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class WildernessNarrationCSharp {
  private biomeZone: string = "ALPINE";
  public setZone(zone: string): string {
    this.biomeZone = zone.toUpperCase();
    return this.biomeZone;
  }
}
