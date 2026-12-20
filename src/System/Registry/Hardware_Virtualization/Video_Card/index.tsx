/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface VideoCardSpecification {
  targetFPS: number;
  canvasResolutionWidth: number;
  canvasResolutionHeight: number;
  aspectRatio: string;
}

export const VideoCardRegistry: VideoCardSpecification = {
  targetFPS: 60,
  canvasResolutionWidth: 840,
  canvasResolutionHeight: 400,
  aspectRatio: "2.1:1 Landscape"
};
