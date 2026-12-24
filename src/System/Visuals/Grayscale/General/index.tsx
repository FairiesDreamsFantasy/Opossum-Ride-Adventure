/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * SystemVisualsGrayscaleGeneral Optical Resolution & Luminance Signal Processing
 * Rec.709 luminance weighting, Lanczos-2 scaling kernel, and modular typographic scaling.
 */
export function rec709Luminance(r: number, g: number, b: number): number {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function lanczos2Weight(x: number): number {
  const ax = Math.abs(x);
  if (ax < 1e-6) return 1;
  if (ax >= 2) return 0;
  const px = Math.PI * ax;
  return (Math.sin(px) / px) * (Math.sin(px * 0.5) / (px * 0.5));
}

export function computeAspectFitDimensions(
  srcW: number,
  srcH: number,
  maxW: number,
  maxH: number
): { width: number; height: number; scale: number } {
  const sw = Math.max(1, srcW);
  const sh = Math.max(1, srcH);
  const scale = Math.min(Math.max(1, maxW) / sw, Math.max(1, maxH) / sh);
  return { width: Math.round(sw * scale), height: Math.round(sh * scale), scale };
}

export const SystemVisualsGrayscaleGeneralModule = { rec709Luminance, lanczos2Weight, computeAspectFitDimensions };
