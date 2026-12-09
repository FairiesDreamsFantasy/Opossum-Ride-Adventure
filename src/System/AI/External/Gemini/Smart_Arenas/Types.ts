/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SmartLevelConfig } from "../Smart_Levels";
import { RealWorldArenaBlueprint } from "../Maps";

export interface SmartArenaConfig {
  id: number;
  name: string;
  theme: string;
  isAIGenerated?: boolean;
  realWorldBlueprint?: RealWorldArenaBlueprint;
  levels: SmartLevelConfig[];
  hotspots: { x: number; y: number; type: string }[];
}
