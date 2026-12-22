/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { 
  drawMelissa3D, 
  drawMelissa2D, 
  getMelissaPixelationSettings, 
  drawMelissaPolygons 
} from "./Animations";
import { playMelissaElegantChatter } from "./Sounds/Elegant_Chatter";
import { MELISSA_OPOSSUM_UNITS } from "./Units";

export const MelissaOpossum = {
  draw3D: drawMelissa3D,
  draw2D: drawMelissa2D,
  getPixelationSettings: getMelissaPixelationSettings,
  drawPolygons: drawMelissaPolygons,
  playChatter: playMelissaElegantChatter,
  units: MELISSA_OPOSSUM_UNITS,
  metadata: {
    themeColor: "#9ca3af",
    textColor: "text-slate-200",
    particleColor: "rgba(156, 163, 175, 0.4)",
  }
};

export { MELISSA_OPOSSUM_UNITS };

