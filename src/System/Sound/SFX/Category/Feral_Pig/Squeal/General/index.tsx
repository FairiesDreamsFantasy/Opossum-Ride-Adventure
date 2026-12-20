/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GenericSowSynthesizer } from "../../../../Synthesizer/Special_Effects/Animal/Generic/Pig/Sow";

export class FeralPigSquealSound {
  public static play(ctx: AudioContext, dest: AudioNode, pitch: number = 1.0) {
    GenericSowSynthesizer.playSowSqueal(ctx, dest, pitch);
  }
}
