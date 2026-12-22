/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { OliviaChin } from "../../../../../../../Characters/Opossums/Olivia_Chin";

export class OliviaChinRegistryGeneral {
  public static readonly entry = OliviaChin;
  public static getDetails() {
    return OliviaChin.General.getProfile();
  }
}

export default OliviaChinRegistryGeneral;
