/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { OpossumsSoundsGeneralRegistry } from "./General";
import { ElegantChatterSoundsRegistry } from "./Elegant_Chatter";
import { JumpSoundsRegistry } from "./Jump";

export * from "./General";
export * from "./Elegant_Chatter";
export * from "./Jump";

export const OpossumSoundsTemplatesRegistry = {
  general: OpossumsSoundsGeneralRegistry,
  elegantChatter: ElegantChatterSoundsRegistry,
  jump: JumpSoundsRegistry
};
