/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface ValidationMetric {
  name: string;
  result: boolean;
  scientificConfidence: number; // 0.0 to 1.0
}

export interface ValidationReport {
  timestamp: number;
  isCompliant: boolean;
  metrics: ValidationMetric[];
}
