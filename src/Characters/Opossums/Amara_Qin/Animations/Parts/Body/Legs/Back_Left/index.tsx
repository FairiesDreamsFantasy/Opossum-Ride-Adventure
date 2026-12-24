/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Amara_Qin Animations Parts Body Legs Back_Left Analytical 2-Bone IK Solver
 * Law-of-cosines inverse kinematics solver for quadruped opossum limb articulation.
 */
export interface LimbIKSolution {
  readonly hipAngleRad: number;
  readonly kneeAngleRad: number;
  readonly reachable: boolean;
}

export function solveCharactersOpossumsAmaraQinAnimationsPartsBodyLegsBackLeftIK(
  targetX: number,
  targetY: number,
  upperLength: number = 0.48,
  lowerLength: number = 0.44
): LimbIKSolution {
  const l1 = Math.max(0.05, upperLength);
  const l2 = Math.max(0.05, lowerLength);
  const rawDist = Math.hypot(targetX, targetY);
  const maxReach = l1 + l2 - 1e-4;
  const minReach = Math.abs(l1 - l2) + 1e-4;
  const clampedDist = Math.max(minReach, Math.min(maxReach, rawDist));
  const cosKnee = (l1 * l1 + l2 * l2 - clampedDist * clampedDist) / (2 * l1 * l2);
  const kneeAngleRad = Math.PI - Math.acos(Math.max(-1, Math.min(1, cosKnee)));
  const cosAlpha = (l1 * l1 + clampedDist * clampedDist - l2 * l2) / (2 * l1 * clampedDist);
  const hipAngleRad = Math.atan2(targetY, targetX) - Math.acos(Math.max(-1, Math.min(1, cosAlpha)));
  return {
    hipAngleRad,
    kneeAngleRad,
    reachable: rawDist <= maxReach && rawDist >= minReach
  };
}
