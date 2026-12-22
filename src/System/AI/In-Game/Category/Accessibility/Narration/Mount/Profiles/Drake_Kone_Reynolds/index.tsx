/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { OpossumCharacter } from "../../../../../../../../../types";
import { BaseNarration } from "../../Logic/Base_Narration";

/**
 * Modular Narration Profile for Drake Kone-Reynolds
 * Un-diluted zero-omission standard for Ridden Welcome and Selection Screen.
 */
export const DrakeKoneReynoldsNarration = {
  compileRidden: (op: OpossumCharacter): string => BaseNarration.compileRiddenMountProfile(op),
  compileSelection: (op: OpossumCharacter): string => BaseNarration.compileSelectionProfile(op),
  compile: (op: OpossumCharacter): string => BaseNarration.compileRiddenMountProfile(op)
};

export default DrakeKoneReynoldsNarration;
