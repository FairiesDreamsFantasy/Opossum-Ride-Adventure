/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiFlooringGeneral } from "../General";
import { GeminiFlooringData } from "../Data";
import { GeminiFlooringAnimations } from "../Animations";

export const FlooringWildcard = {
  General: GeminiFlooringGeneral,
  Data: GeminiFlooringData,
  Animations: GeminiFlooringAnimations,
  systemName: "Gemini Flooring Subsystem"
};

export * from "../Data";
