/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface ReverbProfile {
  getOrCreateImpulseResponse(ctx: AudioContext): AudioBuffer;
}
