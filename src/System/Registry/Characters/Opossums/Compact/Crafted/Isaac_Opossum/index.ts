/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Jack Opossum Registry Module: Isaac_Opossum
 */

import { IsaacOpossumGeneral, IsaacOpossumProfile } from "../../../../../../../Characters/Opossums/Isaac_Opossum";

// --- Source: index.ts ---
export const IsaacOpossumCompactCraftedRegistry = {
  id: "isaac_opossum",
  profile: IsaacOpossumProfile,
  general: IsaacOpossumGeneral,
  category: "compact" as const,
  isCrafted: true
};

export default IsaacOpossumCompactCraftedRegistry;
