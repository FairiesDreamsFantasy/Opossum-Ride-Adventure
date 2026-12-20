/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { KadyRose } from "../../../../../../../Characters/Opossums/Kady_Rose";

export class KadyRoseRegistryGeneral {
  public static readonly entry = KadyRose;
  public static getDetails() {
    return KadyRose.General.getProfile();
  }
}

export default KadyRoseRegistryGeneral;
