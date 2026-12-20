/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export * from "./General";
import { LEARN_GAME_SOUNDS_TABS } from "./General";

export const LearnGameSoundsTabControlRegistry = {
  name: "Learn Game Sounds Tab Control",
  tabs: LEARN_GAME_SOUNDS_TABS,
  defaultTab: "opossums" as const,
  timestamp: new Date().toISOString()
};
