/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralAnimationsPolygons Polygon Topology & Shoelace Centroid Solver
 * Signed polygon area, winding detection, and geometric centroid computation.
 */
export interface PolyPoint {
  readonly x: number;
  readonly y: number;
}

export function computePolygonSignedArea(vertices: readonly PolyPoint[]): number {
  if (vertices.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < vertices.length; i++) {
    const a = vertices[i];
    const b = vertices[(i + 1) % vertices.length];
    sum += a.x * b.y - b.x * a.y;
  }
  return sum * 0.5;
}

export function computePolygonCentroid(vertices: readonly PolyPoint[]): PolyPoint {
  const area = computePolygonSignedArea(vertices);
  if (Math.abs(area) < 1e-9 || vertices.length < 3) {
    return vertices[0] ?? { x: 0, y: 0 };
  }
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < vertices.length; i++) {
    const a = vertices[i];
    const b = vertices[(i + 1) % vertices.length];
    const cross = a.x * b.y - b.x * a.y;
    cx += (a.x + b.x) * cross;
    cy += (a.y + b.y) * cross;
  }
  const factor = 1 / (6 * area);
  return { x: cx * factor, y: cy * factor };
}

export const CharactersOpossumsGeneralAnimationsPolygonsModule = { computePolygonSignedArea, computePolygonCentroid };
