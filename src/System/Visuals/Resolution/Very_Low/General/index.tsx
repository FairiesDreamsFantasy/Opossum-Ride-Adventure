/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface VeryLowConfig {
  scaleFactor: number;
  label: string;
}

export const VERY_LOW_CONSTANTS = {
  DEFAULT_SCALE: 0.35,
  LABEL: "Very Low Definition"
};

export * from "./VeryLowScaleThresholds";
