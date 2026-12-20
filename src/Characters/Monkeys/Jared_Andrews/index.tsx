/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { JARED_MONKEY } from "./profile";
import * as Animations from "./Animations";

export * from "./General";

export const JaredAndrewsCharacter = {
  profile: JARED_MONKEY,
  ...Animations
};


export const JaredMonkeyCharacter = JaredAndrewsCharacter;
