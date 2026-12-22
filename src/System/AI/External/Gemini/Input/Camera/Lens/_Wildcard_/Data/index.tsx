/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface WildcardLensConfig {
  tierName: string;
  gridMultiplier: number;
  chromaticAberration: number;
}

export const WildcardLensData = {
  defaultTier: "Wildcard_Adaptive_Grid",
  gridMultiplier: 1.0,
  chromaticAberration: 0.0001
};
