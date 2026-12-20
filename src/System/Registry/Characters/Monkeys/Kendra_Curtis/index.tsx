/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { KendraCurtisRegistryGeneral } from "./General";
export * from "./General";

export const KendraCurtisRegistry = {
  id: "kendra_curtis",
  name: "Kendra Curtis",
  troop: "Curtis",
  category: "Monkeys",
  general: KendraCurtisRegistryGeneral,
  timestamp: new Date().toISOString()
};
