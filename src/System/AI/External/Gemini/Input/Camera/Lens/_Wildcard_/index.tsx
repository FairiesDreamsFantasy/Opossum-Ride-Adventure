/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { WildcardLensData } from "./Data";
import { WildcardLensGeneralEngine, WildcardLensGeneral } from "./General";

export const WildcardLens = {
  systemName: "Wildcard Camera Lens Optics System",
  Engine: WildcardLensGeneralEngine,
  General: WildcardLensGeneral,
  Data: WildcardLensData
};

export * from "./Data";
export * from "./General";
export default WildcardLens;
