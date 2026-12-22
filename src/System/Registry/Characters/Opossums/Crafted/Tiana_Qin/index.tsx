/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { TianaQinRegistryGeneral } from "./General";
import { TianaQinRegistryDescription } from "./Description";
import { TianaQinRegistryDimensions } from "./Description/Dimensions";

export const TianaQinRegistry = {
  id: "tiana_qin",
  name: "Tiana",
  lastName: "Qin",
  General: TianaQinRegistryGeneral,
  Description: TianaQinRegistryDescription,
  Dimensions: TianaQinRegistryDimensions
};

export default TianaQinRegistry;
