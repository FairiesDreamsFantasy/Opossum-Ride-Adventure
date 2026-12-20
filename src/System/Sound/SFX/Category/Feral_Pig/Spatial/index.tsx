/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export * from "./General";

import { FeralPigStereoCalibrator, FeralPigSpatialParameters, CalibratedAcousticProfile } from "./General";

export const FeralPigSpatialAudio = {
  Calibrator: FeralPigStereoCalibrator,
  calculateAcoustics: FeralPigStereoCalibrator.calculateAcoustics.bind(FeralPigStereoCalibrator),
  createSpatialSubchain: FeralPigStereoCalibrator.createSpatialSubchain.bind(FeralPigStereoCalibrator)
};
