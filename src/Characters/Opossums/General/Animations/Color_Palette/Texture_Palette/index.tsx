/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralAnimationsColorPaletteTexturePalette Procedural Value-Noise Texture Kernel
 * Deterministic 2D smoothstep value noise for surface micro-relief.
 */
function hash2D(ix: number, iy: number): number {
  let n = Math.imul(ix | 0, 374761393) ^ Math.imul(iy | 0, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

export function sampleCharactersOpossumsGeneralAnimationsColorPaletteTexturePaletteValueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);
  return (a + (b - a) * ux) * (1 - uy) + (c + (d - c) * ux) * uy;
}

export const CharactersOpossumsGeneralAnimationsColorPaletteTexturePaletteModule = { sampleValueNoise: sampleCharactersOpossumsGeneralAnimationsColorPaletteTexturePaletteValueNoise };
