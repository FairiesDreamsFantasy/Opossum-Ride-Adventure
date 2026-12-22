/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export function getJahmellaPixelationSettings(pixelSize: number) {
  return {
    characterId: "jahmella",
    retroScaleMultiplier: pixelSize > 4 ? 0.98 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.22 : 0.0,
  };
}
