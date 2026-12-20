/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { KeyboardLayoutType } from "../../../../../../types";
export * from "./VisualPresetMatrix";

export interface VisualConfig {
  is3D: boolean;
  resolution: number;
  antiAliasing: boolean;
  keyboardLayout: KeyboardLayoutType;
}

export const VISUAL_PRESETS = {
  PERFORMANCE: { is3D: false, resolution: 1, antiAliasing: false },
  QUALITY: { is3D: true, resolution: 2, antiAliasing: true }
};

export function getLayoutName(layout: KeyboardLayoutType): string {
  return "Scientific Layout: " + layout;
}
