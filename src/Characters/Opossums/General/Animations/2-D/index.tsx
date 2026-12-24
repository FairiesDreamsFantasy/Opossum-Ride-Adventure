/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralAnimations2D 2D Affine Transform & Cubic Hermite Engine
 * Deterministic 2D matrix transforms and C1-continuous Hermite interpolation.
 */
export interface Vec2 {
  readonly x: number;
  readonly y: number;
}

export function transform2DAffine(
  point: Vec2,
  tx: number,
  ty: number,
  rotationRad: number,
  scaleX: number = 1,
  scaleY: number = 1
): Vec2 {
  const c = Math.cos(rotationRad);
  const s = Math.sin(rotationRad);
  const sx = point.x * scaleX;
  const sy = point.y * scaleY;
  return {
    x: sx * c - sy * s + tx,
    y: sx * s + sy * c + ty
  };
}

export function hermiteInterpolate2D(p0: Vec2, m0: Vec2, p1: Vec2, m1: Vec2, t: number): Vec2 {
  const u = Math.max(0, Math.min(1, t));
  const u2 = u * u;
  const u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h01 = -2 * u3 + 3 * u2;
  const h11 = u3 - u2;
  return {
    x: h00 * p0.x + h10 * m0.x + h01 * p1.x + h11 * m1.x,
    y: h00 * p0.y + h10 * m0.y + h01 * p1.y + h11 * m1.y
  };
}

export const CharactersOpossumsGeneralAnimations2DModule = { transform2DAffine, hermiteInterpolate2D };
