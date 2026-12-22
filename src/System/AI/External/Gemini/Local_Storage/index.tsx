/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiLocalStorageGeneral } from "./General";
import { GeminiLocalArenaStore } from "./ArenaStore";

export { GeminiLocalArenaStore };

export const GeminiLocalStorage = {
  General: GeminiLocalStorageGeneral,
  ArenaStore: GeminiLocalArenaStore,
  systemName: "Gemini AI Local Storage Subsystem"
};

export default GeminiLocalStorage;
