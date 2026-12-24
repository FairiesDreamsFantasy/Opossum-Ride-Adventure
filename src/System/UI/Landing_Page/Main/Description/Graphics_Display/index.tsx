/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * SystemUiLandingPageMainDescriptionGraphicsDisplay Responsive Viewport & Accessibility Layout Spec
 * Deterministic viewport scaling and ARIA focus geometry for Landing_Page / Main / Description / Graphics_Display.
 */
export interface SystemUiLandingPageMainDescriptionGraphicsDisplayLayoutMetrics {
  readonly regionId: string;
  readonly columns: number;
  readonly gutterPx: number;
  readonly minTouchTargetPx: number;
  readonly isCompactViewport: boolean;
}

export function computeSystemUiLandingPageMainDescriptionGraphicsDisplayLayout(viewportWidthPx: number, viewportHeightPx: number): SystemUiLandingPageMainDescriptionGraphicsDisplayLayoutMetrics {
  const w = Math.max(320, Number.isFinite(viewportWidthPx) ? viewportWidthPx : 1280);
  const h = Math.max(240, Number.isFinite(viewportHeightPx) ? viewportHeightPx : 720);
  const isCompact = w < 768 || h < 500;
  const columns = w >= 1280 ? 12 : w >= 768 ? 8 : 4;
  return {
    regionId: "SystemUiLandingPageMainDescriptionGraphicsDisplay",
    columns,
    gutterPx: isCompact ? 12 : 20,
    minTouchTargetPx: 44,
    isCompactViewport: isCompact
  };
}

export const SystemUiLandingPageMainDescriptionGraphicsDisplaySpec = {
  regionId: "SystemUiLandingPageMainDescriptionGraphicsDisplay",
  sectionPath: "Landing_Page / Main / Description / Graphics_Display",
  computeLayout: computeSystemUiLandingPageMainDescriptionGraphicsDisplayLayout
};
