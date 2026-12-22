/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { CameraData } from "./Data";
import { GeminiCameraGeneralEngine, GeminiCameraGeneral } from "./General";

export const GeminiCameraInput = {
  systemName: "Gemini Virtual Camera Perception System",
  Engine: GeminiCameraGeneralEngine,
  General: GeminiCameraGeneral,
  Data: CameraData,
};

export * from "./Data";
export * from "./General";
export default GeminiCameraInput;
