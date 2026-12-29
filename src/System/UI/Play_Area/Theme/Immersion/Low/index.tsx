/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Play Area Immersion Sub-Theme Module: Low
 */

import React from "react";

// --- Source: General/index.tsx ---
export const ThemeImmersionLowGeneral = {
  version: "1.0.0",
  type: "Immersion Low Subtheme Component",
  status: "ACTIVE"
};

// --- Source: index.tsx ---
export interface ThemeImmersionLowProps {
  children: React.ReactNode;
}

export const ThemeImmersionLow: React.FC<ThemeImmersionLowProps> = ({ children }) => {
  return (
    <div id="Theme_Immersion_Low_Layout" className="w-full min-h-screen bg-black text-cyan-200 font-mono flex flex-col relative overflow-y-auto">
      {children}
    </div>
  );
};
