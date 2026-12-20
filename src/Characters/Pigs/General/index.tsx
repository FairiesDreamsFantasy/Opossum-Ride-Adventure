/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { FeralPigManager } from "../Feral/General";
import { GenericPigSynthesizerMaster } from "../Sounds/Synthesizer";

export class PigsMasterModule {
  public static Manager = FeralPigManager;
  public static Synthesizer = GenericPigSynthesizerMaster;
}
