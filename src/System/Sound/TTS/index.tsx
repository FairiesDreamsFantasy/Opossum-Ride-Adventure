/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/**
 * Scientific Text-To-Speech (TTS) and Procedural Audio Subsystem.
 * Standardizes beautiful, resource-conserving, offline-friendly sound announcements.
 */

export { getSharedAudioContext } from "./AudioContextSingleton";
export {
  ANIMAL_NARRATIVE_COOLDOWN_MS,
  isSpeechEnabled,
  isGenericCrashSoundEnabled,
  setGenericCrashSoundEnabled
} from "./TTSState";
export type { ActiveTtsVoice } from "./TTSState";
export {
  base64WavToObjectUrl,
  cleanupActiveCloudAudio,
  cancelPendingSpeechPipeline,
  isCloudChannelBusy
} from "./CloudAudioPipeline";
export {
  NEUTRAL_SPEECH_PITCH,
  NEUTRAL_SPEECH_RATE,
  NEUTRAL_SPEECH_VOLUME,
  FEMALE_VOICE_VARIANT_TIERS,
  matchFemaleVoiceVariant,
  isChromeOSRuntime,
  shouldPrioritizeEnglishRP,
  selectPreferredEnglishRPFemaleVoice,
  splitSpeechIntoChunks,
  drainNextQueuedSpeech,
  speakWithWebSpeech,
  dispatchSingleChannelSpeech,
  speakWords,
  setSpeechEnabled,
  stopSpeaking,
  registerSpeechInterruptShortcut
} from "./WebSpeechEngine";
export type {
  FemaleVoiceVariantRule,
  SpeakWordsOptions,
  VoiceSelectionContext
} from "./WebSpeechEngine";
export {
  canSpeakAnimalNarrative,
  recordAnimalNarrativeSpoken,
  speakAnimalNarrative
} from "./AnimalNarrativeGate";
export {
  pruneTtsVoices,
  enforceTtsVoiceLimit,
  playProceduralSound
} from "./ProceduralSoundPool";

export { TTSPhonemeKernelCPP } from "./C_Plus_Plus";
export { TTSWasmBufferRouter } from "./Web_Assembly";
