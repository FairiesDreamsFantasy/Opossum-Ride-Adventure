/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { PaginationRegistryGeneral } from "./General";
export * from "./General";

export const PaginationRegistry = {
  ...PaginationRegistryGeneral,
  timestamp: new Date().toISOString()
};
