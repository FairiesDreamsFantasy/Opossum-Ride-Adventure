/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Play Area Theme Module: Light
 */

import React from "react";

// --- Source: General/index.tsx ---
export const ThemeLightGeneral = {
  version: "1.0.0",
  type: "Light Theme Play Area Component",
  status: "ACTIVE"
};

// --- Source: index.tsx ---
export interface ThemeLightProps {
  children: React.ReactNode;
}

export const ThemeLight: React.FC<ThemeLightProps> = ({ children }) => {
  return (
    <div id="Theme_Light_Layout" className="w-full min-h-screen bg-stone-100 text-stone-900 font-sans flex flex-col transition-colors duration-300">
      {children}
    </div>
  );
};
