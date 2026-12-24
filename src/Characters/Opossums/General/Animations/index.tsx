/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralAnimations Deterministic Numeric & Hash Utilities
 * Pure, allocation-free math and 32-bit FNV-1a hashing primitives.
 */
export function clampFinite(value: number, min: number, max: number, fallback: number = min): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (Math.abs(edge1 - edge0) < 1e-9) return x >= edge1 ? 1 : 0;
  const t = clampFinite((x - edge0) / (edge1 - edge0), 0, 1, 0);
  return t * t * (3 - 2 * t);
}

export function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

export const CharactersOpossumsGeneralAnimationsModule = { clampFinite, smoothstep, fnv1a32 };
