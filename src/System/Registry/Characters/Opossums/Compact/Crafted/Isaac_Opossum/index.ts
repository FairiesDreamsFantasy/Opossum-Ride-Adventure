/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { IsaacOpossumProfile, IsaacOpossumGeneral } from "../../../../../../../Characters/Opossums/Isaac_Opossum";

export const IsaacOpossumCompactCraftedRegistry = {
  id: "isaac_opossum",
  profile: IsaacOpossumProfile,
  general: IsaacOpossumGeneral,
  category: "compact" as const,
  isCrafted: true
};

export default IsaacOpossumCompactCraftedRegistry;
