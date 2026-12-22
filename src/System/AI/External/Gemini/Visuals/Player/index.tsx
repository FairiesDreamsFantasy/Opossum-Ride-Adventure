/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { VisualPlayerData } from "./Data";
import { GeminiVisualPlayerGeneralEngine, GeminiVisualPlayerGeneral } from "./General";

export const GeminiVisualPlayer = {
  systemName: "Gemini Visual Player System",
  Engine: GeminiVisualPlayerGeneralEngine,
  General: GeminiVisualPlayerGeneral,
  Data: VisualPlayerData,
};

export * from "./Data";
export * from "./General";
export default GeminiVisualPlayer;
