/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export function getAmaraPixelationSettings(pixelSize: number) {
  return {
    characterId: "amara",
    retroScaleMultiplier: pixelSize > 4 ? 0.9 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.1 : 0.0,
  };
}
