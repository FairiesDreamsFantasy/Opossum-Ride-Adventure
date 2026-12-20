/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { StoredArenaSummary } from "../Smart_Arenas/Types";
import { GcpSyncResult } from "../GCP/Types";

export interface CloudArenaSaveResult {
  sync: GcpSyncResult;
  predictableName: string;
  objectName: string;
}

export interface CloudArenaListResult {
  sync: GcpSyncResult;
  arenas: StoredArenaSummary[];
}
