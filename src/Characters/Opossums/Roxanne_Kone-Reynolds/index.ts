/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { 
  drawRoxanne3D, 
  drawRoxanne2D, 
  getRoxannePixelationSettings, 
  drawRoxannePolygons 
} from "./Animations";
import { playRoxanneElegantChatter } from "./Sounds/Elegant_Chatter";
import { ROXANNE_KONE_REYNOLDS_UNITS } from "./Units";

export const RoxanneKoneReynoldsOpossum = {
  draw3D: drawRoxanne3D,
  draw2D: drawRoxanne2D,
  getPixelationSettings: getRoxannePixelationSettings,
  drawPolygons: drawRoxannePolygons,
  playChatter: playRoxanneElegantChatter,
  Units: ROXANNE_KONE_REYNOLDS_UNITS,
  metadata: {
    themeColor: "#facc15",
    textColor: "text-yellow-300",
    particleColor: "rgba(250, 204, 21, 0.6)",
  }
};

export { ROXANNE_KONE_REYNOLDS_UNITS };

