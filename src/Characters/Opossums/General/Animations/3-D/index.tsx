/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralAnimations3D 3D Rodrigues Rotation & Perspective Projection Engine
 * Pure 3D vector kinematics and perspective camera projection.
 */
export interface Vec3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export function rotateRodrigues3D(v: Vec3, axis: Vec3, angleRad: number): Vec3 {
  const len = Math.hypot(axis.x, axis.y, axis.z) || 1;
  const kx = axis.x / len;
  const ky = axis.y / len;
  const kz = axis.z / len;
  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  const dot = kx * v.x + ky * v.y + kz * v.z;
  const cx = ky * v.z - kz * v.y;
  const cy = kz * v.x - kx * v.z;
  const cz = kx * v.y - ky * v.x;
  return {
    x: v.x * c + cx * s + kx * dot * (1 - c),
    y: v.y * c + cy * s + ky * dot * (1 - c),
    z: v.z * c + cz * s + kz * dot * (1 - c)
  };
}

export function projectPerspective3D(v: Vec3, fovRadians: number, aspect: number, nearPlane: number = 0.1): { x: number; y: number; depth: number } {
  const f = 1 / Math.tan(Math.max(0.2, Math.min(2.8, fovRadians)) * 0.5);
  const z = Math.max(nearPlane, v.z);
  return { x: (v.x * f) / (Math.max(0.1, aspect) * z), y: (v.y * f) / z, depth: z };
}

export const CharactersOpossumsGeneralAnimations3DModule = { rotateRodrigues3D, projectPerspective3D };
