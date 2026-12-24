/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * CharactersOpossumsGeneralAnimationsMovementGeneral Critically Damped Spring-Damper Kinematics
 * Stable semi-implicit Euler integration for smooth locomotion transitions.
 */
export interface SpringState {
  readonly value: number;
  readonly velocity: number;
}

export function stepCriticallyDampedSpring(
  state: SpringState,
  target: number,
  omegaRadPerSec: number,
  dtSeconds: number
): SpringState {
  const dt = Math.max(0.001, Math.min(0.05, dtSeconds));
  const w = Math.max(0.1, omegaRadPerSec);
  const x = state.value - target;
  const v = state.velocity;
  const decay = Math.exp(-w * dt);
  const nextX = (x + (v + w * x) * dt) * decay;
  const nextV = (v - (v + w * x) * w * dt) * decay;
  return { value: target + nextX, velocity: nextV };
}

export const CharactersOpossumsGeneralAnimationsMovementGeneralModule = { stepCriticallyDampedSpring };
