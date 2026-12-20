/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface PigAttributeState {
  isSmashed: boolean;
  smashTimestamp?: number;
  smashDurationMs: number;
  floatingScore?: number;
  scoreDisplayDurationMs: number;
  opacity: number;
}
