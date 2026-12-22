/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { PlaceResolverGeneral } from "./General";
import { PlaceResolverData } from "./Data";

export const PlaceResolver = {
  resolvePlace: PlaceResolverGeneral.resolvePlace,
  getBGMProfile: PlaceResolverGeneral.getPlaceBGMProfile,
  isEnemyAllowed: PlaceResolverGeneral.isEnemyAllowedInPlace,
  Data: PlaceResolverData,
  General: PlaceResolverGeneral
};

export * from "./General";
export * from "./Data";
export default PlaceResolver;
