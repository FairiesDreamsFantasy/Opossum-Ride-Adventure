/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface RegistryLearnGameSoundsAIConfig {
  registryPath: string;
  category: "UI";
  subCategory: "Learn_Game_Sounds";
  activeStatus: "ACTIVE";
}

export const RegistryLearnGameSoundsAIConfigDefault: RegistryLearnGameSoundsAIConfig = {
  registryPath: "System/Registry/AI/In-Game/Category/UI/Learn_Game_Sounds",
  category: "UI",
  subCategory: "Learn_Game_Sounds",
  activeStatus: "ACTIVE"
};
