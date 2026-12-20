/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiProceduralGeneratorGeneral } from "../General";
import { GeminiProceduralGeneratorData } from "../Data";

export const ProceduralGeneratorWildcard = {
  General: GeminiProceduralGeneratorGeneral,
  Data: GeminiProceduralGeneratorData,
  systemName: "Gemini AI Procedural Generator Supermodule"
};

export * from "../Data";
