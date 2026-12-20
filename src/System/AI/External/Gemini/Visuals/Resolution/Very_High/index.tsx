/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { VERY_HIGH_RESOLUTION_CONSTANTS } from "./General";

/**
 * Very High resolution calculations.
 */
export const ResolutionVeryHigh = {
  getVeryHighDimensions(width: number, height: number): { w: number; h: number } {
    return {
      w: Math.round(width * VERY_HIGH_RESOLUTION_CONSTANTS.SCALE_FACTOR),
      h: Math.round(height * VERY_HIGH_RESOLUTION_CONSTANTS.SCALE_FACTOR)
    };
  }
};

export default ResolutionVeryHigh;
export * from "./General";
