/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class AndroidBridge {
  public static readonly apiLevel = 34;
  public static launchIntent(action: string): void {
    console.log(`ANDROID_INTENT: ${action}`);
  }
}
