/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { InputGamePadGeneral } from "./General";

export const InputGamePad = {
  General: InputGamePadGeneral,
  pollGamepads() {
    return InputGamePadGeneral.getGamepadState();
  }
};

export { InputGamePadGeneral };
export default InputGamePad;
