/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class AccessibilityRouter {
  public static routeNarrationRequest(contextTag: string, payload: string): string {
    const cleanTag = (contextTag || "General").trim();
    const cleanPayload = (payload || "").trim();
    return `[Accessibility Routed - ${cleanTag}]: ${cleanPayload}`;
  }
}
