/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { TTS_DSP_Logic } from "./General";

export { TTS_DSP_Logic };
export { TTS_DSP_CONFIG } from "./DSPConfig";
export type { TTSDspConfiguration } from "./DSPConfig";
export { createTTSDspFilterNode } from "./DSPFilterFactory";
export default TTS_DSP_Logic;
