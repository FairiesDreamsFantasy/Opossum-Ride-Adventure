/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export * from "./General";

export const PrimaryRiderSelectionRegistry = {
  id: "primary-rider-selection-registry",
  tabName: "Primary",
  supportedRiders: ["fairy_rider", "mary", "edward", "george", "angela"],
  grid: {
    cols: 8,
    rows: 6,
    totalSlots: 48,
    quiltStyle: "checked"
  }
};
