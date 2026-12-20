/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export function getSandraPixelationSettings(blockSize: number) {
  return {
    characterId: "sandra",
    retroScaleMultiplier: blockSize > 4 ? 0.94 : 1.0,
    ditherIntensity: blockSize > 1 ? 0.20 : 0
  };
}

export default getSandraPixelationSettings;
