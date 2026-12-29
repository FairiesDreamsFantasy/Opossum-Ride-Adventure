/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Deer/Moose Registry Module: Balthazar
 */

import BalthazarMoose, { BalthazarMooseGeneral } from "../../../../../../Characters/Deer/Moose/Balthazar";

// --- Source: index.tsx ---
/**
 * System Registry entry for Balthazar the Gold Moose Villain.
 */
export const SystemRegistryBalthazarMoose = {
  registryKey: "character.moose.balthazar",
  description: "System registry mapping for Balthazar, the 7-foot gold villain moose ridden by malicious monkeys.",
  character: BalthazarMoose,
  general: BalthazarMooseGeneral,
  immutableContract: true
};

export default SystemRegistryBalthazarMoose;
