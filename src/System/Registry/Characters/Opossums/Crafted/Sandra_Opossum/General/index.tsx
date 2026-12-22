/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { SandraOpossum } from "../../../../../../../Characters/Opossums/Sandra_Opossum";

export class SandraOpossumRegistryGeneral {
  public static readonly entry = SandraOpossum;
  public static getDetails() {
    return SandraOpossum.General.getProfile();
  }
}

export default SandraOpossumRegistryGeneral;
