/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { ResolutionOpticsMath, DisplayOpticsMetrics } from "../ResolutionOpticsMath";

export class TwoKDisplayOptics {
  public static readonly SPEC = Object.freeze({ width: 2560, height: 1440, scaleMultiplier: 1.5 });

  public static getOpticalTelemetry(fovDeg: number = 70, refreshHz: number = 60): DisplayOpticsMetrics {
    return ResolutionOpticsMath.computeDisplayOpticsMetrics(this.SPEC.width, this.SPEC.height, fovDeg, refreshHz);
  }
}
