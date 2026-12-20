/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiPhysicsEngineGeneral } from "../General";
import { GeminiPhysicsEngineData } from "../Data";

export const PhysicsEngineWildcard = {
  General: GeminiPhysicsEngineGeneral,
  Data: GeminiPhysicsEngineData,
  systemName: "Gemini AI Physics Engine Supermodule"
};

export * from "../Data";
