/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { KeyboardsAndControllersIndex } from "../../../Keyboards_and_Controllers/Index";

export const KeyboardsAndControllersRegistryIndex = {
  id: "keyboards_and_controllers_registry_index",
  name: "Keyboards and Controllers Registry Index",
  module: "System/Registry/Keyboards_and_Controllers/Index",
  Index: KeyboardsAndControllersIndex,
  list: KeyboardsAndControllersIndex.mappings,
  version: "1.0.0-scientific",
  standard: "75,000,000,000%_ULTRA_BROAD",
  timestamp: new Date().toISOString()
};
