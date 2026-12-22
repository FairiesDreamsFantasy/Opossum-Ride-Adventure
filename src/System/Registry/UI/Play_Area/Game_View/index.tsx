/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface GameViewRegistryConfig {
  defaultWidth: number;
  defaultHeight: number;
  aspectRatio: string;
  defaultFov: number;
  supportedModes: string[];
  renderEngines: string[];
}

export const GameViewRegistry: GameViewRegistryConfig = {
  defaultWidth: 840,
  defaultHeight: 400,
  aspectRatio: "21:10",
  defaultFov: 70,
  supportedModes: ["rider", "pov"],
  renderEngines: ["3D-Perspective", "2D-TopDown", "Wireframe", "Solid"]
};
