/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { RuthKoneReynolds } from "../../../../../../../Characters/Opossums/Ruth_Kone-Reynolds";

export class RuthKoneReynoldsRegistryGeneral {
  public static readonly entry = RuthKoneReynolds;
  public static getDetails() {
    return RuthKoneReynolds.General.getProfile();
  }
}

export default RuthKoneReynoldsRegistryGeneral;
