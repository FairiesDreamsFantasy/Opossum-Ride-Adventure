/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { World4General } from "./General";
import { World4LevelPlaceIds } from "./Levels";

export * from "./General";
export * from "./Levels";
export * from "./Index";

export const World4PlaceIds = [...World4LevelPlaceIds];

export default World4General;
