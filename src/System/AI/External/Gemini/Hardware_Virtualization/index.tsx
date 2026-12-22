/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GeminiHardwareVirtualizationGeneral } from "./General";
import { GeminiHardwareVirtualizationData } from "./Data";

export * from "./General";
export * from "./Data";

export const GeminiHardwareVirtualization = {
  General: GeminiHardwareVirtualizationGeneral,
  Data: GeminiHardwareVirtualizationData,
  systemName: "Gemini Hardware Virtualization Subsystem",
};

export default GeminiHardwareVirtualization;
