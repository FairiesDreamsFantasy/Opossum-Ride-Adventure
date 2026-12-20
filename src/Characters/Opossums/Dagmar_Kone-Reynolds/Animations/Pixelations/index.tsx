/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export function getDagmarPixelationSettings(pixelSize: number) {
  return {
    characterId: "dagmar",
    retroScaleMultiplier: pixelSize > 4 ? 0.92 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.28 : 0.0,
  };
}
