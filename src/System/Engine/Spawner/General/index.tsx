/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * General helper functions and utilities for the Spawner Engine module.
 */
export const SpawnerGeneral = {
  /**
   * Safe check for coordinates within level distance boundaries.
   */
  isWithinBounds: (z: number, targetDistance: number, buffer: number = 91.44): boolean => {
    return z >= buffer && z <= targetDistance - buffer;
  }
};
