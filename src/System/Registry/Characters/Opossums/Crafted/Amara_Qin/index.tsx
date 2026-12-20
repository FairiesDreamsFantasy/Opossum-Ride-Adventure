/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { AmaraQinRegistryGeneral } from "./General";
import { AmaraQinRegistryDescription } from "./Description";
import { AmaraQinRegistryDimensions } from "./Description/Dimensions";

export const AmaraQinRegistry = {
  id: "amara_qin",
  name: "Amara",
  lastName: "Qin",
  General: AmaraQinRegistryGeneral,
  Description: AmaraQinRegistryDescription,
  Dimensions: AmaraQinRegistryDimensions
};

export default AmaraQinRegistry;
