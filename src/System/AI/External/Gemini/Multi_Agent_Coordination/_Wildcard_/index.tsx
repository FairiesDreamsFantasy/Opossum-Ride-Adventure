/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiMultiAgentCoordinationGeneral } from "../General";
import { GeminiMultiAgentCoordinationData } from "../Data";

export const MultiAgentCoordinationWildcard = {
  General: GeminiMultiAgentCoordinationGeneral,
  Data: GeminiMultiAgentCoordinationData,
  systemName: "Gemini AI Multi Agent Coordination Supermodule"
};

export * from "../Data";
