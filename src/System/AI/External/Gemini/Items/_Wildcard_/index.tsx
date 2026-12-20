/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiItemsGeneral } from "../General";
import { GeminiItemsData } from "../Data";
import { GeminiItemsAnimations } from "../Animations";

export const ItemsWildcard = {
  General: GeminiItemsGeneral,
  Data: GeminiItemsData,
  Animations: GeminiItemsAnimations,
  systemName: "Gemini Items Subsystem"
};

export * from "../Data";
