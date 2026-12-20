/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface ObjectAnimationState {
  frame: number;
  scale: number;
  rotation: number;
  opacity: number;
}

export function computePulseScale(frame: number, speed = 0.05): number {
  return 1 + Math.sin(frame * speed) * 0.08;
}
