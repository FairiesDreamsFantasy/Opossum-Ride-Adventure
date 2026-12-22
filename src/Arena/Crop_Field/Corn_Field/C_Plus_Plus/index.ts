/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const CornFieldCPP = {
  computeLeafFlutterHz: (windSpeed: number): number => Number((1.2 + windSpeed * 0.18).toFixed(4))
};
