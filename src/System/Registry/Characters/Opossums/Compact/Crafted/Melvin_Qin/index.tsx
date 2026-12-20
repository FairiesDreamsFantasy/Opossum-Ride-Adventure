/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { MelvinQinOpossum } from "../../../../../../../Characters/Opossums/Melvin_Qin";
import { MelvinQinRegistryGeneral } from "./General";
import { MELVIN_QIN_REGISTRY_DESCRIPTION } from "./Description";

export * from "./General";
export * from "./Description";

export const MelvinQinCompactCraftedEntry = {
  general: MelvinQinRegistryGeneral,
  description: MELVIN_QIN_REGISTRY_DESCRIPTION,
  character: MelvinQinOpossum
};

export default MelvinQinCompactCraftedEntry;
