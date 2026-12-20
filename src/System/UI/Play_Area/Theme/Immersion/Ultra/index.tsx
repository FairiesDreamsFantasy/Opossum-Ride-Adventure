/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { ThemeImmersionUltraGeneral } from "./General";

export interface ThemeImmersionUltraProps {
  children: React.ReactNode;
}

export const ThemeImmersionUltra: React.FC<ThemeImmersionUltraProps> = ({ children }) => {
  return (
    <div id="Theme_Immersion_Ultra_Layout" className="w-full h-screen bg-black text-white font-mono flex flex-col overflow-hidden relative">
      {children}
    </div>
  );
};

export { ThemeImmersionUltraGeneral };
