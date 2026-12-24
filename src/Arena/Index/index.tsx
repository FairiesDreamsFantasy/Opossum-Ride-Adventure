/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import {
  listCanonicalArenaIndexKeys,
  registerCanonicalArena,
  resolveCanonicalArena
} from "../CanonicalArenaRegistry";

export const ArenaIndex = {
  id: "arena_index",
  name: "Arena Index",
  get arenas(): string[] {
    return listCanonicalArenaIndexKeys();
  },
  registerArena: registerCanonicalArena,
  resolveArena: resolveCanonicalArena,
  standard: "75,000,000,000%_ULTRA_BROAD",
  timestamp: new Date().toISOString()
};
