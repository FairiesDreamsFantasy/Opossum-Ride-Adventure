/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { WandaOpossumRegistryGeneral } from "./General";
import { WandaOpossumRegistryAnimations } from "./Animations";
import { WandaOpossumRegistryDescription } from "./Description";
import { WandaOpossumRegistryDimensions } from "./Description/Dimensions";
import { WandaOpossumRegistrySounds } from "./Sounds";

export const WandaOpossumRegistry = {
  id: "wanda_opossum",
  name: "Wanda",
  lastName: "Opossum",
  General: WandaOpossumRegistryGeneral,
  Animations: WandaOpossumRegistryAnimations,
  Description: WandaOpossumRegistryDescription,
  Dimensions: WandaOpossumRegistryDimensions,
  Sounds: WandaOpossumRegistrySounds
};

export default WandaOpossumRegistry;
