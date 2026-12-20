/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import * as InGame from "./In-Game";
import * as External from "./External";
import * as General from "./General";

/**
 * Centralized AI System Entry Point
 * Categorizes In-Game and External AI profiles.
 */
export const AISystem = {
  InGame,
  External,
  General
};
