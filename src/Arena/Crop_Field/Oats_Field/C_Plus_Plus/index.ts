/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const OatsFieldCPP = {
  computePanicleShimmerFreq: (windVelocity: number): number => Number((1900 + windVelocity * 55).toFixed(2))
};
