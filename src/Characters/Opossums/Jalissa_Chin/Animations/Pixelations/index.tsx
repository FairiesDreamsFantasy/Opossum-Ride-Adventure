/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export function getJalissaPixelationSettings(pixelSize: number) {
  return {
    characterId: "jalissa",
    retroScaleMultiplier: pixelSize > 4 ? 0.94 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.2 : 0.0,
  };
}
