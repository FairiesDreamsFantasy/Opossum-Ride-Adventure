/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface TTSVolumeConfiguration {
  readonly defaultMasterGain: number;
}

export const TTS_VOLUME_CONFIG: TTSVolumeConfiguration = Object.freeze({
  defaultMasterGain: 1.0
});
