/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * SystemUiPlayAreaMainGameViewGeneral Responsive Viewport & Accessibility Layout Spec
 * Deterministic viewport scaling and ARIA focus geometry for Play_Area / Main / Game_View / General.
 */
export interface SystemUiPlayAreaMainGameViewGeneralLayoutMetrics {
  readonly regionId: string;
  readonly columns: number;
  readonly gutterPx: number;
  readonly minTouchTargetPx: number;
  readonly isCompactViewport: boolean;
}

export function computeSystemUiPlayAreaMainGameViewGeneralLayout(viewportWidthPx: number, viewportHeightPx: number): SystemUiPlayAreaMainGameViewGeneralLayoutMetrics {
  const w = Math.max(320, Number.isFinite(viewportWidthPx) ? viewportWidthPx : 1280);
  const h = Math.max(240, Number.isFinite(viewportHeightPx) ? viewportHeightPx : 720);
  const isCompact = w < 768 || h < 500;
  const columns = w >= 1280 ? 12 : w >= 768 ? 8 : 4;
  return {
    regionId: "SystemUiPlayAreaMainGameViewGeneral",
    columns,
    gutterPx: isCompact ? 12 : 20,
    minTouchTargetPx: 44,
    isCompactViewport: isCompact
  };
}

export const SystemUiPlayAreaMainGameViewGeneralSpec = {
  regionId: "SystemUiPlayAreaMainGameViewGeneral",
  sectionPath: "Play_Area / Main / Game_View / General",
  computeLayout: computeSystemUiPlayAreaMainGameViewGeneralLayout
};
