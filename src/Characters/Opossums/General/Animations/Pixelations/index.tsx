/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralAnimationsPixelations Integer Pixel Quantizer & Bayer 4x4 Ordered Dither
 * Deterministic pixel-grid snapping and 4x4 Bayer threshold matrix.
 */
const BAYER_4X4: readonly (readonly number[])[] = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];

export function quantizePixelCoord(value: number, pixelSize: number = 4): number {
  const step = Math.max(1, Math.round(pixelSize));
  return Math.floor(value / step) * step;
}

export function bayerDitherThreshold(x: number, y: number): number {
  const row = ((Math.floor(y) % 4) + 4) % 4;
  const col = ((Math.floor(x) % 4) + 4) % 4;
  return (BAYER_4X4[row][col] + 0.5) / 16;
}

export const CharactersOpossumsGeneralAnimationsPixelationsModule = { quantizePixelCoord, bayerDitherThreshold };
