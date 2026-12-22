/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { ColtGrayRegistryGeneral } from "./General";
export * from "./General";

export const ColtGrayRegistry = {
  id: "colt_gray",
  name: "Colt Gray",
  troop: "Gray",
  category: "Monkeys",
  general: ColtGrayRegistryGeneral,
  timestamp: new Date().toISOString()
};
