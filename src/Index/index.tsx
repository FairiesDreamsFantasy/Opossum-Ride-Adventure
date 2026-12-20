/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { RootGeneralHelper, RootLifecycleConfig } from "./General";

/**
 * Root Index Helper Module
 * Scientific helper and bridge for App.tsx and main.tsx.
 */
export { RootGeneralHelper };
export type { RootLifecycleConfig };

export const RootIndexHelper = {
  id: "root_index_helper",
  version: "0.1.1",
  General: RootGeneralHelper
};

export default RootIndexHelper;
