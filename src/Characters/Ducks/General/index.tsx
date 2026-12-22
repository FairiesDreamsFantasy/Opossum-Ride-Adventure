/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GenericDrakeSynthesizer } from "../../../System/Sound/SFX/Synthesizer/Special_Effects/Animal/Generic/Duck/Drake";

/**
 * Duck Character Module
 * Features local frequency-sweep synthesis for "Quack" vocalizations.
 */
export class DuckCharacter {
  public playQuack(ctx: AudioContext, dest: AudioNode) {
    GenericDrakeSynthesizer.playQuack(ctx, dest);
  }
}

export const globalDuck = new DuckCharacter();
