/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { PlaceResolver } from "../Place";

export class EngineResolverGeneralCore {
  public static readonly systemName = "Engine Resolver General Core";

  public static readonly Place = PlaceResolver;
}

export const EngineResolverGeneral = {
  systemName: EngineResolverGeneralCore.systemName,
  Place: PlaceResolver,
};
