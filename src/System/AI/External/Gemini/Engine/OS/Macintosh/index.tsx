/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class MacintoshBridge {
  public static readonly version = "macOS Sonoma (AI Build)";
  public static executeAppleScript(script: string): string {
    return "SUCCESS";
  }
}
