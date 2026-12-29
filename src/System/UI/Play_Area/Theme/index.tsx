/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Play Area Theme Registry & Root Module
 */

// --- Source: Animations/General/index.tsx ---
export const ThemeAnimationsGeneral = {
  version: "1.0.0",
  type: "Theme Background GPU Animation Helper",
  zeroSpikeGuarantee: true,
  status: "ACTIVE"
};

export const THEME_ANIMATION_CLASSES = {
  fadeIn: "transition-all duration-300 ease-in-out",
  quiltedGlow: "animate-pulse duration-[3000ms]",
  storybookPageTurn: "transition-transform duration-500 transform-gpu",
  gardenShimmer: "transition-colors duration-700 ease-out"
};

// --- Source: General/index.tsx ---
export const ThemePlayAreaGeneral = {
  version: "1.0.0",
  type: "Play Area Central Theme System",
  status: "ACTIVE"
};

// --- Source: index.tsx (Scientifically Sorted Theme Exports) ---
export * from "./Dark";
export * from "./Forest";
export * from "./Garden";
export * from "./Immersion";
export * from "./Light";
export * from "./Quilted";
export * from "./Storybook";
