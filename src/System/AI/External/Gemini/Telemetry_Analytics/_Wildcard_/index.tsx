/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiTelemetryAnalyticsGeneral } from "../General";
import { GeminiTelemetryAnalyticsData } from "../Data";

export const TelemetryAnalyticsWildcard = {
  General: GeminiTelemetryAnalyticsGeneral,
  Data: GeminiTelemetryAnalyticsData,
  systemName: "Gemini AI Telemetry Analytics Supermodule"
};

export * from "../Data";
