/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import {
  CANCEL_GAP_DELAY_MS,
  CANCEL_THRASH_GUARD_MS,
  GLOBAL_VOICE_SPACING_MS,
  RECENT_UTTERANCE_TTL_MS,
  UTTERANCE_CACHE_MAX_SIZE,
  UTTERANCE_CACHE_PRUNE_MS,
  ttsRuntimeState
} from "./TTSState";
import {
  base64WavToObjectUrl,
  cancelPendingSpeechPipeline,
  cleanupActiveCloudAudio,
  isCloudChannelBusy
} from "./CloudAudioPipeline";
import {
  FIREFOX_FEMALE_VOICE_VARIANTS,
  InGameAIVoiceDirector,
  NEUTRAL_SPEECH_PITCH,
  NEUTRAL_SPEECH_RATE,
  NEUTRAL_SPEECH_VOLUME,
  isChromeOSVoiceRuntime,
  matchFirefoxFemaleVariant,
  shouldUseFirefoxRPVoicePipeline
} from "../../AI/In-Game/Category/TTS";
import type {
  AIVoiceSelectionContext,
  FirefoxVoiceVariantRule
} from "../../AI/In-Game/Category/TTS";

export {
  NEUTRAL_SPEECH_PITCH,
  NEUTRAL_SPEECH_RATE,
  NEUTRAL_SPEECH_VOLUME
};
export type VoiceSelectionContext = AIVoiceSelectionContext;
export type FemaleVoiceVariantRule = FirefoxVoiceVariantRule;
export const FEMALE_VOICE_VARIANT_TIERS = FIREFOX_FEMALE_VOICE_VARIANTS;
export const matchFemaleVoiceVariant = matchFirefoxFemaleVariant;

export interface SpeakWordsOptions {
  /** Bypasses short spacing/duplicate cooldowns for critical announcements such as Level 0 Welcome. */
  priority?: boolean;
}

/**
 * Strong reference set preventing Chromium / Linux speech-dispatcher GC from
 * collecting an active SpeechSynthesisUtterance mid-sentence.
 */
const activeUtteranceRefs = new Set<SpeechSynthesisUtterance>();
let cachedVoices: SpeechSynthesisVoice[] = [];
let voiceListenerRegistered = false;

export function isChromeOSRuntime(ctx?: VoiceSelectionContext): boolean {
  return isChromeOSVoiceRuntime(ctx);
}

export function shouldPrioritizeEnglishRP(ctx?: VoiceSelectionContext): boolean {
  return shouldUseFirefoxRPVoicePipeline(ctx);
}

/**
 * Delegates voice resolution to the AI-driven System/AI/In-Game/Category/TTS/
 * Voice Director (English/ dialect catalog + Firefox/Variants/ Female 5->4->3->2->1
 * + Chrome/ browser isolation), keeping zero hardcoded voice lists here.
 */
export function selectPreferredEnglishRPFemaleVoice(
  voices?: readonly SpeechSynthesisVoice[],
  ctx?: VoiceSelectionContext
): SpeechSynthesisVoice | null {
  return InGameAIVoiceDirector.resolveDecision(voices, ctx).voice;
}

/**
 * Splits long announcements (such as the full Level 0 Welcome narration) into
 * clean sentence-bounded chunks so Linux speech-dispatcher / Chromium never
 * truncates or drops long utterances.
 */
export function splitSpeechIntoChunks(text: string, maxChunkLength = 210): string[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];
  if (normalized.length <= maxChunkLength) return [normalized];

  const sentences = normalized.match(/[^.!?]+(?:[.!?]+|$)/g) || [normalized];
  const chunks: string[] = [];
  let buffer = "";

  for (const rawSentence of sentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;

    if (!buffer) {
      if (sentence.length <= maxChunkLength) {
        buffer = sentence;
      } else {
        // Hard-wrap an unusually long clause on word boundaries
        const words = sentence.split(" ");
        let part = "";
        for (const w of words) {
          if (part && part.length + 1 + w.length > maxChunkLength) {
            chunks.push(part);
            part = w;
          } else {
            part = part ? `${part} ${w}` : w;
          }
        }
        if (part) buffer = part;
      }
      continue;
    }

    if (buffer.length + 1 + sentence.length <= maxChunkLength) {
      buffer = `${buffer} ${sentence}`;
    } else {
      chunks.push(buffer);
      buffer = sentence;
    }
  }

  if (buffer) {
    chunks.push(buffer);
  }
  return chunks;
}

function primeSpeechVoices(): void {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  try {
    const initial = window.speechSynthesis.getVoices();
    if (initial && initial.length > 0) {
      cachedVoices = initial;
    }
    if (!voiceListenerRegistered) {
      voiceListenerRegistered = true;
      window.speechSynthesis.addEventListener?.("voiceschanged", () => {
        try {
          const updated = window.speechSynthesis.getVoices();
          if (updated && updated.length > 0) {
            cachedVoices = updated;
            InGameAIVoiceDirector.clearCache();
          }
        } catch {
          // Ignore voice list read errors
        }
      });
    }
  } catch {
    // Ignore early browser speechSynthesis init errors
  }
}

function waitForVoicesReady(timeoutMs = 280): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return Promise.resolve([]);
  }
  const current = window.speechSynthesis.getVoices();
  if (current && current.length > 0) {
    cachedVoices = current;
    return Promise.resolve(current);
  }
  if (cachedVoices.length > 0) {
    return Promise.resolve(cachedVoices);
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener?.("voiceschanged", onVoicesChanged);
      const latest = window.speechSynthesis.getVoices();
      if (latest && latest.length > 0) {
        cachedVoices = latest;
      }
      resolve(cachedVoices);
    };
    const onVoicesChanged = () => finish();
    window.speechSynthesis.addEventListener?.("voiceschanged", onVoicesChanged);
    setTimeout(finish, timeoutMs);
  });
}

export function drainNextQueuedSpeech(): void {
  if (!ttsRuntimeState.speechEnabled || ttsRuntimeState.pendingNonInterruptQueue.length === 0) return;
  const nextWords = ttsRuntimeState.pendingNonInterruptQueue.shift();
  if (nextWords) {
    dispatchSingleChannelSpeech(nextWords, false);
  }
}

export function speakWithWebSpeech(words: string, seqId: number): void {
  if (!ttsRuntimeState.speechEnabled || seqId !== ttsRuntimeState.speechSequenceId) return;
  if (typeof window === "undefined" || !window.speechSynthesis) return;

  // Chrome OS native single-channel speech path:
  // Preserves Chrome OS's clean default system voice with zero en-GB voice/language
  // override, zero artificial chunking, and a strict single-settlement guard so
  // utterances never overlap with each other or with ChromeVox.
  if (isChromeOSRuntime()) {
    const normalized = words.replace(/\s+/g, " ").trim();
    if (!normalized) return;

    const utterance = new SpeechSynthesisUtterance(normalized);
    utterance.rate = NEUTRAL_SPEECH_RATE;
    utterance.pitch = NEUTRAL_SPEECH_PITCH;
    utterance.volume = NEUTRAL_SPEECH_VOLUME;

    activeUtteranceRefs.add(utterance);

    let settled = false;
    const handleEnd = () => {
      if (settled) return;
      settled = true;
      activeUtteranceRefs.delete(utterance);
      if (seqId === ttsRuntimeState.speechSequenceId) {
        drainNextQueuedSpeech();
      }
    };
    const handleError = (ev: SpeechSynthesisErrorEvent) => {
      if (settled) return;
      settled = true;
      activeUtteranceRefs.delete(utterance);
      const errCode = ev?.error || "";
      if (errCode === "interrupted" || errCode === "canceled") {
        return;
      }
      if (seqId === ttsRuntimeState.speechSequenceId) {
        drainNextQueuedSpeech();
      }
    };

    utterance.onend = handleEnd;
    utterance.onerror = handleError;

    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      activeUtteranceRefs.delete(utterance);
    }
    return;
  }

  const dispatchChunks = (voices: SpeechSynthesisVoice[]) => {
    if (!ttsRuntimeState.speechEnabled || seqId !== ttsRuntimeState.speechSequenceId) return;

    const preferredVoice = selectPreferredEnglishRPFemaleVoice(voices);
    const chunks = splitSpeechIntoChunks(words, 210);
    if (chunks.length === 0) return;

    try {
      // Unpause Chromium / Linux speech-dispatcher if the queue stalled
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      // Continue speaking cleanly
    }

    const speakChunkAt = (index: number) => {
      if (!ttsRuntimeState.speechEnabled || seqId !== ttsRuntimeState.speechSequenceId) return;
      if (index >= chunks.length) {
        drainNextQueuedSpeech();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.lang = preferredVoice?.lang || "en-GB";
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      utterance.rate = NEUTRAL_SPEECH_RATE;
      utterance.pitch = NEUTRAL_SPEECH_PITCH;
      utterance.volume = NEUTRAL_SPEECH_VOLUME;

      activeUtteranceRefs.add(utterance);

      let settled = false;
      const handleEnd = () => {
        if (settled) return;
        settled = true;
        activeUtteranceRefs.delete(utterance);
        if (seqId === ttsRuntimeState.speechSequenceId) {
          speakChunkAt(index + 1);
        }
      };
      const handleError = (ev: SpeechSynthesisErrorEvent) => {
        if (settled) return;
        settled = true;
        activeUtteranceRefs.delete(utterance);
        const errCode = ev?.error || "";
        if (errCode === "interrupted" || errCode === "canceled") {
          return;
        }
        if (seqId === ttsRuntimeState.speechSequenceId) {
          speakChunkAt(index + 1);
        }
      };

      utterance.onend = handleEnd;
      utterance.onerror = handleError;

      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.speak(utterance);
      } catch {
        activeUtteranceRefs.delete(utterance);
      }
    };

    speakChunkAt(0);
  };

  const immediateVoices = window.speechSynthesis.getVoices();
  if (immediateVoices && immediateVoices.length > 0) {
    cachedVoices = immediateVoices;
    dispatchChunks(immediateVoices);
  } else {
    void waitForVoicesReady(280).then(dispatchChunks);
  }
}

export function dispatchSingleChannelSpeech(words: string, delayForCancel: boolean): void {
  const seqId = ++ttsRuntimeState.speechSequenceId;
  ttsRuntimeState.activeSpeechTimer = setTimeout(async () => {
    ttsRuntimeState.activeSpeechTimer = null;
    if (!ttsRuntimeState.speechEnabled || seqId !== ttsRuntimeState.speechSequenceId) return;

    const controller = new AbortController();
    ttsRuntimeState.activeTtsAbortController = controller;

    try {
      const { GeminiSystem } = await import("../../AI/External/Gemini");
      const hasCloudTtsReady =
        typeof GeminiSystem?.isReady === "function" &&
        GeminiSystem.isReady() &&
        (typeof navigator === "undefined" || navigator.onLine !== false);

      if (!hasCloudTtsReady) {
        if (ttsRuntimeState.activeTtsAbortController === controller) {
          ttsRuntimeState.activeTtsAbortController = null;
        }
        speakWithWebSpeech(words, seqId);
        return;
      }

      const cloudAudio = await GeminiSystem.generateSpeech(words, controller.signal);

      if (ttsRuntimeState.activeTtsAbortController === controller) {
        ttsRuntimeState.activeTtsAbortController = null;
      }

      if (!ttsRuntimeState.speechEnabled || controller.signal.aborted || seqId !== ttsRuntimeState.speechSequenceId) {
        return;
      }

      if (cloudAudio) {
        cleanupActiveCloudAudio();
        const objectUrl = base64WavToObjectUrl(cloudAudio);
        const audio = new Audio(objectUrl);
        ttsRuntimeState.activeCloudAudio = audio;
        ttsRuntimeState.activeCloudAudioUrl = objectUrl;

        audio.onended = () => {
          if (ttsRuntimeState.activeCloudAudio === audio) {
            cleanupActiveCloudAudio();
          }
          if (seqId === ttsRuntimeState.speechSequenceId) {
            drainNextQueuedSpeech();
          }
        };

        audio.onerror = () => {
          if (ttsRuntimeState.activeCloudAudio === audio) {
            cleanupActiveCloudAudio();
          }
          if (seqId === ttsRuntimeState.speechSequenceId) {
            speakWithWebSpeech(words, seqId);
          }
        };

        try {
          await audio.play();
        } catch (playErr) {
          console.error("Gemini Cloud TTS Playback failed, falling back to local:", playErr);
          if (ttsRuntimeState.activeCloudAudio === audio) {
            cleanupActiveCloudAudio();
          }
          speakWithWebSpeech(words, seqId);
        }
        return;
      }

      speakWithWebSpeech(words, seqId);
    } catch (innerErr: any) {
      if (ttsRuntimeState.activeTtsAbortController === controller) {
        ttsRuntimeState.activeTtsAbortController = null;
      }
      if (innerErr?.name === "AbortError" || controller.signal.aborted) {
        return;
      }
      console.error("Speech synthesis speak exception:", innerErr);
      speakWithWebSpeech(words, seqId);
    }
  }, delayForCancel ? CANCEL_GAP_DELAY_MS : 0);
}

/**
 * Trigger text-to-speech announcement safely using single-channel Cloud TTS + English RP Female Web Speech API fallback.
 */
export function speakWords(words: string, interrupt = true, options?: SpeakWordsOptions): void {
  if (!ttsRuntimeState.speechEnabled) return;
  if (!words || !words.trim()) return;
  if (typeof window === "undefined" || !window.speechSynthesis) {
    console.warn("Speech synthesis not supported in this client environment.", words);
    return;
  }

  const isPriority = options?.priority === true;
  const now = Date.now();

  // Safeguard: Periodically prune the recent utterances cache to prevent memory leaks
  if (Object.keys(ttsRuntimeState.recentUtterances).length > UTTERANCE_CACHE_MAX_SIZE) {
    for (const key of Object.keys(ttsRuntimeState.recentUtterances)) {
      if (now - ttsRuntimeState.recentUtterances[key] > UTTERANCE_CACHE_PRUNE_MS) {
        delete ttsRuntimeState.recentUtterances[key];
      }
    }
  }

  // Safeguard 1: Ignore identical messages repeated within 3.0 seconds (bypassed for priority welcome)
  const lastTimeForText = ttsRuntimeState.recentUtterances[words] || 0;
  if (!isPriority && now - lastTimeForText < RECENT_UTTERANCE_TTL_MS) {
    return;
  }

  const cloudBusy = isCloudChannelBusy();
  const isWebSpeechBusy =
    Boolean(window.speechSynthesis.speaking || (window.speechSynthesis as any).pending);

  // When non-interrupting speech arrives while a channel is active, queue single latest message
  if (!interrupt && (cloudBusy || isWebSpeechBusy)) {
    ttsRuntimeState.recentUtterances[words] = now;
    ttsRuntimeState.pendingNonInterruptQueue = [words];
    return;
  }

  // Safeguard 2: Enforce a master global voice spacing limit of 300ms (bypassed for priority welcome/navigation)
  if (!isPriority && now - ttsRuntimeState.lastSpokenTime < GLOBAL_VOICE_SPACING_MS) {
    return;
  }

  try {
    const hadPreviousSpeech = ttsRuntimeState.lastSpokenTime > 0;
    ttsRuntimeState.recentUtterances[words] = now;
    ttsRuntimeState.lastSpokenTime = now;

    // Safeguard 3: Cancel active Web Speech & in-flight/playing Cloud TTS safely
    let didCancel = false;
    if (interrupt) {
      cancelPendingSpeechPipeline(true);
      const hadActiveUtterance = activeUtteranceRefs.size > 0;
      activeUtteranceRefs.clear();
      const shouldFlushWebSpeech =
        isWebSpeechBusy || hadActiveUtterance || (isChromeOSRuntime() && hadPreviousSpeech);
      if (shouldFlushWebSpeech) {
        if (isPriority || now - ttsRuntimeState.lastCancelTime > CANCEL_THRASH_GUARD_MS) {
          window.speechSynthesis.cancel();
          ttsRuntimeState.lastCancelTime = now;
          didCancel = true;
        } else {
          // Drop hardware Web Speech thrash to protect screen reader drivers
          return;
        }
      }
    }

    // Safeguard 4: The "speech-synthesis-cancel-gap" pattern (50ms gap) for clean single-channel dispatch
    dispatchSingleChannelSpeech(words, didCancel);
  } catch (err) {
    console.error("Speech synthesis failed gracefully:", err);
  }
}

export function setSpeechEnabled(enabled: boolean): void {
  ttsRuntimeState.speechEnabled = enabled;
  if (!enabled) {
    stopSpeaking();
  }
}

export function stopSpeaking(): void {
  cancelPendingSpeechPipeline(true);
  activeUtteranceRefs.clear();
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function registerSpeechInterruptShortcut(): void {
  if (typeof window === "undefined" || ttsRuntimeState.interruptListenerRegistered) return;
  ttsRuntimeState.interruptListenerRegistered = true;
  window.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Control") {
      stopSpeaking();
    }
  });
}

primeSpeechVoices();
registerSpeechInterruptShortcut();
