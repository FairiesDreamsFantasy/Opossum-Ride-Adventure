/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { KeyboardsAndControllersEngineRegistryGeneral } from "./General";
import { KeyboardsAndControllersEngine } from "../../../Keyboards_and_Controllers/Engine";

export * from "./General";

export const KeyboardsAndControllersEngineRegistry = {
  General: KeyboardsAndControllersEngineRegistryGeneral,
  Engine: KeyboardsAndControllersEngine,
  isInteractionKey: (code: string) => KeyboardsAndControllersEngine.isInteractionKey(code)
};
