/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const RiceFieldCPP = {
  computeTerraceFlowLitersSec: (areaSqM: number, pumpDuty: number): number => Number((areaSqM * pumpDuty * 0.0045).toFixed(4))
};
