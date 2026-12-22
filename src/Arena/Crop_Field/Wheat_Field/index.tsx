/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { WheatFieldGeneral } from "./General";

export const WheatFieldSubArena = {
  ...WheatFieldGeneral
};

export * from "./Description";
export * from "./Animations";
export * from "./Sounds";
export { WheatFieldCPP } from "./C_Plus_Plus";
export default WheatFieldSubArena;
