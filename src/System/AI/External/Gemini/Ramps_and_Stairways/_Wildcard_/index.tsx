/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiRampsAndStairwaysGeneral } from "../General";
import { GeminiRampsAndStairwaysData } from "../Data";
import { GeminiRampsAndStairwaysAnimations } from "../Animations";

export const RampsAndStairwaysWildcard = {
  General: GeminiRampsAndStairwaysGeneral,
  Data: GeminiRampsAndStairwaysData,
  Animations: GeminiRampsAndStairwaysAnimations,
  systemName: "Gemini RampsAndStairways Subsystem"
};

export * from "../Data";
