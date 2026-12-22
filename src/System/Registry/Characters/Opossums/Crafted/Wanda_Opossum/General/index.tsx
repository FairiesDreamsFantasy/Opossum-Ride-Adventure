/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { WandaOpossum } from "../../../../../../../Characters/Opossums/Wanda_Opossum";

export class WandaOpossumRegistryGeneral {
  public static readonly entry = WandaOpossum;
  public static getDetails() {
    return WandaOpossum.General.getProfile();
  }
}

export default WandaOpossumRegistryGeneral;
