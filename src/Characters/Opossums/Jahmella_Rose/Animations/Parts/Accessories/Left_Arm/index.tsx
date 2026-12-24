/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Jahmella_Rose Animations Parts Accessories Left_Arm Articulated Pendulum & Part Rig
 * Damped harmonic swing dynamics for accessories and articulated rig transforms.
 */
export interface PartRigTransform {
  readonly offsetX: number;
  readonly offsetY: number;
  readonly swingAngleRad: number;
  readonly angularVelocityRadPerSec: number;
}

export function stepCharactersOpossumsJahmellaRoseAnimationsPartsAccessoriesLeftArmTransform(
  angleRad: number,
  angularVel: number,
  carrierAccelX: number,
  dtSeconds: number,
  pendulumLengthMeters: number = 0.22,
  damping: number = 0.92
): PartRigTransform {
  const dt = Math.max(0.001, Math.min(0.05, Number.isFinite(dtSeconds) ? dtSeconds : 0.016));
  const L = Math.max(0.04, pendulumLengthMeters);
  const angularAccel = -(9.80665 / L) * Math.sin(angleRad) - (carrierAccelX / L) * Math.cos(angleRad);
  const nextVel = (angularVel + angularAccel * dt) * Math.pow(damping, dt * 60);
  const nextAngle = Math.max(-1.1, Math.min(1.1, angleRad + nextVel * dt));
  return {
    offsetX: Math.sin(nextAngle) * L,
    offsetY: Math.cos(nextAngle) * L,
    swingAngleRad: nextAngle,
    angularVelocityRadPerSec: nextVel
  };
}
