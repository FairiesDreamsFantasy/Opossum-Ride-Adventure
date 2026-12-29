/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Jack Opossum Registry Module: Arnold_Rose
 */

import { ARNOLD_ROSE_DESCRIPTION, ARNOLD_ROSE_DIMENSIONS, ARNOLD_ROSE_GENERAL } from "../../../../../../../Characters/Opossums/Arnold_Rose";

// --- Source: Description/Dimensions/index.tsx ---
export const ArnoldRoseRegistryDimensions = ARNOLD_ROSE_DIMENSIONS;

// --- Source: Description/index.tsx ---
export const ArnoldRoseRegistryDescription = ARNOLD_ROSE_DESCRIPTION;

// --- Source: General/index.tsx ---
export const ArnoldRoseRegistryGeneral = ARNOLD_ROSE_GENERAL;

// --- Source: index.tsx ---
export const ArnoldRoseRegistry = {
  id: "arnold_rose",
  name: "Arnold",
  lastName: "Rose",
  General: ArnoldRoseRegistryGeneral,
  Description: ArnoldRoseRegistryDescription,
  Dimensions: ArnoldRoseRegistryDimensions
};

export default ArnoldRoseRegistry;
