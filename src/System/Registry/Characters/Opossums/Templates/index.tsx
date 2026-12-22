/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { OpossumGeneralTemplate } from "./General";
import { OpossumMovementRegistry } from "./Movement";

export * from "./General";
export * from "./Movement";

export const OpossumTemplatesRegistry = {
  general: OpossumGeneralTemplate,
  movement: OpossumMovementRegistry
};
