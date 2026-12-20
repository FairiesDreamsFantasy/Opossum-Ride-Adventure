/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { MonkeyBehaviorsRegistry } from "../Behaviors";
import { MonkeyAcrobaticsRegistry } from "../Acrobatics";
import { MonkeyNavigationRegistry } from "../Navigation";

export const MonkeyAIRegistry = {
  name: "Monkey_AI_Registry",
  category: "Animal",
  species: "Monkey",
  Behaviors: MonkeyBehaviorsRegistry,
  Acrobatics: MonkeyAcrobaticsRegistry,
  Navigation: MonkeyNavigationRegistry,
  isPureScientific: true
};
