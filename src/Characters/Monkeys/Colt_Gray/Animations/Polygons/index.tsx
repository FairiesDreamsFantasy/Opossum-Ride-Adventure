/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { COLT_COLORS } from "../Color_Palette";

/**
 * Draws Colt's vector polygon wireframe on Canvas
 */
export function drawColtPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  ctx.strokeStyle = COLT_COLORS.wireframe;
  ctx.lineWidth = 1;
  ctx.strokeRect(px - ow / 2, py - oh, ow, oh);
}
