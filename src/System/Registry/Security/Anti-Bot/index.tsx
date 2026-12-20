/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { AntiBotRegistryGeneral } from "./General";
import { AntiBot } from "../../../Security/Anti-Bot";

export * from "./General";

export const AntiBotRegistry = {
  General: AntiBotRegistryGeneral,
  Controller: AntiBot,
  getStatus: () => ({
    active: true,
    metrics: AntiBot.getMetrics(),
    isHuman: AntiBot.isHumanPlayer()
  })
};
