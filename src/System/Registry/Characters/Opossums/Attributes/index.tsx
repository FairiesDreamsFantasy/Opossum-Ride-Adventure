/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { OpossumsAttributesGeneral } from "./General";
import { OpossumsAttributesDesign } from "./Design";

export const OpossumsAttributesRegistry = {
  id: "opossums_attributes",
  name: "Opossums Attributes",
  General: OpossumsAttributesGeneral,
  Design: OpossumsAttributesDesign,
};

export default OpossumsAttributesRegistry;
