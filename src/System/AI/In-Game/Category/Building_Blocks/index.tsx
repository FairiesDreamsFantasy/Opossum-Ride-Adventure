/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export * from "./General";
export * from "./Doors";

import { BuildingBlocksGeneral } from "./General";
import { FlowersStarsDiamondsRainbowStoneDoorAI } from "./Doors";

export const BuildingBlocksAI = {
  General: BuildingBlocksGeneral,
  Doors: {
    FlowersStarsDiamondsRainbowStoneDoorAI
  }
};
