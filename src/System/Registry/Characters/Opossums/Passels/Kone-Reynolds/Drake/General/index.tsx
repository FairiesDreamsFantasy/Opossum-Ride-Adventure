/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export class DrakeKoneReynoldsRegistryGeneral {
  public static readonly entry = {
    id: "drake_kone_reynolds",
    name: "Drake Kone-Reynolds",
    passel: "Kone-Reynolds",
    size: "compact",
  };
  public static getDetails() {
    return this.entry;
  }
}

export default DrakeKoneReynoldsRegistryGeneral;
