/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface UltraLowConfig {
  scaleFactor: number;
  label: string;
}

export const ULTRA_LOW_CONSTANTS = {
  DEFAULT_SCALE: 0.15,
  LABEL: "Ultra Low Definition"
};

export * from "./UltraLowScaleThresholds";
