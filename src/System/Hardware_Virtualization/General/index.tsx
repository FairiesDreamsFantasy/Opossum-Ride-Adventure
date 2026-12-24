/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * SystemHardwareVirtualizationGeneral Fixed-Timestep Virtual Clock & Frame Budget Scheduler
 * Prevents simulation spiral-of-death with bounded fixed-step accumulation.
 */
export interface FrameStepPlan {
  readonly fixedSteps: number;
  readonly remainingAccumulatorSec: number;
  readonly interpolationAlpha: number;
}

export function computeFixedTimestepPlan(
  accumulatorSec: number,
  frameDeltaSec: number,
  fixedStepSec: number = 1 / 60,
  maxStepsPerFrame: number = 5
): FrameStepPlan {
  const step = Math.max(1 / 240, fixedStepSec);
  const clampedDelta = Math.max(0, Math.min(step * maxStepsPerFrame, frameDeltaSec));
  let acc = Math.max(0, accumulatorSec) + clampedDelta;
  let fixedSteps = 0;
  while (acc >= step && fixedSteps < maxStepsPerFrame) {
    acc -= step;
    fixedSteps += 1;
  }
  return {
    fixedSteps,
    remainingAccumulatorSec: acc,
    interpolationAlpha: Math.max(0, Math.min(1, acc / step))
  };
}

export const SystemHardwareVirtualizationGeneralModule = { computeFixedTimestepPlan };
