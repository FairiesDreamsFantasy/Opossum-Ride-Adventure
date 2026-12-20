/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { JalissaChinRegistryGeneral } from "./General";
import { JalissaChinRegistryDescription } from "./Description";
import { JalissaChinRegistryDimensions } from "./Description/Dimensions";

export const JalissaChinRegistry = {
  id: "jalissa_chin",
  name: "Jalissa",
  lastName: "Chin",
  General: JalissaChinRegistryGeneral,
  Description: JalissaChinRegistryDescription,
  Dimensions: JalissaChinRegistryDimensions
};

export default JalissaChinRegistry;
