/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 * 
 * PHP Sound Manifest & Audio Asset Serializer
 */

export class PHPSoundManifestSerializer {
  public static serializeSoundbank(cues: Record<string, string>): string {
    return JSON.stringify(cues);
  }
}

export default PHPSoundManifestSerializer;
