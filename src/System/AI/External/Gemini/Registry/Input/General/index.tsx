/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import GeminiCameraInput from "../../../Input/Camera";
import GeminiMicrophoneInput from "../../../Input/Microphone";
import GeminiCameraLens from "../../../Input/Camera/Lens";

export const GeminiRegistryInputGeneral = {
  systemName: "Gemini AI Registry Input General Subsystem",
  Camera: GeminiCameraInput,
  Microphone: GeminiMicrophoneInput,
  Lens: GeminiCameraLens
};