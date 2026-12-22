/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { ObstaclesRegistry } from "../Building_Blocks/Obstacles";
import { ObjectsRegistry } from "./Objects";

export * from "./Objects";

/**
 * Centralized Item Registry: Items
 */

export const ItemsRegistry = {
  id: "items",
  name: "Items",
  category: "Edible Treats & Obstacles",
  Obstacles: ObstaclesRegistry,
  Objects: ObjectsRegistry,
  timestamp: new Date().toISOString()
};

export { ItemsCollisionTreeCPP } from "./C_Plus_Plus";

