/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { CompactOpossumUISelectionRegistryGeneral } from "./General";
export * from "./General";

export const CompactOpossumUISelectionRegistry = {
  ...CompactOpossumUISelectionRegistryGeneral,
  timestamp: new Date().toISOString()
};
