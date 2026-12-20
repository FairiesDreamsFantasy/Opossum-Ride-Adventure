/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { ULTRA_HIGH_RESOLUTION_CONSTANTS } from "./General";

/**
 * Ultra High resolution calculations.
 */
export const ResolutionUltraHigh = {
  getUltraHighDimensions(width: number, height: number): { w: number; h: number } {
    return {
      w: Math.round(width * ULTRA_HIGH_RESOLUTION_CONSTANTS.SCALE_FACTOR),
      h: Math.round(height * ULTRA_HIGH_RESOLUTION_CONSTANTS.SCALE_FACTOR)
    };
  }
};

export default ResolutionUltraHigh;
export * from "./General";
