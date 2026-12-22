/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiCacheManagerGeneral } from "../General";
import { GeminiCacheManagerData } from "../Data";

export const CacheManagerWildcard = {
  General: GeminiCacheManagerGeneral,
  Data: GeminiCacheManagerData,
  systemName: "Gemini AI Cache Manager Supermodule"
};

export * from "../Data";
