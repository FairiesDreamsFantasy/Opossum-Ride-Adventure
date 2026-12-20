/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export * from "../Crafted";
export * from "../Conventional";
import { CraftedOpossumsSoundRegistry } from "../Crafted";
import { ConventionalOpossumsSoundRegistry } from "../Conventional";

export const OpossumsSoundRegistryGeneral = {
  name: "Opossums Sound Category Registry",
  description: "Sound registry for opossum movement across terrain surfaces and parabolic jump acoustics.",
  surfaces: ConventionalOpossumsSoundRegistry,
  crafted: CraftedOpossumsSoundRegistry
};

