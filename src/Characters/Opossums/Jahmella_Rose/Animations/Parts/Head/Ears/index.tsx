/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Jahmella_Rose Pinna Acoustic Tracking Kinematics
 * Computes bilateral ear rotation angles toward an azimuth sound source.
 */
export interface EarOrientation {
  readonly leftEarAngleRad: number;
  readonly rightEarAngleRad: number;
  readonly interauralTimeDiffMs: number;
}

export function computeCharactersOpossumsJahmellaRoseAnimationsPartsHeadEarsTracking(
  soundAzimuthRad: number,
  headWidthMeters: number = 0.24
): EarOrientation {
  const az = Math.max(-Math.PI, Math.min(Math.PI, Number.isFinite(soundAzimuthRad) ? soundAzimuthRad : 0));
  const clampedTurn = Math.max(-0.65, Math.min(0.65, az * 0.55));
  const itdSec = (Math.max(0.05, headWidthMeters) / 343.2) * Math.sin(az);
  return {
    leftEarAngleRad: clampedTurn - 0.12,
    rightEarAngleRad: clampedTurn + 0.12,
    interauralTimeDiffMs: itdSec * 1000
  };
}
