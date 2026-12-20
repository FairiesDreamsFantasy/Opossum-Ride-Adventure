/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export type LiveSessionStatus = "idle" | "connecting" | "active" | "error" | "processing";

export interface LiveVoiceConfig {
  voiceName: "Puck" | "Charon" | "Kore" | "Fenrir" | "Zephyr";
}

export interface LiveMessage {
  role: "user" | "model";
  text?: string;
  audio?: string; // base64 encoded audio
  timestamp: number;
}

export interface GeminiLiveState {
  status: LiveSessionStatus;
  isLiveActive: boolean;
  history: LiveMessage[];
}
