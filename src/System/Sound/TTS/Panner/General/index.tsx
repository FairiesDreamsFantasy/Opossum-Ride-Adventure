/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { createTTSPannerNode } from "../PannerNodeFactory";

/**
 * Ultra-Scientific Panner Logic for TTS
 */
export class TTS_Panner_Logic {
  public static readonly type = "Panner";
  public static readonly module = "TTS";

  /**
   * Initializes the scientific Panner node with ultra-scientific parameters
   * @param ctx The active AudioContext
   */
  public static createNode(ctx: AudioContext): AudioNode {
    return createTTSPannerNode(ctx);
  }
}

export default TTS_Panner_Logic;
