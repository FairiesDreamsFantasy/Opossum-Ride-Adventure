/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export function getKendraCurtisPixelationSettings(pixelSize: number) {
  return {
    characterId: "kendra_curtis",
    troop: "Curtis",
    statureMultiplier: 1.41,
    shimmerEffect: pixelSize > 1 ? 0.35 : 0.0
  };
}
