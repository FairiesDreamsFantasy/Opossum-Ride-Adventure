/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiVFXRendererGeneral } from "../General";
import { GeminiVFXRendererData } from "../Data";

export const VFXRendererWildcard = {
  General: GeminiVFXRendererGeneral,
  Data: GeminiVFXRendererData,
  systemName: "Gemini AI VFX Renderer Supermodule"
};

export * from "../Data";
