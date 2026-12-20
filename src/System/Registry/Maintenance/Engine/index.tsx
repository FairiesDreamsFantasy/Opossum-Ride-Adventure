/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { MaintenanceEngineRegistryGeneral } from "./General";
import { MaintenanceEngine } from "../../../Maintenance/Engine";

export * from "./General";

export const MaintenanceEngineRegistry = {
  General: MaintenanceEngineRegistryGeneral,
  Engine: MaintenanceEngine,
  serializeActiveSession: (snapshot: any) => MaintenanceEngine.serializeActiveSession(snapshot),
  checkAndRestorePendingSnapshot: () => MaintenanceEngine.checkAndRestorePendingSnapshot(),
  getState: () => MaintenanceEngine.getState(),
  setMaintenanceMode: (active: boolean) => MaintenanceEngine.setMaintenanceMode(active)
};
