/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Arden-Rosie_Kone-Reynolds Prehensile Tail Damped Wave Kinematics
 * Multi-segment harmonic traveling-wave solver for prehensile tail balance.
 */
export interface TailSegmentPose {
  readonly segmentIndex: number;
  readonly x: number;
  readonly y: number;
  readonly tangentAngleRad: number;
}

export function computeCharactersOpossumsArdenRosieKoneReynoldsAnimationsPartsBodyTailChain(
  timeSeconds: number,
  strideSpeed: number,
  segments: number = 8,
  segmentLength: number = 0.14
): TailSegmentPose[] {
  const count = Math.max(2, Math.min(24, Math.floor(segments)));
  const result: TailSegmentPose[] = [];
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const amp = 0.18 + 0.34 * u * u;
    const angle = amp * Math.sin(timeSeconds * (2.6 + strideSpeed * 0.45) - u * 2.4);
    cx -= Math.cos(angle) * segmentLength;
    cy += Math.sin(angle) * segmentLength;
    result.push({ segmentIndex: i, x: cx, y: cy, tangentAngleRad: angle });
  }
  return result;
}
