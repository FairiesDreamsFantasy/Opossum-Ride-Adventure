/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface ShannonEntropyReport {
  calculatedEntropy: number;
  sampleSize: number;
  isHumanCadence: boolean;
  varianceScore: number;
}

export const EntropyGeneralConfig = {
  name: "Entropy Analysis General",
  module: "System/Security/Engine/Entropy",
  version: "0.1.2",
  standard: "40,000,000,000%_ULTRA_BROAD",
  minSamplesRequired: 8
};
