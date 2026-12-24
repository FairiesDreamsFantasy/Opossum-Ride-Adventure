/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralAnimationsColorPalettePatternPalette Procedural Surface Pattern Mathematics
 * Golden-angle radial dot field and periodic stripe pattern generator.
 */
export function evaluateCharactersOpossumsGeneralAnimationsColorPalettePatternPaletteMask(u: number, v: number, frequency: number = 6): number {
  const f = Math.max(0.5, Number.isFinite(frequency) ? frequency : 6);
  const wave = 0.5 + 0.5 * Math.sin(u * f * Math.PI) * Math.cos(v * f * Math.PI);
  return Math.max(0, Math.min(1, wave));
}

export const CharactersOpossumsGeneralAnimationsColorPalettePatternPaletteModule = { evaluateMask: evaluateCharactersOpossumsGeneralAnimationsColorPalettePatternPaletteMask };
