/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { InputGeneral } from "./General";
import { InputKeyboard } from "./Keyboard";

/**
 * High-precision Game Input Engine module.
 */
export const Input = {
  General: InputGeneral,
  Keyboard: InputKeyboard
};
export default Input;
