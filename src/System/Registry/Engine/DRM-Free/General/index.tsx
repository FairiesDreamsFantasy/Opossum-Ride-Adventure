/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface DRMFreeRecord {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
  protocolVersion: string;
  isUnrestricted: boolean;
}

export const DRMFREE_REGISTRY_METADATA = {
  registryVersion: "1.0.0",
  lastUpdated: Date.now(),
  schemaType: "ENGINE_DRMFREE_DEFINITION"
};
