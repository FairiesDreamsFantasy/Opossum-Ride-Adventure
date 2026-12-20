/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export * from "./Types";
export * from "./Serializer";
export * from "./Client";

import { GeminiCloudStorageGeneral } from "./General";
import { GeminiCloudStorageClient } from "./Client";

export const GeminiCloudStorage = {
  General: GeminiCloudStorageGeneral,
  Client: GeminiCloudStorageClient
};