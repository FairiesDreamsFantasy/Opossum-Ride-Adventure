/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { CompactOpossumAIRegistryGeneral } from "./General";
export * from "./General";

export const CompactOpossumAIRegistry = {
  ...CompactOpossumAIRegistryGeneral,
  timestamp: new Date().toISOString()
};
