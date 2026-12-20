/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { SeanWhiteRegistryGeneral } from "./General";
export * from "./General";

export const SeanWhiteRiderRegistry = {
  ...SeanWhiteRegistryGeneral,
  timestamp: new Date().toISOString()
};

export const SeanRiderRegistry = SeanWhiteRiderRegistry;
