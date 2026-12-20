/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiDoorsGeneral } from "../General";
import { GeminiDoorsData } from "../Data";
import { GeminiDoorsAnimations } from "../Animations";

export const DoorsWildcard = {
  General: GeminiDoorsGeneral,
  Data: GeminiDoorsData,
  Animations: GeminiDoorsAnimations,
  systemName: "Gemini Doors Subsystem"
};

export * from "../Data";
