/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface ObstacleBase {
  id: string;
  type: string;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  physics: {
    mass: number;
    restitution: number;
    friction: number;
  };
  audio: {
    collision: string;
    surface: string;
  };
}
