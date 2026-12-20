/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { PigColorProfile } from "../../Color_Palette";

export class Pig3DProjection {
  public static projectPigWireframe(
    profile: PigColorProfile,
    animTime: number
  ) {
    return {
      bodyLength: 52,
      shoulderHeight: 36,
      tuskLength: profile.gender === "Boar" ? 8.5 : 2.0,
      trotCycleOffset: Math.sin(animTime * 6.0) * 4.0
    };
  }
}
