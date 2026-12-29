/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Play Area Theme Module: Dark
 */

import React from "react";

// --- Source: General/index.tsx ---
export const ThemeDarkGeneral = {
  version: "1.0.0",
  type: "Dark Theme Play Area Component",
  status: "ACTIVE"
};

// --- Source: index.tsx ---
export interface ThemeDarkProps {
  children: React.ReactNode;
}

export const ThemeDark: React.FC<ThemeDarkProps> = ({ children }) => {
  return (
    <div id="Theme_Dark_Layout" className="w-full min-h-screen bg-zinc-950 text-white font-sans flex flex-col transition-colors duration-300">
      {children}
    </div>
  );
};
