/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { VISUAL_CONSTANTS } from "../../../Visuals/General";

/**
 * Visuals General Registry
 * Manages core rendering constants and palette definitions.
 */
export const VisualsGeneralRegistry = {
  id: "visuals_general",
  name: "Visuals General",
  Constants: VISUAL_CONSTANTS,
  timestamp: new Date().toISOString()
};
