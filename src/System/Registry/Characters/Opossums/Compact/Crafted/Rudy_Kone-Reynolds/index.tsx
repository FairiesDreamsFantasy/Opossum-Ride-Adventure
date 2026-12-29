/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Jack Opossum Registry Module: Rudy_Kone-Reynolds
 */

import { RUDY_KONE_REYNOLDS_DESCRIPTION, RUDY_KONE_REYNOLDS_DIMENSIONS, RudyProfile } from "../../../../../../../Characters/Opossums/Rudy_Kone-Reynolds";

// --- Source: Description/Dimensions/index.tsx ---
export const RudyKoneReynoldsRegistryDimensions = RUDY_KONE_REYNOLDS_DIMENSIONS;

// --- Source: Description/index.tsx ---
export const RudyKoneReynoldsRegistryDescription = RUDY_KONE_REYNOLDS_DESCRIPTION;

// --- Source: General/index.tsx ---
export class RudyKoneReynoldsRegistryGeneral {
  public static readonly entry = {
    id: "rudy_kone_reynolds",
    name: "Rudy Kone-Reynolds",
    lastName: "Kone-Reynolds",
    shoulderHeight: "3 feet, 7.5 inches",
    headOrientation: "Standard",
    color: "Yellow (base); brown (6 inch circles with black 1-CM thick borders, spaced 1.88 inches)",
    eyeColor: "Blue",
    outerEarColor: "Orange",
    innerEarColor: "Brownish-Red",
    noseColor: "Brownish-Red",
    tailColor: "Dark-brown (7.128% furry)",
    tailLength: "Short",
    earOrientation: "Downward (similar to a dog, oriented to sides)",
    gender: "Male",
    ethnicity: "Black",
    religion: "Rastafari",
    babylonFree: true,
    compact: true,
    pawColor: "Brown",
    skinColor: "Dark-brown",
    roxannesBrother: true,
    interests: ["Football", "Space science", "Making music"],
    isRideable: true
  };

  public static getDetails() {
    return {
      id: "rudy_kone_reynolds",
      name: "Rudy Kone-Reynolds",
      lastName: "Kone-Reynolds",
      gender: "Male",
      ethnicity: "Black",
      religion: "Rastafari",
      babylonFree: true,
      color: "Yellow base with brown circles"
    };
  }
}

// --- Source: index.tsx ---
export const RudyRegistryEntry = {
  ...RudyProfile,
  registryId: "Rudy_Kone-Reynolds_Compact_Crafted",
  lastUpdated: "2026-10-22"
};

export const RudyKoneReynoldsRegistry = {
  id: "rudy_kone_reynolds",
  name: "Rudy",
  lastName: "Kone-Reynolds",
  General: RudyKoneReynoldsRegistryGeneral,
  Description: RudyKoneReynoldsRegistryDescription,
  Dimensions: RudyKoneReynoldsRegistryDimensions
};

export default RudyKoneReynoldsRegistry;
