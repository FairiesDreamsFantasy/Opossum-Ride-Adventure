/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiObstaclesGeneral } from "../General";
import { GeminiObstaclesData } from "../Data";
import { GeminiObstaclesAnimations } from "../Animations";

export const ObstaclesWildcard = {
  General: GeminiObstaclesGeneral,
  Data: GeminiObstaclesData,
  Animations: GeminiObstaclesAnimations,
  systemName: "Gemini Obstacles Subsystem"
};

export * from "../Data";
