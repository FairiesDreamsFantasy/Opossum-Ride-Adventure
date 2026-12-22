/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { APMRegistryGeneral } from "./General";
import { APM } from "../../../Security/APM";

export * from "./General";

export const APMRegistry = {
  General: APMRegistryGeneral,
  Controller: APM,
  getActiveProfile: () => APM.getActiveProfile(),
  getAllProfiles: () => APM.getAllProfiles()
};
