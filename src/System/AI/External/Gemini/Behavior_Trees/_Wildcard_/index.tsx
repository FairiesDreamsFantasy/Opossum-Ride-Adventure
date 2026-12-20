/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiBehaviorTreesGeneral } from "../General";
import { GeminiBehaviorTreesData } from "../Data";

export const BehaviorTreesWildcard = {
  General: GeminiBehaviorTreesGeneral,
  Data: GeminiBehaviorTreesData,
  systemName: "Gemini AI Behavior Trees Supermodule"
};

export * from "../Data";
