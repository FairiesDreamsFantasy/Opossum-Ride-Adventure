/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { InputTouchscreenGeneral } from "./General";

export const InputTouchscreen = {
  General: InputTouchscreenGeneral,
  isTouchDevice(): boolean {
    return typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }
};

export { InputTouchscreenGeneral };
export default InputTouchscreen;
