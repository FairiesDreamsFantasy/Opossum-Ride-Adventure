/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralAnimationsColorPalette Colorimetry & WCAG Contrast Mathematics
 * sRGB linearization, Rec.709 relative luminance, and WCAG 2.1 contrast ratio.
 */
export function srgbChannelToLinear(channel255: number): number {
  const c = Math.max(0, Math.min(255, channel255)) / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function relativeLuminanceHex(hex: string): number {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return 0;
  const r = srgbChannelToLinear(parseInt(clean.slice(0, 2), 16));
  const g = srgbChannelToLinear(parseInt(clean.slice(2, 4), 16));
  const b = srgbChannelToLinear(parseInt(clean.slice(4, 6), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function wcagContrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminanceHex(hexA);
  const l2 = relativeLuminanceHex(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export const CharactersOpossumsGeneralAnimationsColorPaletteModule = { srgbChannelToLinear, relativeLuminanceHex, wcagContrastRatio };
