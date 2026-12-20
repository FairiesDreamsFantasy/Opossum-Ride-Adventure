/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { MonkeyAIRegistry } from "../Monkey";
import { FeralPigAIRegistry } from "../Feral_Pig";

export const AnimalAIRegistry = {
  name: "Animal_AI_Category_Registry",
  species: {
    Monkey: MonkeyAIRegistry,
    FeralPig: FeralPigAIRegistry
  }
};
