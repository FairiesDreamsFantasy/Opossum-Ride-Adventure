/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export const GeminiRidersGeneric = {
  systemName: "Gemini AI Riders Generic Subsystem",
  status: "Active",
  getGenericRider() {
    return {
      name: "Generic Rider",
      mountType: "Opossum",
      skillLevel: 5
    };
  }
};

export default GeminiRidersGeneric;
