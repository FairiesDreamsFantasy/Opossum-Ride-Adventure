/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const BarleyFieldCPP = {
  computeAwnAcousticScatter: (density: number): number => Number((density * 0.042).toFixed(4))
};
