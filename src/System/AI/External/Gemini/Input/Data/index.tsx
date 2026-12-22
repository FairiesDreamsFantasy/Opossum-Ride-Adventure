/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { InputKeyboard } from "../Keyboard";
import { InputMouse } from "../Mouse";
import { InputTouch } from "../Touch";
import { InputAcousticFeedback } from "../Acoustic_Feedback";
import { InputVoice } from "../Voice";
import { InputTouchscreen } from "../Touchscreen";
import { InputGamePad } from "../Game_Pad";
import { InputController } from "../Controller";

export const GeminiInputData = {
  Keyboard: InputKeyboard,
  Mouse: InputMouse,
  Touch: InputTouch,
  AcousticFeedback: InputAcousticFeedback,
  Voice: InputVoice,
  Touchscreen: InputTouchscreen,
  GamePad: InputGamePad,
  Controller: InputController,
};
