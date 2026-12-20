/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const InputMouseGeneral = {
  systemName: "Gemini Mouse Input General Subsystem",
  status: "Active",
  getSensitivitySettings() {
    return {
      pointerLock: true,
      sensitivity: 1.0,
      invertY: false
    };
  }
};

export default InputMouseGeneral;
