/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { InGameAccessibilityGeneral } from "./General";
import { InGameLocalNarrationEngine } from "./Narration";
import { InGameRadarScanner } from "./Radar";
import { InGameKeyTapManager } from "./Key_Taps";

export * from "./General";
export * from "./Narration";
export * from "./Radar";
export * from "./Key_Taps";

export const InGameAccessibility = {
  General: InGameAccessibilityGeneral,
  Narration: InGameLocalNarrationEngine,
  Radar: InGameRadarScanner,
  KeyTaps: InGameKeyTapManager
};

export default InGameAccessibility;
