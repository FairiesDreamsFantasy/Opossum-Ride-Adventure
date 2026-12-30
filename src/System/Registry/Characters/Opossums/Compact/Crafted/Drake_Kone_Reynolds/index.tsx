/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Jack Opossum Registry Module: Drake_Kone_Reynolds
 */

import { DRAKE_KONE_REYNOLDS_DESCRIPTION, DRAKE_KONE_REYNOLDS_DIMENSIONS } from "../../../../../../../Characters/Opossums/Drake_Kone_Reynolds";

// --- Source: Description/Dimensions/index.tsx ---
export const DrakeKoneReynoldsRegistryDimensions = DRAKE_KONE_REYNOLDS_DIMENSIONS;

// --- Source: Description/index.tsx ---
export const DrakeKoneReynoldsRegistryDescription = DRAKE_KONE_REYNOLDS_DESCRIPTION;

// --- Source: General/index.tsx ---
export class DrakeKoneReynoldsRegistryGeneral {
  public static readonly entry = {
    id: "drake_kone_reynolds",
    name: "Drake Kone-Reynolds",
    lastName: "Kone-Reynolds",
    width: 32,
    length: 75,
    headWidth: 30,
    headHeight: 35,
    shoulderHeight: "4 feet and 2 inches",
    color: "Red (7 Silver Stripes)",
    eyeColor: "Green",
    noseColor: "Red",
    tailColor: "Red",
    innerEarColor: "Reddish-Brown",
    gender: "Male",
    headOrientation: "perched forward"
  };

  public static getDetails() {
    return {
      id: "drake_kone_reynolds",
      name: "Drake Kone-Reynolds",
      lastName: "Kone-Reynolds",
      gender: "Male",
      color: "Red (7 Silver Stripes)"
    };
  }
}

// --- Source: index.tsx ---
export const DrakeKoneReynoldsRegistry = {
  id: "drake_kone_reynolds",
  name: "Drake",
  lastName: "Kone-Reynolds",
  General: DrakeKoneReynoldsRegistryGeneral,
  Description: DrakeKoneReynoldsRegistryDescription,
  Dimensions: DrakeKoneReynoldsRegistryDimensions
};

export default DrakeKoneReynoldsRegistry;
