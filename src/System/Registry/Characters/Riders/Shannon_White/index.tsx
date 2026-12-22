/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { ShannonWhiteRegistryGeneral } from "./General";
export * from "./General";

export const ShannonWhiteRiderRegistry = {
  ...ShannonWhiteRegistryGeneral,
  timestamp: new Date().toISOString()
};

export const ShannonRiderRegistry = ShannonWhiteRiderRegistry;
