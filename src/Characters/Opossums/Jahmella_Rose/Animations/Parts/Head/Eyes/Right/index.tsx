/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Jahmella_Rose Ocular Saccade & Blink Kinematics
 * Smooth damped-gaze target projection and physiological blink curve.
 */
export interface EyeGazeState {
  readonly pupilOffsetX: number;
  readonly pupilOffsetY: number;
  readonly eyelidOpenness: number;
}

export function computeCharactersOpossumsJahmellaRoseAnimationsPartsHeadEyesRightGaze(
  lookDx: number,
  lookDy: number,
  timeSeconds: number,
  maxRadius: number = 0.28
): EyeGazeState {
  const len = Math.hypot(lookDx, lookDy);
  const scale = len > 1e-4 ? Math.min(maxRadius, len) / len : 0;
  const blinkPhase = (timeSeconds % 4.6) / 4.6;
  const eyelidOpenness = blinkPhase > 0.96 ? Math.abs((blinkPhase - 0.98) / 0.02) : 1.0;
  return {
    pupilOffsetX: lookDx * scale,
    pupilOffsetY: lookDy * scale,
    eyelidOpenness: Math.max(0, Math.min(1, eyelidOpenness))
  };
}
