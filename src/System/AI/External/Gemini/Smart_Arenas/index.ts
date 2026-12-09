/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export * from "./Types";
import { SmartArenaAIgenerator } from "./Generator";
import { SmartArenaOfflineGenerator } from "./Offline";

export class SmartArenas extends SmartArenaAIgenerator {
  public static generateOfflineProceduralArena = SmartArenaOfflineGenerator.generateOfflineProceduralArena;
}
