/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { TrotMovementTemplate } from "./Trot";
import { JumpMovementTemplate } from "./Jump";
import { TurnMovementTemplate } from "./Turn";
import { StrafeMovementTemplate } from "./Strafe";

export * from "./Trot";
export * from "./Jump";
export * from "./Turn";
export * from "./Strafe";

export const OpossumMovementRegistry = {
  trot: TrotMovementTemplate,
  jump: JumpMovementTemplate,
  turn: TurnMovementTemplate,
  strafe: StrafeMovementTemplate
};
