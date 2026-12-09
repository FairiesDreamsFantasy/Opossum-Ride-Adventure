/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AIVisualsMode =
  | "Pixelations Only"
  | "2-D Only"
  | "Simulated 3-D (recommended)"
  | "Split 3-D"
  | "3-D (mathematical)"
  | "3-D+"
  | "High Power 3-D"
  | "Very High Power 3-D"
  | "Ultra-High Power 3-D";

export type AITier = "Free" | "Paid";
export type SystemInstructionFormat = "markdown" | "html" | "text";

export type TTSVoice = "Puck" | "Charon" | "Kore" | "Fenrir" | "Zephyr";
export type AIStrength = "Light" | "Medium" | "Heavy";

export interface GeminiConfig {
  apiKey: string;
  strength: AIStrength;
  cloudTTS: boolean;
  ttsVoice: TTSVoice;
  smartVisuals: boolean;
  smartMP3: boolean;
  visualsMode?: AIVisualsMode;
  tier?: AITier;
  fetchBuildingBlocksEnabled?: boolean;
  fetchItemsEnabled?: boolean;
  fetchSoundEnabled?: boolean;
  fetchVisualsEnabled?: boolean;
  fetchLocalArenasEnabled?: boolean;
  systemInstructions?: string;
  instructionsFormat?: SystemInstructionFormat;
  selectedModel?: string;
  generateLevelsOnDemand?: boolean;
  aiGeneratedOpossums?: boolean;
  liveEnabled?: boolean;
  liveVoiceName?: string;
  liveScreencastEnabled?: boolean;
  liveSilenceThresholdSeconds?: number;
  youtubeEnabled?: boolean;
}

export const DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen";

/**
 * Canonical, immutable default configuration for the Gemini External AI Subsystem.
 * Preserves Cloud TTS = false (OFF) by default to prevent unintentional TTS bloat
 * and give players full explicit control.
 */
export const GEMINI_DEFAULT_VALUES: Readonly<Required<GeminiConfig>> = Object.freeze({
  apiKey: "",
  strength: "Medium" as AIStrength,
  cloudTTS: false,
  ttsVoice: "Kore" as TTSVoice,
  smartVisuals: true,
  smartMP3: false,
  visualsMode: "Simulated 3-D (recommended)" as AIVisualsMode,
  tier: "Free" as AITier,
  fetchBuildingBlocksEnabled: true,
  fetchItemsEnabled: true,
  fetchSoundEnabled: true,
  fetchVisualsEnabled: true,
  fetchLocalArenasEnabled: true,
  systemInstructions: "",
  instructionsFormat: "markdown" as SystemInstructionFormat,
  selectedModel: DEFAULT_GEMINI_MODEL,
  generateLevelsOnDemand: true,
  aiGeneratedOpossums: true,
  liveEnabled: false,
  liveVoiceName: "Zephyr",
  liveScreencastEnabled: false,
  liveSilenceThresholdSeconds: 2.5,
  youtubeEnabled: false
});

export function createDefaultGeminiConfig(overrides?: Partial<GeminiConfig>): GeminiConfig {
  return {
    ...GEMINI_DEFAULT_VALUES,
    ...(overrides || {})
  };
}

export function resolveGeminiConfigWithDefaults(
  config: Partial<GeminiConfig>,
  normalizedApiKey: string
): Required<GeminiConfig> {
  const tier: AITier = config.tier || (normalizedApiKey.length > 20 ? "Paid" : GEMINI_DEFAULT_VALUES.tier);
  const isPaid = tier === "Paid";

  return {
    apiKey: normalizedApiKey,
    tier,
    strength: config.strength || GEMINI_DEFAULT_VALUES.strength,
    cloudTTS: config.cloudTTS ?? GEMINI_DEFAULT_VALUES.cloudTTS,
    ttsVoice: config.ttsVoice || GEMINI_DEFAULT_VALUES.ttsVoice,
    smartVisuals: config.smartVisuals ?? GEMINI_DEFAULT_VALUES.smartVisuals,
    smartMP3: isPaid ? (config.smartMP3 ?? GEMINI_DEFAULT_VALUES.smartMP3) : false,
    visualsMode: config.visualsMode || GEMINI_DEFAULT_VALUES.visualsMode,
    fetchBuildingBlocksEnabled: config.fetchBuildingBlocksEnabled ?? GEMINI_DEFAULT_VALUES.fetchBuildingBlocksEnabled,
    fetchItemsEnabled: config.fetchItemsEnabled ?? GEMINI_DEFAULT_VALUES.fetchItemsEnabled,
    fetchSoundEnabled: config.fetchSoundEnabled ?? GEMINI_DEFAULT_VALUES.fetchSoundEnabled,
    fetchVisualsEnabled: config.fetchVisualsEnabled ?? GEMINI_DEFAULT_VALUES.fetchVisualsEnabled,
    fetchLocalArenasEnabled: config.fetchLocalArenasEnabled ?? GEMINI_DEFAULT_VALUES.fetchLocalArenasEnabled,
    systemInstructions: config.systemInstructions ?? GEMINI_DEFAULT_VALUES.systemInstructions,
    instructionsFormat: config.instructionsFormat ?? GEMINI_DEFAULT_VALUES.instructionsFormat,
    selectedModel: config.selectedModel ?? GEMINI_DEFAULT_VALUES.selectedModel,
    generateLevelsOnDemand: config.generateLevelsOnDemand ?? GEMINI_DEFAULT_VALUES.generateLevelsOnDemand,
    aiGeneratedOpossums: config.aiGeneratedOpossums ?? GEMINI_DEFAULT_VALUES.aiGeneratedOpossums,
    liveEnabled: config.liveEnabled ?? GEMINI_DEFAULT_VALUES.liveEnabled,
    liveVoiceName: config.liveVoiceName ?? GEMINI_DEFAULT_VALUES.liveVoiceName,
    liveScreencastEnabled: config.liveScreencastEnabled ?? GEMINI_DEFAULT_VALUES.liveScreencastEnabled,
    liveSilenceThresholdSeconds: config.liveSilenceThresholdSeconds ?? GEMINI_DEFAULT_VALUES.liveSilenceThresholdSeconds,
    youtubeEnabled: config.youtubeEnabled ?? GEMINI_DEFAULT_VALUES.youtubeEnabled
  };
}
