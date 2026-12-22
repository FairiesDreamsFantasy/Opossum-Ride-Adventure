/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const WheatFieldCPP = {
  computeWheatSwayRad: (windSpeed: number, phase: number): number => Number((Math.sin(phase) * Math.min(0.25, windSpeed * 0.02)).toFixed(5))
};
