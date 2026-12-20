/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { UIIndex } from "../../../UI/Index";

export const UIRegistryIndex = {
  id: "ui_registry_index",
  name: "UI Registry Index",
  module: "System/Registry/UI/Index",
  Index: UIIndex,
  list: UIIndex.components,
  version: "1.0.0-scientific",
  standard: "75,000,000,000%_ULTRA_BROAD",
  timestamp: new Date().toISOString()
};
