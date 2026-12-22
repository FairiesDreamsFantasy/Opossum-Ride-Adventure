/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { ResolutionOpticsMath, DisplayOpticsMetrics } from "../ResolutionOpticsMath";

export class FourKDisplayOptics {
  public static readonly SPEC = Object.freeze({ width: 3840, height: 2160, scaleMultiplier: 3 });

  public static getOpticalTelemetry(fovDeg: number = 70, refreshHz: number = 60): DisplayOpticsMetrics {
    return ResolutionOpticsMath.computeDisplayOpticsMetrics(this.SPEC.width, this.SPEC.height, fovDeg, refreshHz);
  }
}
