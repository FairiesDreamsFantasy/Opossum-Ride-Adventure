/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export interface CloudNPCConfig {
  id: string;
  name: string;
  species: "Moose" | "Monkey" | "FeralPig" | "Fairy" | "Elf" | "Opossum";
  role: "Villain" | "Companion" | "Merchant" | "Guide" | "Wanderer";
  scale: number;
  colorHex: string;
  behaviorModel: "Aggressive" | "Serene" | "Wandering" | "Strategic";
  dialoguePrompt: string;
  renderCoordinates: { x: number; y: number; z: number };
}
