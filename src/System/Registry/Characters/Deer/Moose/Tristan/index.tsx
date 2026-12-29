/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Deer/Moose Registry Module: Tristan
 */

import TristanMoose, { TristanMooseGeneral } from "../../../../../../Characters/Deer/Moose/Tristan";

// --- Source: index.tsx ---
/**
 * System Registry entry for Tristan the Platinum Oversized Yearling Bull Moose Villain.
 */
export const SystemRegistryTristanMoose = {
  id: "tristan_moose",
  name: "Tristan",
  displayName: "Tristan Moose",
  registryKey: "character.deer.moose.tristan",
  category: "Deer / Moose Characters",
  description:
    "System registry mapping for Tristan, a 7-foot platinum oversized yearling bull moose (gray antlers, green eyes, gold hooves, 10% reddish-brown muzzle tip) currently serving prison time (Prison encounter planned for future implementation).",
  character: TristanMoose,
  general: TristanMooseGeneral,
  foundIn: "Prison (not yet implemented)",
  immutableContract: true
};

export const TristanMooseRegistry = SystemRegistryTristanMoose;

export default SystemRegistryTristanMoose;
