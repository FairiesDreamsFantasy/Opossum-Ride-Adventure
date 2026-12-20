/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { CornFieldGeneral } from "./General";

export const CornFieldSubArena = {
  ...CornFieldGeneral
};

export * from "./Description";
export * from "./Animations";
export * from "./Sounds";
export { CornFieldCPP } from "./C_Plus_Plus";
export default CornFieldSubArena;
