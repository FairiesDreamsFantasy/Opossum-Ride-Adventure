/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * SystemUiLandingPageMainDescriptionGraphicsDisplayGeneral Responsive Viewport & Accessibility Layout Spec
 * Deterministic viewport scaling and ARIA focus geometry for Landing_Page / Main / Description / Graphics_Display / General.
 */
export interface SystemUiLandingPageMainDescriptionGraphicsDisplayGeneralLayoutMetrics {
  readonly regionId: string;
  readonly columns: number;
  readonly gutterPx: number;
  readonly minTouchTargetPx: number;
  readonly isCompactViewport: boolean;
}

export function computeSystemUiLandingPageMainDescriptionGraphicsDisplayGeneralLayout(viewportWidthPx: number, viewportHeightPx: number): SystemUiLandingPageMainDescriptionGraphicsDisplayGeneralLayoutMetrics {
  const w = Math.max(320, Number.isFinite(viewportWidthPx) ? viewportWidthPx : 1280);
  const h = Math.max(240, Number.isFinite(viewportHeightPx) ? viewportHeightPx : 720);
  const isCompact = w < 768 || h < 500;
  const columns = w >= 1280 ? 12 : w >= 768 ? 8 : 4;
  return {
    regionId: "SystemUiLandingPageMainDescriptionGraphicsDisplayGeneral",
    columns,
    gutterPx: isCompact ? 12 : 20,
    minTouchTargetPx: 44,
    isCompactViewport: isCompact
  };
}

export const SystemUiLandingPageMainDescriptionGraphicsDisplayGeneralSpec = {
  regionId: "SystemUiLandingPageMainDescriptionGraphicsDisplayGeneral",
  sectionPath: "Landing_Page / Main / Description / Graphics_Display / General",
  computeLayout: computeSystemUiLandingPageMainDescriptionGraphicsDisplayGeneralLayout
};
