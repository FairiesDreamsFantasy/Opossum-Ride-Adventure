/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface AccessibilityEngineConfigModel {
  name: "System Accessibility Engine";
  version: "0.1.1";
  standard: "40,000,000,000%_ULTRA_BROAD";
  wcagAAMinimumContrastRatio: 4.5;
  wcagAAALargeContrastRatio: 7.0;
  spatialAudioChannelWidthDeg: number;
  frequencyRangeHz: { min: number; max: number };
  tactileFeedbackSampleRate: number;
}

export const AccessibilityEngineGeneralConfig: AccessibilityEngineConfigModel = {
  name: "System Accessibility Engine",
  version: "0.1.1",
  standard: "40,000,000,000%_ULTRA_BROAD",
  wcagAAMinimumContrastRatio: 4.5,
  wcagAAALargeContrastRatio: 7.0,
  spatialAudioChannelWidthDeg: 180,
  frequencyRangeHz: { min: 60, max: 12000 },
  tactileFeedbackSampleRate: 60
};

export * from "./SensoryThresholds";
export * from "./AccessibilityInvariants";

