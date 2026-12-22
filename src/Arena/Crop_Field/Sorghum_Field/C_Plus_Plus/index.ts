/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const SorghumFieldCPP = {
  computePlumeDragCoeff: (stalkHeightM: number): number => Number((0.85 + stalkHeightM * 0.12).toFixed(4))
};
