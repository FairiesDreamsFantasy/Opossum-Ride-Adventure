/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface UltraHighConfig {
  scaleFactor: number;
  label: string;
}

export const ULTRA_HIGH_CONSTANTS = {
  DEFAULT_SCALE: 4.0,
  LABEL: "Ultra High Definition"
};

export * from "./UltraHighScaleThresholds";
