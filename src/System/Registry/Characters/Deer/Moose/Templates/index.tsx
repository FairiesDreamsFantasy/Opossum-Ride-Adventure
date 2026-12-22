/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { MooseMovementsRegistry } from "./Movements";
import { MooseAccessoriesRegistry } from "./Accessories";

export * from "./Movements";
export * from "./Accessories";

export const MooseTemplatesRegistry = {
  movements: MooseMovementsRegistry,
  accessories: MooseAccessoriesRegistry
};
