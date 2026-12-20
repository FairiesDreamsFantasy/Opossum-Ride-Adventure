/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GenericCowSynthesizer } from "../../../System/Sound/SFX/Synthesizer/Special_Effects/Animal/Generic/Cattle/Cow";

/**
 * Cattle Character Module
 * Features local frequency-sweep synthesis for "Moo" vocalizations.
 */
export class CattleCharacter {
  public playMoo(ctx: AudioContext, dest: AudioNode) {
    GenericCowSynthesizer.playMoo(ctx, dest);
  }
}

export const globalCattle = new CattleCharacter();
