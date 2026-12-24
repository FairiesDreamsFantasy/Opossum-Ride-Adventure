/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * SystemUiPlayAreaMainHudDisplayGeneral Responsive Viewport & Accessibility Layout Spec
 * Deterministic viewport scaling and ARIA focus geometry for Play_Area / Main / HUD_Display / General.
 */
export interface SystemUiPlayAreaMainHudDisplayGeneralLayoutMetrics {
  readonly regionId: string;
  readonly columns: number;
  readonly gutterPx: number;
  readonly minTouchTargetPx: number;
  readonly isCompactViewport: boolean;
}

export function computeSystemUiPlayAreaMainHudDisplayGeneralLayout(viewportWidthPx: number, viewportHeightPx: number): SystemUiPlayAreaMainHudDisplayGeneralLayoutMetrics {
  const w = Math.max(320, Number.isFinite(viewportWidthPx) ? viewportWidthPx : 1280);
  const h = Math.max(240, Number.isFinite(viewportHeightPx) ? viewportHeightPx : 720);
  const isCompact = w < 768 || h < 500;
  const columns = w >= 1280 ? 12 : w >= 768 ? 8 : 4;
  return {
    regionId: "SystemUiPlayAreaMainHudDisplayGeneral",
    columns,
    gutterPx: isCompact ? 12 : 20,
    minTouchTargetPx: 44,
    isCompactViewport: isCompact
  };
}

export const SystemUiPlayAreaMainHudDisplayGeneralSpec = {
  regionId: "SystemUiPlayAreaMainHudDisplayGeneral",
  sectionPath: "Play_Area / Main / HUD_Display / General",
  computeLayout: computeSystemUiPlayAreaMainHudDisplayGeneralLayout
};
