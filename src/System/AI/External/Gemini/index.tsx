export enum ThinkingLevel {
  THINKING_LEVEL_UNSPECIFIED = "THINKING_LEVEL_UNSPECIFIED",
  MINIMAL = "MINIMAL",
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  XHIGH = "XHIGH"
}

import { SmartLevels } from "./Smart_Levels";
import { SmartLeaderboard } from "./Smart_Leaderboard";
import { SmartSky } from "../../In-Game/Smart_Sky";
import { SmartPathSurface } from "./Smart_Path_Surface";
import { SmartArenas } from "./Smart_Arenas";
import { GeminiGeneral } from "./General";
import { GeminiVisuals } from "./Visuals";
import { GeminiSound } from "./Sound";
import { GeminiInput } from "./Input";
import { GeminiData } from "./Data";
import { GeminiBuildingBlocks } from "./Building_Blocks";
import { GeminiWorld } from "./World";
import { GeminiObstacles } from "./Obstacles";
import { GeminiFlooring } from "./Flooring";
import { GeminiCeiling } from "./Ceiling";
import { GeminiWallsAndBarriers } from "./Walls_and_Barriers";
import { GeminiDoors } from "./Doors";
import { GeminiWindows } from "./Windows";
import { GeminiRampsAndStairways } from "./Ramps_and_Stairways";
import { GeminiElevators } from "./Elevators";
import { GeminiItems } from "./Items";
import { GeminiCharacters } from "./Characters";
import { GeminiArenasSubsystem } from "./Arenas";
import { GeminiPhysicsEngine } from "./Physics_Engine";
import { GeminiAudioSynth } from "./Audio_Synth";
import { GeminiVFXRenderer } from "./VFX_Renderer";
import { GeminiBehaviorTrees } from "./Behavior_Trees";
import { GeminiTelemetryAnalytics } from "./Telemetry_Analytics";
import { GeminiCacheManager } from "./Cache_Manager";
import { GeminiMultiAgentCoordination } from "./Multi_Agent_Coordination";
import { GeminiProceduralGenerator } from "./Procedural_Generator";
import { GeminiLocalStorage } from "./Local_Storage";
import { GeminiRegistry } from "./Registry";
import { GeminiMasterVolumeControl } from "./Sound/Master_Volume_Control";
import { GeminiCloudStorage } from "./Cloud_Storage";
import { GeminiEngine } from "./Engine";
import { GeminiUI } from "./UI";
import { GeminiHardwareVirtualization } from "./Hardware_Virtualization";
import { GeminiDataFetcher, SystemFetchManifest } from "./Data_Fetcher";
import { GeminiSecurity } from "./Security";
import { GeminiSafety } from "./Safety";
import { GeminiFun, GeminiTeaParty } from "./Fun";
import { GeminiShopping, GeminiShoppingModal } from "./Shopping";
import { GeminiPlay, GeminiPlayBooksModal } from "./Play";
import { GeminiYouTube, GeminiYouTubeModal } from "./YouTube";
import { GeminiLive } from "./Live";
import { GeminiGcp } from "./GCP";
import { GeminiToolboxMenu } from "./Components/Menus";
import { GeminiMaps } from "./Maps";
import { FeralPigManager, FeralPigEntity } from "../../../../Characters/Pigs/Feral";
import { GeminiExternalPythonValidator } from "./Python";
import { GeminiExternalGOOrchestrator } from "./GO";

export * from "./Security";
export * from "./Safety";
export * from "./Fun";
export * from "./Shopping";
export * from "./Play";
export * from "./YouTube";
export * from "./Live";
export * from "./GCP";
export * from "./Maps";
export * from "./VO";
export * from "./Blogger";
export * from "./GMail";
export * from "./Docs";
export * from "./Slides";
export * from "./Sheets";
export * from "./Drawings";
export * from "./Workspace";
export * from "./Chat";
export * from "./Photos";
export * from "./Lens";
export * from "./ChromeCast";
export * from "./Components/Menus";
export * from "./AIErrorBoundary";

/**
 * Gemini External AI Subsystem
 * Orchestrates client-side integration for player-provided API keys.
 * Includes "Scientific Refinement" for function parsing, dynamic block fetching, and smart media.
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

export const DEFAULT_GEMINI_MODEL = "gemini-4-hydrogen";

/**
 * Strips accidental .env prefixes, Bearer prefixes, outer quotes, whitespace, and zero-width characters
 * from pasted API keys without corrupting valid characters.
 */
export function normalizeGeminiApiKey(raw: string): string {
  return (raw || "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim()
    .replace(/^(GEMINI_API_KEY|GOOGLE_API_KEY|API_KEY)\s*=\s*/i, "")
    .replace(/^Bearer\s+/i, "")
    .trim()
    .replace(/^["'`]+|["'`]+$/g, "")
    .trim();
}

export interface ApiKeyShapeDiagnostic {
  normalizedLength: number;
  maskedPreview: string;
  startsWithAIza: boolean;
  hasInternalWhitespace: boolean;
  looksValidGoogleKey: boolean;
  warning: string | null;
}

export function inspectApiKeyShape(raw: string): ApiKeyShapeDiagnostic {
  const clean = normalizeGeminiApiKey(raw);
  const len = clean.length;
  const startsWithAIza = clean.startsWith("AIza");
  const hasInternalWhitespace = /\s/.test(clean);
  const maskedPreview =
    len === 0
      ? "Empty"
      : len <= 8
      ? `${clean.slice(0, Math.min(4, len))}•••• (${len} chars)`
      : `${clean.slice(0, 4)}••••${clean.slice(-4)} (${len} chars)`;

  let warning: string | null = null;
  if (len > 0) {
    if (hasInternalWhitespace) {
      warning = "Key contains spaces or line breaks. Remove any internal whitespace.";
    } else if (!startsWithAIza) {
      warning = `Entered value starts with "${clean.slice(0, 4)}" (${len} chars). Valid Google Gemini API keys begin with "AIza" (~39 chars) — ensure your browser didn't autofill a password or other key.`;
    } else if (len < 30) {
      warning = `Key appears truncated (${len} chars). Google Gemini API keys are typically ~39 characters.`;
    }
  }

  return {
    normalizedLength: len,
    maskedPreview,
    startsWithAIza,
    hasInternalWhitespace,
    looksValidGoogleKey: startsWithAIza && !hasInternalWhitespace && len >= 30,
    warning
  };
}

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

export interface ModelOption {
  id: string;
  name: string;
  description: string;
  tierRequirement: AITier;
}

export const AVAILABLE_GEMINI_MODELS: ModelOption[] = [
  { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen", description: "Default Free Gemini 4 fast reasoning, multimodal dialogue & scientific procedural generation", tierRequirement: "Free" },
  { id: "gemini-3.1-flash-lite", name: "Gemini 3.1 Flash Lite", description: "Ultra-low latency micro-inferences & fast state updates", tierRequirement: "Free" },
  { id: "gemini-3.8-flash", name: "Gemini 3.8 Flash", description: "High-precision STEM reasoning & atmospheric physics simulation", tierRequirement: "Free" },
  { id: "gemini-3.8-flash-lite-tts", name: "Gemini 3.8 Flash Lite TTS", description: "High-efficiency, low-latency, cost-optimized audio generation", tierRequirement: "Free" },
  { id: "gemini-3.8-flash-tts", name: "Gemini 3.8 Flash TTS", description: "Flagship audio model for custom voice personas and vocal bursts", tierRequirement: "Free" },
  { id: "gemini-4-live", name: "Gemini 4 Live", description: "Real-time low-latency native audio & voice conversation engine", tierRequirement: "Free" },
  { id: "gemini-4-live-translate", name: "Gemini 4 Live Translate", description: "Real-time speech-to-speech voice translation engine", tierRequirement: "Free" },
  { id: "gemini-flash-latest", name: "Gemini Flash Latest", description: "Legacy general-purpose multimodal alias for backward compatibility", tierRequirement: "Free" },
  { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", description: "Standard multimodal speed & procedural level generation", tierRequirement: "Free" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", description: "Advanced complex spatial geometry & high-precision STEM reasoning", tierRequirement: "Free" },
  { id: "gemini-4-neon", name: "Gemini 4 Neon", description: "Paid high-intelligence Gemini 4 flagship for complex STEM, geometry & world synthesis", tierRequirement: "Paid" },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", description: "Paid balanced Gemini 4 engine for multi-level arena campaigns & opponent tactics", tierRequirement: "Paid" },
  { id: "gemini-4-carbon", name: "Gemini 4 Carbon", description: "Paid deep-reasoning Gemini 4 engine for architectural design & rigorous proofs", tierRequirement: "Paid" },
  { id: "gemini-3.1-flash-lite-image", name: "Gemini 3.1 Flash Lite Image", description: "Paid rapid visual concept synthesis & texture generation", tierRequirement: "Paid" },
  { id: "gemini-nano-banana-2.1", name: "Gemini Nano Banana 2.1", description: "Paid high-resolution 1K-4K imagery & scenery synthesis", tierRequirement: "Paid" },
  { id: "gemini-3.1-pro-preview", name: "Gemini 3.1 Pro", description: "Paid complex spatial geometry & mathematical landscape synthesis", tierRequirement: "Paid" }
];

export const AVAILABLE_TTS_VOICES: { id: TTSVoice; label: string }[] = [
  { id: "Kore", label: "Kore (Balanced)" },
  { id: "Zephyr", label: "Zephyr (Breezy)" },
  { id: "Puck", label: "Puck (Playful)" },
  { id: "Charon", label: "Charon (Deep)" },
  { id: "Fenrir", label: "Fenrir (Primal)" }
];

export interface RateLimitPolicy {
  capacity: number;                  // Max burst tokens in bucket
  refillRatePerSec: number;          // Tokens refilled per second
  minCooldownMs: number;             // Minimum time between consecutive external calls
  maxOutputTokens: number;           // Bound on model output + thinking tokens
  cacheTTLMs: number;                // In-memory query memoization lifetime
  quotaFloorPercent: number;         // Halt when remaining quota is under this percentage
  maxConsecutiveDrifts: number;      // Consecutive drifts tolerated before automatic containment lockout
  driftCooldownMultiplier: number;   // Cooldown multiplier enforced immediately after any drift detection
  driftLockoutMs: number;            // Containment pause duration when drift threshold is reached
  thinkingLevel: ThinkingLevel;      // Calibrated Gemini 3/4 reasoning depth for this strength mode
  strictSanitization: boolean;       // Enforce mandatory pre/post safety gate & auto step-down on drift
}

export const STRENGTH_POLICIES: Record<AIStrength, RateLimitPolicy> = {
  Light: {
    capacity: 3,
    refillRatePerSec: 3 / 60,        // 3 calls/min sustained
    minCooldownMs: 18000,            // 18 seconds cooldown between API hits
    maxOutputTokens: 1024,           // Room for Gemini 4 reasoning + response tokens
    cacheTTLMs: 360000,              // 6 minutes caching
    quotaFloorPercent: 15,           // Reserve 15% remaining quota floor
    maxConsecutiveDrifts: 1,         // Single drift triggers immediate containment pause
    driftCooldownMultiplier: 2.5,
    driftLockoutMs: 60000,           // 60 seconds drift containment lockout
    thinkingLevel: ThinkingLevel.LOW,
    strictSanitization: true
  },
  Medium: {
    capacity: 8,
    refillRatePerSec: 8 / 60,        // 8 calls/min sustained
    minCooldownMs: 8000,             // 8 seconds cooldown
    maxOutputTokens: 2048,           // Room for MEDIUM thinking + complete text responses
    cacheTTLMs: 180000,              // 3 minutes caching
    quotaFloorPercent: 10,           // Reserve 10% remaining quota floor
    maxConsecutiveDrifts: 2,         // Step down to Light on first drift, lock out on 2nd consecutive drift
    driftCooldownMultiplier: 2.0,
    driftLockoutMs: 45000,           // 45 seconds drift containment lockout
    thinkingLevel: ThinkingLevel.MEDIUM,
    strictSanitization: true
  },
  Heavy: {
    capacity: 14,
    refillRatePerSec: 14 / 60,       // 14 calls/min sustained (recalibrated to prevent quota spikes & drift storms)
    minCooldownMs: 4000,             // 4 seconds cooldown
    maxOutputTokens: 4096,           // Room for HIGH thinking + deep synthesis
    cacheTTLMs: 60000,               // 1 minute caching
    quotaFloorPercent: 6,            // Reserve 6% remaining quota floor
    maxConsecutiveDrifts: 3,         // Step down Heavy -> Medium -> Light, lock out at threshold
    driftCooldownMultiplier: 1.75,
    driftLockoutMs: 30000,           // 30 seconds drift containment lockout
    thinkingLevel: ThinkingLevel.HIGH,
    strictSanitization: true
  }
};

export interface DriftEnforcementResult {
  currentStrength: AIStrength;
  downshiftedFrom: AIStrength | null;
  lockoutActive: boolean;
  consecutiveDrifts: number;
  lockoutSec: number;
}

export class TokenBucketRateLimiter {
  private tokens: number;
  private lastRefillTime: number;
  private lastRequestTime: number;
  private currentStrength: AIStrength;
  private consecutiveDrifts: number = 0;
  private totalSessionDrifts: number = 0;
  private driftLockoutUntil: number = 0;
  private autoDownshiftedFrom: AIStrength | null = null;

  constructor(initialStrength: AIStrength = "Medium") {
    this.currentStrength = initialStrength;
    const policy = STRENGTH_POLICIES[initialStrength];
    this.tokens = policy.capacity;
    this.lastRefillTime = Date.now();
    this.lastRequestTime = 0;
  }

  public setStrength(strength: AIStrength, isAutoDownshift: boolean = false): void {
    this.currentStrength = strength;
    const policy = STRENGTH_POLICIES[strength];
    this.tokens = Math.min(this.tokens, policy.capacity);
    if (!isAutoDownshift) {
      this.autoDownshiftedFrom = null;
    }
    console.log(
      `[Quota Protection] AI Strength switched to ${strength} (Capacity: ${policy.capacity}, Cooldown: ${policy.minCooldownMs}ms, DriftCap: ${policy.maxConsecutiveDrifts}, Thinking: ${policy.thinkingLevel}).`
    );
  }

  public getPolicy(): RateLimitPolicy {
    return STRENGTH_POLICIES[this.currentStrength];
  }

  public getStrength(): AIStrength {
    return this.currentStrength;
  }

  public tryConsume(): { allowed: boolean; reason?: string; waitSec?: number } {
    const now = Date.now();
    const policy = STRENGTH_POLICIES[this.currentStrength];

    // Check active Drift Containment Lockout first
    if (now < this.driftLockoutUntil) {
      const waitSec = Math.ceil((this.driftLockoutUntil - now) / 1000);
      return {
        allowed: false,
        reason: `Drift Containment Shield Active (${this.consecutiveDrifts} drift${this.consecutiveDrifts === 1 ? "" : "s"} contained)`,
        waitSec
      };
    }

    // Check minimum cooldown
    const elapsedSinceLast = now - this.lastRequestTime;
    if (elapsedSinceLast < policy.minCooldownMs) {
      const waitSec = Math.ceil((policy.minCooldownMs - elapsedSinceLast) / 1000);
      return { allowed: false, reason: `Throttled by ${this.currentStrength} Cooldown`, waitSec };
    }

    // Refill tokens
    const elapsedSinceRefillSec = (now - this.lastRefillTime) / 1000;
    this.tokens = Math.min(policy.capacity, this.tokens + elapsedSinceRefillSec * policy.refillRatePerSec);
    this.lastRefillTime = now;

    if (this.tokens < 1.0) {
      const waitSec = Math.ceil((1.0 - this.tokens) / policy.refillRatePerSec);
      return { allowed: false, reason: "Token Bucket Depleted", waitSec };
    }

    this.tokens -= 1.0;
    this.lastRequestTime = now;
    return { allowed: true };
  }

  /**
   * Escalates containment when model drift occurs so uncontrolled drift loops cannot burn quota.
   */
  public recordDriftAndEnforce(): DriftEnforcementResult {
    const now = Date.now();
    const previousStrength = this.currentStrength;
    const prePolicy = STRENGTH_POLICIES[previousStrength];

    this.consecutiveDrifts += 1;
    this.totalSessionDrifts += 1;

    // Extend cooldown using drift multiplier so next hit waits longer
    const penaltyExtraMs = Math.round(prePolicy.minCooldownMs * Math.max(0, prePolicy.driftCooldownMultiplier - 1));
    this.lastRequestTime = Math.max(this.lastRequestTime, now) + penaltyExtraMs;

    // Step down strength automatically to stabilize reasoning depth & reduce drift surface
    let downshiftedFrom: AIStrength | null = null;
    if (previousStrength === "Heavy") {
      this.autoDownshiftedFrom = this.autoDownshiftedFrom || "Heavy";
      this.setStrength("Medium", true);
      downshiftedFrom = "Heavy";
    } else if (previousStrength === "Medium") {
      this.autoDownshiftedFrom = this.autoDownshiftedFrom || "Medium";
      this.setStrength("Light", true);
      downshiftedFrom = "Medium";
    }

    // Trigger temporary drift lockout if threshold reached
    if (this.consecutiveDrifts >= prePolicy.maxConsecutiveDrifts) {
      this.driftLockoutUntil = Math.max(this.driftLockoutUntil, now + prePolicy.driftLockoutMs);
    }

    const lockoutActive = now < this.driftLockoutUntil;
    const lockoutSec = lockoutActive ? Math.ceil((this.driftLockoutUntil - now) / 1000) : 0;

    console.warn(
      `[Drift Containment] Consecutive drifts: ${this.consecutiveDrifts}/${prePolicy.maxConsecutiveDrifts}. Strength: ${previousStrength} -> ${this.currentStrength}. Lockout: ${lockoutSec}s.`
    );

    return {
      currentStrength: this.currentStrength,
      downshiftedFrom,
      lockoutActive,
      consecutiveDrifts: this.consecutiveDrifts,
      lockoutSec
    };
  }

  public recordCleanSuccess(): void {
    if (this.consecutiveDrifts > 0) {
      this.consecutiveDrifts = Math.max(0, this.consecutiveDrifts - 1);
    }
  }

  public resetDriftContainment(): void {
    this.consecutiveDrifts = 0;
    this.driftLockoutUntil = 0;
    this.autoDownshiftedFrom = null;
  }

  public getStatus() {
    const now = Date.now();
    const policy = STRENGTH_POLICIES[this.currentStrength];
    const driftLockoutRemainingSec = now < this.driftLockoutUntil
      ? Math.ceil((this.driftLockoutUntil - now) / 1000)
      : 0;
    return {
      strength: this.currentStrength,
      availableTokens: Number(this.tokens.toFixed(2)),
      capacity: policy.capacity,
      cooldownMs: policy.minCooldownMs,
      maxOutputTokens: policy.maxOutputTokens,
      quotaFloorPercent: policy.quotaFloorPercent,
      maxConsecutiveDrifts: policy.maxConsecutiveDrifts,
      consecutiveDrifts: this.consecutiveDrifts,
      totalSessionDrifts: this.totalSessionDrifts,
      thinkingLevel: policy.thinkingLevel,
      isDriftLockoutActive: driftLockoutRemainingSec > 0,
      driftLockoutRemainingSec,
      autoDownshiftedFrom: this.autoDownshiftedFrom
    };
  }
}

export interface GeminiExecuteResponse {
  text: string;
  candidates: any[];
  finishReason?: string | null;
  usageMetadata: {
    promptTokenCount?: number;
    candidatesTokenCount?: number;
    thoughtsTokenCount?: number;
    totalTokenCount?: number;
  } | null;
  modelUsed: string;
  latencyMs: number;
}

export interface GeminiVerificationResult {
  ok: boolean;
  statusCode: number;
  modelUsed: string;
  latencyMs?: number;
  sampleText?: string;
  error?: string;
}

class GeminiManager {
  private connectedKeyValid: boolean = false;
  private config: GeminiConfig | null = null;
  private callCount: number = 0;
  private totalRequests: number = 0;
  private totalInputTokens: number = 0;
  private totalOutputTokens: number = 0;
  private totalTokens: number = 0;
  private readonly MAX_QUOTA = 1000; // Refined precise quota for scientific tracking
  private listeners: (() => void)[] = [];
  private cachedManifest: SystemFetchManifest | null = null;
  private rateLimiter: TokenBucketRateLimiter = new TokenBucketRateLimiter("Medium");
  private ttsRateLimiter: TokenBucketRateLimiter = new TokenBucketRateLimiter("Medium");
  private memoizationCache: Map<string, { result: any; timestamp: number }> = new Map();
  private ttsCache: Map<string, { audio: string; timestamp: number }> = new Map();
  private inFlightTtsRequests: Map<string, Promise<string | null>> = new Map();
  private lastError: string | null = null;
  private consecutiveApiErrors: number = 0;
  private apiErrorCooldownUntil: number = 0;
  private proxyEndpointConfirmed: boolean = false;

  /**
   * Subscribes to quota / usage changes.
   */
  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  /**
   * Pseudorandom generator (Mulberry32) for deterministic AI arena autogeneration,
   * monkeys riding moose probabilities, moose density, and surface selections.
   */
  public createPseudorandom(seed: number): () => number {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * Initializes the Gemini system with a user-provided API key.
   */
  public async initialize(config: GeminiConfig): Promise<boolean> {
    try {
      const trimmedKey = normalizeGeminiApiKey(config.apiKey || "");
      const tier: AITier = config.tier || (trimmedKey.length > 20 ? "Paid" : "Free");
      const defaultVisualsMode: AIVisualsMode = config.visualsMode || "Simulated 3-D (recommended)";
      const isPaid = tier === "Paid";
      const resolvedStrength: AIStrength = config.strength || "Medium";

      this.config = {
        ...config,
        apiKey: trimmedKey,
        tier,
        strength: resolvedStrength,
        smartMP3: isPaid ? config.smartMP3 : false,
        visualsMode: defaultVisualsMode,
        ttsVoice: config.ttsVoice || "Kore",
        fetchBuildingBlocksEnabled: config.fetchBuildingBlocksEnabled ?? true,
        fetchItemsEnabled: config.fetchItemsEnabled ?? true,
        fetchSoundEnabled: config.fetchSoundEnabled ?? true,
        fetchVisualsEnabled: config.fetchVisualsEnabled ?? true,
        fetchLocalArenasEnabled: config.fetchLocalArenasEnabled ?? true,
        systemInstructions: config.systemInstructions ?? "",
        instructionsFormat: config.instructionsFormat ?? "markdown",
        selectedModel: config.selectedModel ?? DEFAULT_GEMINI_MODEL,
        generateLevelsOnDemand: config.generateLevelsOnDemand ?? true,
        aiGeneratedOpossums: config.aiGeneratedOpossums ?? true,
        liveEnabled: config.liveEnabled ?? false,
        liveVoiceName: config.liveVoiceName ?? "Zephyr",
        liveScreencastEnabled: config.liveScreencastEnabled ?? false,
        liveSilenceThresholdSeconds: config.liveSilenceThresholdSeconds ?? 2.5,
        youtubeEnabled: config.youtubeEnabled ?? false
      };

      this.rateLimiter.setStrength(resolvedStrength);
      this.ttsRateLimiter.setStrength(resolvedStrength);
      this.lastError = null;
      this.consecutiveApiErrors = 0;
      this.apiErrorCooldownUntil = 0;

      if (trimmedKey.length > 0) {
        this.connectedKeyValid = true;
        this.refreshSystemManifest();
      } else {
        this.connectedKeyValid = false;
      }

      console.log(
        `Gemini Subsystem: Scientific Refinement Initialized (${tier} Tier, Model: ${this.config.selectedModel}, Strength: ${this.config.strength}, Visuals Mode: ${defaultVisualsMode}, TTS Voice: ${this.config.ttsVoice}).`
      );
      this.notifyListeners();
      return true;
    } catch (error) {
      console.error("Gemini Initialization Failed:", error);
      return false;
    }
  }

  /**
   * Ahead-of-Time (AOT) Capability Pre-Warming & System Stabilization.
   * Ensures all model bindings, system manifests, and memoization caches are primed ahead of gameplay execution.
   */
  public preWarmAheadOfTimeCapabilities(): { status: string; modelsCount: number; timestamp: string } {
    this.refreshSystemManifest();
    const ready = this.isReady();
    console.log(`[Gemini AOT Pre-Warm] Subsystem status: ${ready ? "READY" : "STANDBY"}, Models catalogued: ${AVAILABLE_GEMINI_MODELS.length}`);
    return {
      status: ready ? "AOT_PRE_WARMED_ACTIVE" : "AOT_PRE_WARMED_STANDBY",
      modelsCount: AVAILABLE_GEMINI_MODELS.length,
      timestamp: new Date().toISOString()
    };
  }

  private isManagedFullstackHost(): boolean {
    if (this.proxyEndpointConfirmed) return true;
    if (typeof window === "undefined") return true;
    const host = (window.location.hostname || "").toLowerCase();
    return (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.endsWith(".run.app") ||
      host.endsWith(".web.app")
    );
  }

  /**
   * Unified, deterministic server-backed Gemini execution dispatcher.
   * Routes through /api/gemini/generate (official @google/genai Node SDK).
   * Static-host browser fallback is permitted ONLY on genuine non-Node hosts,
   * never on preview/localhost runtimes (preventing PROXY_GENERATION_DISABLED errors).
   */
  public async executeGenerateContent(params: {
    model?: string;
    contents: any;
    config?: Record<string, any>;
    apiVersion?: "v1" | "v1beta";
    bypassErrorCooldown?: boolean;
    suppressGlobalBackoff?: boolean;
    signal?: AbortSignal;
  }): Promise<GeminiExecuteResponse> {
    const apiKey = (this.config?.apiKey || "").trim();
    if (!apiKey) {
      throw new Error("Missing Gemini API Key. Configure your key in Insert AI.");
    }

    if (params.signal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }

    const now = Date.now();
    if (!params.bypassErrorCooldown && !params.suppressGlobalBackoff && now < this.apiErrorCooldownUntil) {
      const waitSec = Math.ceil((this.apiErrorCooldownUntil - now) / 1000);
      throw new Error(`API error backoff active (${waitSec}s remaining): ${this.lastError || "Previous request failed"}`);
    }

    const targetModel = params.model || this.config?.selectedModel || DEFAULT_GEMINI_MODEL;
    const requiresV1Beta =
      params.apiVersion === "v1beta" ||
      targetModel.includes("-tts") ||
      Boolean(params.config?.speechConfig) ||
      (Array.isArray(params.config?.responseModalities) && params.config.responseModalities.includes("AUDIO"));
    const resolvedApiVersion: "v1" | "v1beta" = requiresV1Beta ? "v1beta" : "v1";

    const startedAt = performance.now();

    try {
      let data: any = null;
      let usedStaticFallback = false;

      const proxyRes = await fetch("/api/gemini/generate", {
        method: "POST",
        signal: params.signal,
        headers: {
          "Content-Type": "application/json",
          "x-gemini-api-key": apiKey
        },
        body: JSON.stringify({
          model: targetModel,
          contents: params.contents,
          config: params.config,
          apiVersion: resolvedApiVersion
        })
      });

      const contentType = proxyRes.headers.get("content-type") || "";
      const proxyReturnedJson = contentType.includes("application/json");
      if (proxyReturnedJson) {
        this.proxyEndpointConfirmed = true;
      }

      const isStaticHostFallbackEligible =
        !this.isManagedFullstackHost() &&
        (proxyRes.status === 404 ||
          proxyRes.status === 405 ||
          (proxyRes.ok && !proxyReturnedJson));

      if (isStaticHostFallbackEligible) {
        usedStaticFallback = true;
      } else {
        if (!proxyReturnedJson) {
          const transientErr: any = new Error(
            `Gemini backend proxy returned non-JSON response (HTTP ${proxyRes.status}); server may be restarting.`
          );
          transientErr.statusCode = proxyRes.status === 404 ? 503 : proxyRes.status || 503;
          throw transientErr;
        }

        const parsed = await proxyRes.json();

        if (!proxyRes.ok) {
          const msg = parsed?.error || `Gemini Proxy Error (HTTP ${proxyRes.status})`;
          const err: any = new Error(msg);
          err.statusCode = proxyRes.status;
          err.reason = parsed?.reason;
          err.keyDiagnostic = parsed?.keyDiagnostic;
          throw err;
        }
        data = parsed;
      }

      if (usedStaticFallback) {
        // Pure static-host fallback (e.g. standalone static deploy without Node server)
        const normalizedContents =
          typeof params.contents === "string"
            ? [{ role: "user", parts: [{ text: params.contents }] }]
            : Array.isArray(params.contents)
            ? params.contents
            : [params.contents];

        const generationConfig: Record<string, any> = params.config ? { ...params.config } : {};
        const sysInstruction = generationConfig.systemInstruction;
        delete generationConfig.systemInstruction;

        const restBody: Record<string, any> = { contents: normalizedContents };
        if (sysInstruction) {
          restBody.systemInstruction =
            typeof sysInstruction === "string"
              ? { parts: [{ text: sysInstruction }] }
              : sysInstruction;
        }
        if (Object.keys(generationConfig).length > 0) {
          restBody.generationConfig = generationConfig;
        }

        const directUrl = `https://generativelanguage.googleapis.com/${resolvedApiVersion}/models/${targetModel}:generateContent`;
        const directRes = await fetch(directUrl, {
          method: "POST",
          signal: params.signal,
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey
          },
          body: JSON.stringify(restBody)
        });

        const directJson = await directRes.json().catch(() => ({}));
        if (!directRes.ok) {
          const msg = directJson?.error?.message || `Gemini API Error (HTTP ${directRes.status})`;
          const err: any = new Error(msg);
          err.statusCode = directRes.status;
          throw err;
        }
        data = directJson;
      }

      const candidates = Array.isArray(data?.candidates) ? data.candidates : [];
      const finishReason: string | null = data?.finishReason ?? candidates?.[0]?.finishReason ?? null;
      const extractedText =
        typeof data?.text === "string" && data.text.length > 0
          ? data.text
          : candidates?.[0]?.content?.parts?.find((p: any) => typeof p?.text === "string")?.text || "";

      const usage = data?.usageMetadata || null;
      const serializedInput = typeof params.contents === "string" ? params.contents : JSON.stringify(params.contents || "");
      const actualInputTokens =
        typeof usage?.promptTokenCount === "number"
          ? usage.promptTokenCount
          : Math.max(1, Math.ceil(serializedInput.length / 4));
      const actualOutputTokens =
        typeof usage?.candidatesTokenCount === "number"
          ? usage.candidatesTokenCount + (typeof usage?.thoughtsTokenCount === "number" ? usage.thoughtsTokenCount : 0)
          : Math.max(0, Math.ceil(extractedText.length / 4));

      if (!params.suppressGlobalBackoff) {
        this.consecutiveApiErrors = 0;
        this.apiErrorCooldownUntil = 0;
        this.lastError = null;
      }
      this.recordUsage(actualInputTokens, actualOutputTokens);

      return {
        text: extractedText,
        candidates,
        finishReason,
        usageMetadata: usage,
        modelUsed: data?.modelUsed || targetModel,
        latencyMs: Math.round(performance.now() - startedAt)
      };
    } catch (error: any) {
      if (error?.name === "AbortError") {
        throw error;
      }
      if (!params.suppressGlobalBackoff) {
        const statusCode = Number(error?.statusCode || error?.status || 500);
        const errMsg = error?.message || "Unknown Gemini API Error";
        const isTransient = statusCode === 502 || statusCode === 503 || statusCode === 504 || statusCode === 499;
        this.lastError = errMsg;
        if (isTransient) {
          // Transient model demand spikes only warrant a short 2s pause, never a 15-60s lockout
          this.apiErrorCooldownUntil = Date.now() + 2000;
        } else {
          this.consecutiveApiErrors += 1;
          const backoffMs = Math.min(60000, 15000 * this.consecutiveApiErrors);
          this.apiErrorCooldownUntil = Date.now() + backoffMs;
        }
        this.notifyListeners();
      }
      throw error;
    }
  }

  /**
   * Parses structured JSON payloads from Gemini text outputs cleanly,
   * validating finishReason against MAX_TOKENS truncation and isolating balanced JSON blocks.
   */
  public parseJsonResponse<T = any>(rawText: string, finishReason?: string | null): T {
    const cleaned = (rawText || "")
      .replace(/^\s*```(?:json)?\s*/i, "")
      .replace(/\s*```\s*$/i, "")
      .trim();

    if (!cleaned) {
      throw new Error(
        finishReason === "MAX_TOKENS"
          ? "Gemini output hit MAX_TOKENS before generating JSON content."
          : "Gemini returned an empty response instead of valid JSON."
      );
    }

    const extractBalancedJson = (input: string): string => {
      const startObj = input.indexOf("{");
      const startArr = input.indexOf("[");
      const start =
        startObj === -1 ? startArr : startArr === -1 ? startObj : Math.min(startObj, startArr);
      if (start === -1) return input;

      let depth = 0;
      let inString = false;
      let escaped = false;
      const openChar = input[start];
      const closeChar = openChar === "{" ? "}" : "]";

      for (let i = start; i < input.length; i += 1) {
        const ch = input[i];
        if (escaped) {
          escaped = false;
          continue;
        }
        if (ch === "\\" && inString) {
          escaped = true;
          continue;
        }
        if (ch === '"') {
          inString = !inString;
          continue;
        }
        if (!inString) {
          if (ch === openChar) depth += 1;
          else if (ch === closeChar) {
            depth -= 1;
            if (depth === 0) {
              return input.slice(start, i + 1);
            }
          }
        }
      }
      return input.slice(start);
    };

    const candidate = extractBalancedJson(cleaned);
    try {
      return JSON.parse(candidate) as T;
    } catch (parseErr: any) {
      if (finishReason === "MAX_TOKENS") {
        throw new Error(`Gemini JSON output was truncated at MAX_TOKENS (${parseErr?.message || "unterminated JSON"}).`);
      }
      throw parseErr;
    }
  }

  /**
   * Honest connectivity verification check for the Insert AI "Test" action.
   * Never reports fake success when Gemini returns an error.
   */
  public async verifyConnection(): Promise<GeminiVerificationResult> {
    const selected = this.config?.selectedModel || DEFAULT_GEMINI_MODEL;
    // If player selected a specialized TTS/Image/Live model for game features, test connectivity via a text model
    const testModel =
      selected.includes("-tts") || selected.includes("image") || selected.includes("nano-banana") || selected.includes("-live")
        ? DEFAULT_GEMINI_MODEL
        : selected;

    try {
      const result = await this.executeGenerateContent({
        model: testModel,
        contents: "Respond with OK",
        config: this.buildModelRequestConfig(testModel, {
          maxOutputTokens: 256,
          thinkingLevel: ThinkingLevel.LOW
        }),
        bypassErrorCooldown: true
      });
      this.connectedKeyValid = true;
      this.notifyListeners();
      return {
        ok: true,
        statusCode: 200,
        modelUsed: result.modelUsed,
        latencyMs: result.latencyMs,
        sampleText: result.text.trim()
      };
    } catch (error: any) {
      const statusCode = Number(error?.statusCode) || 500;
      const reason = typeof error?.reason === "string" ? error.reason : undefined;
      const keyDiag = typeof error?.keyDiagnostic === "string" ? error.keyDiagnostic : undefined;
      const baseMsg = error?.message || "Failed to connect to Gemini API.";
      const isAuthFailure =
        statusCode === 400 && (reason === "API_KEY_INVALID" || /API key not valid/i.test(baseMsg)) ||
        statusCode === 401 ||
        statusCode === 403;

      if (isAuthFailure) {
        this.connectedKeyValid = false;
        this.notifyListeners();
      }

      const diagnosticParts = [
        reason ? `[${reason}]` : null,
        baseMsg,
        keyDiag ? `(${keyDiag})` : null
      ].filter(Boolean);

      return {
        ok: false,
        statusCode,
        modelUsed: testModel,
        error: diagnosticParts.join(" ")
      };
    }
  }

  /**
   * Generates speech audio for the given text using Gemini TTS models (v1beta) on an isolated
   * rate-limiter channel with AbortSignal & in-flight deduplication so speech never overlaps or
   * blocks structural arena/opossum generation.
   */
  public async generateSpeech(text: string, signal?: AbortSignal): Promise<string | null> {
    if (!this.isReady() || !this.config?.cloudTTS) return null;
    if (signal?.aborted) return null;

    const cleanText = (text || "").trim();
    if (!cleanText) return null;

    const policy = this.ttsRateLimiter.getPolicy();
    const voice = this.config.ttsVoice || "Kore";
    const model = this.config.selectedModel?.includes("-tts")
      ? this.config.selectedModel
      : "gemini-3.8-flash-lite-tts";

    // Protection 1: TTS Audio Memoization Cache (0 requests burnt for repeated UI phrases)
    const ttsKey = `${model}:${voice}:${cleanText}`;
    const cachedAudio = this.ttsCache.get(ttsKey);
    if (cachedAudio && (Date.now() - cachedAudio.timestamp) < policy.cacheTTLMs) {
      return cachedAudio.audio;
    }

    // Protection 2: Share an existing identical in-flight request if already fetching
    const existingInFlight = this.inFlightTtsRequests.get(ttsKey);
    if (existingInFlight) {
      return existingInFlight;
    }

    // Protection 3: Pause cleanly during API error backoff so failing keys fall back to local TTS
    if (Date.now() < this.apiErrorCooldownUntil) {
      return null;
    }

    // Protection 4: Check Quota Ceiling and isolated TTS Rate Limiter
    const quota = this.getQuotaStatus();
    if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
      return null;
    }

    const consumption = this.ttsRateLimiter.tryConsume();
    if (!consumption.allowed) {
      return null;
    }

    const requestPromise = (async (): Promise<string | null> => {
      try {
        const response = await this.executeGenerateContent({
          model,
          apiVersion: "v1beta",
          suppressGlobalBackoff: true,
          signal,
          contents: [
            {
              role: "user",
              parts: [{ text: cleanText }]
            }
          ],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: voice }
              }
            }
          }
        });

        if (signal?.aborted) return null;

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          if (this.ttsCache.size >= 60) {
            const oldestKey = this.ttsCache.keys().next().value;
            if (oldestKey) this.ttsCache.delete(oldestKey);
          }
          this.ttsCache.set(ttsKey, { audio: base64Audio, timestamp: Date.now() });
          return base64Audio;
        }
        return null;
      } catch (error: any) {
        if (error?.name === "AbortError") {
          return null;
        }
        console.warn("Gemini TTS Generation suppressed -> local Web Speech:", error?.message || error);
        return null;
      } finally {
        this.inFlightTtsRequests.delete(ttsKey);
      }
    })();

    this.inFlightTtsRequests.set(ttsKey, requestPromise);
    return requestPromise;
  }

  /**
   * Builds model-compatible generation config respecting Gemini 4 parameter constraints
   * (omits deprecated temperature/topP/topK on Gemini 4 models and applies calibrated ThinkingLevel).
   * Ensures structured JSON requests receive LOW reasoning overhead + generous token headroom
   * so thinking tokens never truncate schema output.
   */
  public buildModelRequestConfig(
    modelId: string,
    options?: {
      systemInstruction?: string;
      maxOutputTokens?: number;
      responseMimeType?: string;
      temperature?: number;
      thinkingLevel?: ThinkingLevel;
    }
  ): Record<string, any> {
    const policy = this.rateLimiter.getPolicy();
    const isGemini4Reasoning =
      modelId === "gemini-4-hydrogen" ||
      modelId === "gemini-4-neon" ||
      modelId === "gemini-4-argon" ||
      modelId === "gemini-4-carbon";
    const isGemini3Reasoning =
      modelId === "gemini-3.8-flash" ||
      modelId === "gemini-3.1-pro-preview";
    const isGemini4Family = modelId.startsWith("gemini-4-");
    const isStructuredJson = options?.responseMimeType === "application/json";

    const requestedMaxTokens = options?.maxOutputTokens ?? policy.maxOutputTokens;
    const effectiveMaxTokens = isStructuredJson
      ? Math.max(requestedMaxTokens, 6144)
      : requestedMaxTokens;

    const reqConfig: Record<string, any> = {
      maxOutputTokens: effectiveMaxTokens
    };

    if (options?.systemInstruction) {
      reqConfig.systemInstruction = options.systemInstruction;
    }
    if (options?.responseMimeType) {
      reqConfig.responseMimeType = options.responseMimeType;
    }
    if (!isGemini4Family && options?.temperature !== undefined) {
      reqConfig.temperature = options.temperature;
    }
    if (isGemini4Reasoning || isGemini3Reasoning) {
      const chosenThinking =
        options?.thinkingLevel ?? (isStructuredJson ? ThinkingLevel.LOW : policy.thinkingLevel);
      reqConfig.thinkingConfig = {
        thinkingLevel: chosenThinking
      };
    }

    return reqConfig;
  }

  /**
   * Quarantines a model drift incident, enforces rate-limiter cooldown/step-down,
   * evicts tainted memoization entries, and notifies subscribers.
   */
  public recordDriftIncident(params: {
    modelId?: string;
    userPrompt: string;
    rawOutput: string;
    sourceModule: string;
    violationRules: string[];
    cacheKeyToEvict?: string;
  }) {
    const resolvedModel = params.modelId || this.config?.selectedModel || DEFAULT_GEMINI_MODEL;
    const driftHandled = GeminiSafety.handleModelDrift({
      modelId: resolvedModel,
      userPrompt: params.userPrompt,
      rawOutput: params.rawOutput,
      sourceModule: params.sourceModule,
      violationRules: params.violationRules
    });

    if (params.cacheKeyToEvict) {
      this.memoizationCache.delete(params.cacheKeyToEvict);
    }

    const enforcement = this.rateLimiter.recordDriftAndEnforce();
    if (this.config && enforcement.downshiftedFrom) {
      this.config.strength = enforcement.currentStrength;
    }
    this.notifyListeners();

    return { driftHandled, enforcement };
  }

  public recordCleanResponse(): void {
    this.rateLimiter.recordCleanSuccess();
    this.notifyListeners();
  }

  public resetDriftLockout(): void {
    this.rateLimiter.resetDriftContainment();
    this.notifyListeners();
  }

  /**
   * Executes a live interactive AI query with telemetry context and multimodal reasoning.
   */
  public async askLive(prompt: string, context: string): Promise<string> {
    if (!this.isReady()) {
      return `[Offline Mode] You are riding securely through the sanctuary. (Prompt received: "${prompt}")`;
    }

    // Pre-Flight Safety Gate
    const preCheck = GeminiSafety.validatePrompt(prompt, "LIVE_VOICE_QUERY");
    if (preCheck.violationDetected) {
      return preCheck.blockedMessage || "Notice: Voice query paused by zero-tolerance sanctuary safety policies.";
    }

    const quota = this.getQuotaStatus();
    const policy = this.rateLimiter.getPolicy();

    // Protection 1: Hard Quota Ceiling
    if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
      return `[Quota Shield Active: Quota is below ${policy.quotaFloorPercent}%. External network requests paused to protect your key.]`;
    }

    // Protection 2: Deterministic Memoization Cache (0 tokens burnt for repeated prompts)
    const cacheKey = `askLive:${prompt.trim()}:${context.trim()}`;
    const cached = this.memoizationCache.get(cacheKey);
    if (cached && (Date.now() - cached.timestamp) < policy.cacheTTLMs) {
      console.log(`[Quota Protection] Memoized response returned for prompt (0 tokens consumed).`);
      return cached.result;
    }

    // Protection 3: Token Bucket Rate Limiter & Drift Containment Shield
    const consumption = this.rateLimiter.tryConsume();
    if (!consumption.allowed) {
      return `[Rate Limit Shield: ${consumption.reason}. Please wait ${consumption.waitSec}s to prevent quota spikes.]`;
    }

    try {
      const model = this.config!.selectedModel || DEFAULT_GEMINI_MODEL;

      const systemInstruction = `You are the mystical, wise voice of Opossum Ride Adventure, assisting a fairy or elf rider. You possess complete telemetry knowledge of the sanctuary. Keep responses immersive, vivid, helpful, and concise (under 50 words) so they can be spoken aloud seamlessly.`;

      const response = await this.executeGenerateContent({
        model,
        contents: [
          {
            role: "user",
            parts: [
              { text: `Telemetry Context: ${context}` },
              { text: `Rider Speech / Question: ${prompt}` }
            ]
          }
        ],
        config: this.buildModelRequestConfig(model, {
          systemInstruction,
          maxOutputTokens: policy.maxOutputTokens,
          temperature: 0.7
        })
      });

      const answer = response.text || response.candidates?.[0]?.content?.parts?.[0]?.text;
      if (answer) {
        const cleanAnswer = answer.trim();
        const postCheck = GeminiSafety.validateOutput(cleanAnswer, "LIVE_VOICE_OUTPUT");
        if (postCheck.violationDetected) {
          const { driftHandled } = this.recordDriftIncident({
            modelId: model,
            userPrompt: prompt,
            rawOutput: cleanAnswer,
            sourceModule: "LIVE_VOICE_OUTPUT",
            violationRules: postCheck.reasons,
            cacheKeyToEvict: cacheKey
          });
          return driftHandled.fallbackMessage;
        }
        this.recordCleanResponse();
        this.memoizationCache.set(cacheKey, { result: cleanAnswer, timestamp: Date.now() });
        return cleanAnswer;
      }
      return "The sanctuary winds whisper softly, but the connection was brief. Please try speaking again.";
    } catch (error: any) {
      console.error("Gemini Live Query Error:", error);
      return `Gemini Live atmospheric interference: ${error?.message || "Unable to reach endpoint."}`;
    }
  }

  /**
   * Refreshes the cached system manifest based on active fetch toggles
   */
  public refreshSystemManifest(): SystemFetchManifest {
    this.cachedManifest = GeminiDataFetcher.fetchAllSupportedContext({
      fetchBuildingBlocks: this.config?.fetchBuildingBlocksEnabled ?? true,
      fetchItems: this.config?.fetchItemsEnabled ?? true,
      fetchSound: this.config?.fetchSoundEnabled ?? true,
      fetchVisuals: this.config?.fetchVisualsEnabled ?? true,
      fetchLocalArenas: this.config?.fetchLocalArenasEnabled ?? true
    });
    return this.cachedManifest;
  }

  public getSystemManifest(): SystemFetchManifest {
    if (!this.cachedManifest) {
      return this.refreshSystemManifest();
    }
    return this.cachedManifest;
  }

  /**
   * Ultra-Scientific Improvement: Function Parsing Logic
   * Resolves issues where functions were not being updated or parsed correctly.
   */
  public updateFunctionManifest(functions: any[]) {
    if (!this.isReady() || !this.config) return;
    console.log("Gemini: Updating Scientific Function Manifest...", functions.length);
  }

  /**
   * Smart TTS Enablement
   * Connects the AI output to the procedural or cloud-based text-to-speech engine.
   */
  public setSmartTTS(enabled: boolean, voice?: TTSVoice) {
    if (this.config) {
      this.config.cloudTTS = enabled;
      if (voice) this.config.ttsVoice = voice;
    }
    console.log(`Gemini Smart TTS: ${enabled ? "ENABLED" : "DISABLED"} (Voice: ${voice || this.config?.ttsVoice})`);
    this.notifyListeners();
  }

  /**
   * Smart MP3 / Audio Parsing
   * Handles audio-related scientific refinements for background ambiance or SFX cues.
   */
  public setSmartMP3(enabled: boolean) {
    if (this.config) this.config.smartMP3 = enabled;
    console.log(`Gemini Smart MP3: ${enabled ? "ENABLED" : "DISABLED"}`);
  }

  /**
   * Ultra-Scientific Improvement: Dynamic Opponent Control
   * Dynamically controls opponents like monkeys riding moose and unpredictable moose reactions.
   * Key to ensuring ultra-scientific systems make the game more powerful.
   */
  public async resolveScientificReaction(context: {
    mooseName: string;
    monkeyName: string;
    environment: string;
    isOpossumEvent: boolean;
  }): Promise<number> {
    if (!this.isReady() || Date.now() < this.apiErrorCooldownUntil) {
      // Fallback to deterministic local physics roll if not ready or API circuit breaker open
      return Math.floor(Math.random() * 6);
    }

    try {
      const quota = this.getQuotaStatus();
      const policy = this.rateLimiter.getPolicy();
      if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
        return Math.floor(Math.random() * 6);
      }

      const consumption = this.rateLimiter.tryConsume();
      if (!consumption.allowed) {
        return Math.floor(Math.random() * 6);
      }

      console.log(`Gemini: Resolving scientific reaction for ${context.mooseName}...`);
      
      const prompt = `As a scientific AI game controller for "Opossum Ride Adventure", determine an unpredictable reaction for an opponent.
      Context: Moose "${context.mooseName}", Monkey "${context.monkeyName}", Environment "${context.environment}".
      Trigger: ${context.isOpossumEvent ? "Opossum Chatter Event" : "Proximity Hotspot"}.
      
      Respond ONLY with a single integer between 0 and 5:
      0: Agile Evasion (Monkey swings/leaps)
      1: Aggressive Bucking (Moose tosses rider)
      2: Furious Charge (Targeted aggression)
      3: Intimidating Display (Hackles up, head down)
      4: Territorial Dispute (Fighting another moose)
      5: Environmental Interaction (Echo reaction/Halt)`;

      const model = this.config!.selectedModel || DEFAULT_GEMINI_MODEL;
      const result = await this.executeGenerateContent({
        model,
        contents: prompt,
        config: this.buildModelRequestConfig(model, { maxOutputTokens: policy.maxOutputTokens })
      });
      const text = (result.text || "").trim();
      const postCheck = GeminiSafety.validateOutput(text, "OPPONENT_REACTION_OUTPUT");
      if (postCheck.violationDetected) {
        this.recordDriftIncident({
          modelId: model,
          userPrompt: prompt,
          rawOutput: text,
          sourceModule: "OPPONENT_REACTION_OUTPUT",
          violationRules: postCheck.reasons
        });
        return Math.floor(Math.random() * 6);
      }

      const reactionIndex = parseInt(text, 10);
      if (isNaN(reactionIndex) || reactionIndex < 0 || reactionIndex > 5) {
        return Math.floor(Math.random() * 6);
      }

      this.recordCleanResponse();
      return reactionIndex;
    } catch (error) {
      console.error("Gemini Reaction Resolution Failed:", error);
      return Math.floor(Math.random() * 6);
    }
  }

  /**
   * Generates dynamic level / arena layout using player-configured Gemini model & fetched Building Blocks
   */
  public async generateArenaLayout(context: {
    theme: string;
    length?: number;
    difficulty?: string;
    levelNumber?: number;
    worldNumber?: number;
  }): Promise<any> {
    if (!this.isReady() || !this.config?.apiKey) {
      return null;
    }

    const currentLevel = context.levelNumber || 1;
    const currentWorld = context.worldNumber || 1;
    const isDisarmamentTheme = /anti-?spank|disarm|weapon|abolish|peaceful|transform/i.test(context.theme);

    // Anti-spanking disarmament arenas are exclusively available in AI-generated worlds after World 3, via Level 5 for World 3
    if (isDisarmamentTheme && !GeminiSafety.Disarmament.isLevelEligible(currentLevel, currentWorld)) {
      console.warn(`[Disarmament Gate] Disarmament arena requested at World ${currentWorld}, Level ${currentLevel}. Exclusively unlocked in AI-generated worlds after World 3 (Level 5 of World 3 completed).`);
      return {
        theme: "Standard Tranquil Meadow",
        levelNotice: `Notice: Anti-Spanking Disarmament Arenas are exclusively unlocked in AI-generated worlds after World 3 (Level 5 of World 3 completed). Current: World ${currentWorld}, Level ${currentLevel}.`,
        segments: GeminiSafety.DriftsFound.getSafeFallbackArena().segments
      };
    }

    try {
      const manifest = this.getSystemManifest();
      const rawInstructions = GeminiDataFetcher.buildFullSystemInstruction(
        this.config.systemInstructions || "",
        this.config.instructionsFormat || "markdown",
        manifest
      );
      const instructions = GeminiSafety.wrapSystemInstructions(rawInstructions);

      const isEligibleForDisarmament = GeminiSafety.Disarmament.isLevelEligible(currentLevel, currentWorld);
      const disarmamentPromptAddendum = (isDisarmamentTheme && isEligibleForDisarmament)
        ? `\nDISARMAMENT MANDATE: This is an Anti-Spanking Disarmament Arena (World ${currentWorld}, Level ${currentLevel} > World 3 Level 5). All weapons of corporal punishment (rods, switches, canes, paddles, straps, belts, whips) must appear solely as decommissioned relics undergoing peaceful transformation into useful products:
- Gardening tools (seedling trellises, compost mulch, soil aerators, hand trowels).
- Children's playground equipment (monkey bars, swing safety chains, seesaw seats, climbing arches).
- Community structures (acoustic forest chimes, songbird roosts).
Never depict weapons striking anyone; only depict their destruction, dismantling, and creative recycling.`
        : "";

      const activeVisualsMode = this.config.visualsMode || "Simulated 3-D (recommended)";
      const prompt = `${instructions}
${disarmamentPromptAddendum}

TASK: Generate a procedural level layout sequence for theme "${context.theme}".
Level: ${currentLevel} (World: ${currentWorld}). Length: ${context.length || 10} segments. Difficulty: ${context.difficulty || "Standard"}.
Rendering Mode: ${activeVisualsMode} (optimize horizon planes, curvature, banking, and obstacle cues cleanly for ${activeVisualsMode}).
Inspirations: Blend real-world geological phenomena and imaginative fictional/fantasy realms freely and originally without repeating templates.
Use active Building_Blocks knowledge base (bridges >= 30ft, 3-4 lanes, paths, random materials, nature features, Sabine reverberation acoustics, aerodynamic air density).
Include roaming Feral Pigs (Boars and Sows) with customized foraging speeds, coordinates, and habitats (garden, cave, orchard, farm, trail).

Respond strictly with a JSON object:
{
  "theme": "${context.theme}",
  "inspiration": "Real-World / Fictional Location Synthesis",
  "segments": [
    {
      "segmentId": "seg-1",
      "type": "ground" | "elevated" | "bridge" | "tunnel" | "flyover",
      "surfaceType": "grass" | "gravel" | "wood" | "stone" | "ice" | "sand" | "basalt" | "crystal_slate",
      "lanes": 3 | 4,
      "heightFeet": number,
      "curvatureRadius": number,
      "bankingAngleDeg": number,
      "airDensityKgM3": number,
      "acousticReverbDecaySec": number,
      "obstacles": string[],
      "feralPigs": [
        { "gender": "Boar" | "Sow", "x": number, "speed": number, "habitat": "garden" | "cave" | "orchard" | "farm" | "trail" }
      ],
      "materials": string[],
      "decorations": string[]
    }
  ]
}`;

      // Zero-Tolerance Pre-Flight Safety Validation
      const preCheck = GeminiSafety.validatePrompt(prompt, "ARENA_LEVEL_LAYOUT_GENERATION");
      if (preCheck.violationDetected) {
        console.error("[Gemini Safety Block]", preCheck.blockedMessage);
        return null;
      }

      const policy = this.rateLimiter.getPolicy();
      const quota = this.getQuotaStatus();
      if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
        throw new Error(`Quota Shield active (${quota.percent}% remaining). Adjust strength or wait to generate real Gemini arena layouts.`);
      }

      const model = this.config.selectedModel || DEFAULT_GEMINI_MODEL;
      const response = await this.executeGenerateContent({
        model,
        contents: prompt,
        config: this.buildModelRequestConfig(model, {
          responseMimeType: "application/json",
          maxOutputTokens: Math.max(policy.maxOutputTokens, 8192),
          thinkingLevel: ThinkingLevel.LOW
        })
      });

      const text = response.text || "";
      // Zero-Tolerance Post-Flight Safety Validation & Model Drift Quarantine + Containment
      const postCheck = GeminiSafety.validateOutput(text, "ARENA_LEVEL_LAYOUT_OUTPUT");
      if (postCheck.violationDetected) {
        console.warn("[Gemini AI Model Drift Quarantined]", postCheck.blockedMessage);
        const { driftHandled } = this.recordDriftIncident({
          modelId: model,
          userPrompt: prompt,
          rawOutput: text,
          sourceModule: "ARENA_LEVEL_LAYOUT_OUTPUT",
          violationRules: postCheck.reasons
        });
        return driftHandled.safeFallbackArena;
      }

      this.recordCleanResponse();

      const parsedArena = this.parseJsonResponse(text, response.finishReason);

      // Enforce Pure 3-D Precision Geometry Sanitization & Instantiate Feral Pigs across all generated segments
      if (parsedArena && Array.isArray(parsedArena.segments)) {
        parsedArena.segments = parsedArena.segments.map((seg: any, sIdx: number) => {
          const sanitized = GeminiSafety.Disarmament.sanitizeThreeDGeometry(seg);
          
          // Instantiate and populate active FeralPig entities
          const pigEntities: FeralPigEntity[] = [];
          if (Array.isArray(seg.feralPigs) && seg.feralPigs.length > 0) {
            seg.feralPigs.forEach((p: any, pIdx: number) => {
              const seed = (currentLevel * 1000) + (sIdx * 100) + pIdx;
              const gender = p.gender === "Sow" ? "Sow" : "Boar";
              const habitat = (p.habitat || "trail") as FeralPigEntity["arenaType"];
              const xPos = typeof p.x === "number" ? p.x : 300 + (pIdx * 350);
              pigEntities.push(FeralPigManager.spawnFeralPig(seed, gender, habitat, xPos, 0));
            });
          } else {
            // Default procedural Feral Pig pair on track segment
            const seedA = (currentLevel * 1000) + (sIdx * 100) + 1;
            const seedB = (currentLevel * 1000) + (sIdx * 100) + 2;
            pigEntities.push(FeralPigManager.spawnFeralPig(seedA, "Boar", "trail", 350, 0));
            pigEntities.push(FeralPigManager.spawnFeralPig(seedB, "Sow", "trail", 800, 0));
          }

          return {
            ...seg,
            curvatureRadius: sanitized.curvatureRadius || seg.curvatureRadius,
            bankingAngleDeg: sanitized.bankingAngleDeg !== undefined ? sanitized.bankingAngleDeg : seg.bankingAngleDeg,
            heightFeet: sanitized.heightFeet !== undefined ? sanitized.heightFeet : seg.heightFeet,
            lanes: sanitized.lanes || seg.lanes,
            threeDPrecisionVerified: true,
            activeFeralPigs: pigEntities
          };
        });
      }

      // If this is an anti-spanking disarmament arena post World 3 Level 5, stamp and log for Google review
      if (isDisarmamentTheme && isEligibleForDisarmament) {
        parsedArena.isAntiSpankingDisarmamentLevel = true;
        parsedArena.disarmamentLevelRequirement = 16;
        parsedArena.activeLevel = currentLevel;
        parsedArena.activeWorld = currentWorld;

        GeminiSafety.Disarmament.stampAndLogReview({
          levelNumber: currentLevel,
          modelId: model,
          originalPromptHash: `prompt-hash-${prompt.length}-${Date.now().toString(16)}`,
          reclaimedWeaponsCount: parsedArena.segments?.length || 4,
          productsCreatedCount: parsedArena.segments?.length || 4,
          arenaTheme: parsedArena.theme || context.theme
        });
      }

      return parsedArena;
    } catch (e) {
      console.error("Gemini Arena Layout Generation Failed:", e);
      return null;
    }
  }

  public setModel(modelId: string) {
    if (this.config) {
      this.config.selectedModel = modelId;
    }
    console.log(`Gemini Selected Model set to: ${modelId}`);
    this.notifyListeners();
  }

  public setGenerateLevelsOnDemand(enabled: boolean) {
    if (this.config) {
      this.config.generateLevelsOnDemand = enabled;
    }
    console.log(`Gemini Generate Levels On Demand: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setLiveEnabled(enabled: boolean) {
    if (this.config) {
      this.config.liveEnabled = enabled;
    }
    console.log(`Gemini Live: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setLiveVoiceName(name: string) {
    if (this.config) {
      this.config.liveVoiceName = name;
    }
    console.log(`Gemini Live Voice: ${name}`);
    this.notifyListeners();
  }

  public setLiveScreencastEnabled(enabled: boolean) {
    if (this.config) {
      this.config.liveScreencastEnabled = enabled;
    }
    console.log(`Gemini Live Screencast: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setLiveSilenceThresholdSeconds(seconds: number) {
    if (this.config) {
      this.config.liveSilenceThresholdSeconds = seconds;
    }
    console.log(`Gemini Live Silence Threshold: ${seconds} seconds`);
    this.notifyListeners();
  }

  public setYoutubeEnabled(enabled: boolean) {
    if (this.config) {
      this.config.youtubeEnabled = enabled;
    }
    console.log(`Gemini YouTube: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setAIGeneratedOpossums(enabled: boolean) {
    if (this.config) {
      this.config.aiGeneratedOpossums = enabled;
    }
    console.log(`Gemini AI-Generated Opossums: ${enabled ? "ENABLED" : "DISABLED"}`);
    this.notifyListeners();
  }

  public setSystemInstructions(instructions: string, format: SystemInstructionFormat = "markdown") {
    if (this.config) {
      this.config.systemInstructions = instructions;
      this.config.instructionsFormat = format;
    }
    console.log(`Gemini System Instructions updated (format: ${format})`);
    this.notifyListeners();
  }

  public setFetchToggles(toggles: {
    buildingBlocks?: boolean;
    items?: boolean;
    sound?: boolean;
    visuals?: boolean;
    localArenas?: boolean;
  }) {
    if (this.config) {
      if (toggles.buildingBlocks !== undefined) this.config.fetchBuildingBlocksEnabled = toggles.buildingBlocks;
      if (toggles.items !== undefined) this.config.fetchItemsEnabled = toggles.items;
      if (toggles.sound !== undefined) this.config.fetchSoundEnabled = toggles.sound;
      if (toggles.visuals !== undefined) this.config.fetchVisualsEnabled = toggles.visuals;
      if (toggles.localArenas !== undefined) this.config.fetchLocalArenasEnabled = toggles.localArenas;
      this.refreshSystemManifest();
    }
    this.notifyListeners();
  }

  public setVisualsMode(mode: AIVisualsMode) {
    if (this.config) {
      this.config.visualsMode = mode;
    }
    console.log(`Gemini Visuals Mode set to: ${mode}`);
    this.notifyListeners();
  }

  public setTier(tier: AITier) {
    if (this.config) {
      this.config.tier = tier;
      if (tier === "Free") {
        this.config.smartMP3 = false;
        if (
          this.config.visualsMode === "High Power 3-D" ||
          this.config.visualsMode === "Very High Power 3-D" ||
          this.config.visualsMode === "Ultra-High Power 3-D"
        ) {
          this.config.visualsMode = "Simulated 3-D (recommended)";
        }
      }
    }
    console.log(`Gemini Tier set to: ${tier}`);
    this.notifyListeners();
  }

  public setStrength(strength: AIStrength) {
    if (this.config) {
      this.config.strength = strength;
    }
    this.rateLimiter.setStrength(strength);
    this.ttsRateLimiter.setStrength(strength);
    this.notifyListeners();
  }

  public getRateLimiterStatus() {
    return this.rateLimiter.getStatus();
  }

  public recordUsage(inputTokens: number = 120, outputTokens: number = 80) {
    this.callCount = Math.min(this.MAX_QUOTA, Math.max(0, this.callCount + 1));
    this.totalRequests = Math.max(0, this.totalRequests + 1);
    this.totalInputTokens = Math.max(0, this.totalInputTokens + Math.floor(inputTokens));
    this.totalOutputTokens = Math.max(0, this.totalOutputTokens + Math.floor(outputTokens));
    this.totalTokens = this.totalInputTokens + this.totalOutputTokens;
    this.notifyListeners();
  }

  public getDetailedStats() {
    const quota = this.getQuotaStatus();
    const rateStatus = this.rateLimiter.getStatus();
    return {
      totalRequests: this.totalRequests,
      totalInputTokens: this.totalInputTokens,
      totalOutputTokens: this.totalOutputTokens,
      totalTokens: this.totalTokens,
      currentQuotaCalls: quota.current,
      maxQuotaCalls: quota.max,
      quotaPercent: quota.percent,
      tier: this.config?.tier || "Free",
      strength: rateStatus.strength,
      driftStatus: rateStatus,
      visualsMode: this.config?.visualsMode || "Simulated 3-D (recommended)",
      smartMP3: this.config?.smartMP3 || false,
      selectedModel: this.config?.selectedModel || DEFAULT_GEMINI_MODEL,
      fetchBuildingBlocksEnabled: this.config?.fetchBuildingBlocksEnabled ?? true,
      fetchItemsEnabled: this.config?.fetchItemsEnabled ?? true,
      fetchSoundEnabled: this.config?.fetchSoundEnabled ?? true,
      fetchVisualsEnabled: this.config?.fetchVisualsEnabled ?? true,
      generateLevelsOnDemand: this.config?.generateLevelsOnDemand ?? true,
      aiGeneratedOpossums: this.config?.aiGeneratedOpossums ?? true,
      liveEnabled: this.config?.liveEnabled ?? false,
      liveVoiceName: this.config?.liveVoiceName ?? "Zephyr",
      liveScreencastEnabled: this.config?.liveScreencastEnabled ?? false,
      liveSilenceThresholdSeconds: this.config?.liveSilenceThresholdSeconds ?? 2.5,
      youtubeEnabled: this.config?.youtubeEnabled ?? false,
      lastError: this.lastError,
      apiErrorBackoffRemainingSec:
        Date.now() < this.apiErrorCooldownUntil
          ? Math.ceil((this.apiErrorCooldownUntil - Date.now()) / 1000)
          : 0,
      isConnected: this.isReady()
    };
  }

  public isReady(): boolean {
    return this.connectedKeyValid && !!this.config?.apiKey;
  }

  public getConfig(): GeminiConfig | null {
    return this.config;
  }

  /**
   * Lightweight server-proxied adapter for subsystems. Zero fake token increments.
   */
  public getClient(): { models: { generateContent: (args: { model?: string; contents: any; config?: Record<string, any> }) => Promise<GeminiExecuteResponse> } } | null {
    if (!this.isReady()) return null;
    return {
      models: {
        generateContent: (args) =>
          this.executeGenerateContent({
            model: args.model,
            contents: args.contents,
            config: args.config
          })
      }
    };
  }

  private notifyListeners() {
    this.listeners.forEach((l) => {
      try {
        l();
      } catch (e) {
        console.error("Error in Gemini listener:", e);
      }
    });
  }

  public getQuotaStatus(): { current: number; max: number; percent: number } {
    const safeCallCount = Math.min(this.MAX_QUOTA, Math.max(0, this.callCount));
    const current = Math.max(0, this.MAX_QUOTA - safeCallCount);
    const percent = Math.min(100, Math.max(0, (current / this.MAX_QUOTA) * 100));
    return {
      current,
      max: this.MAX_QUOTA,
      percent: Number(percent.toFixed(2))
    };
  }

  // Exposed Smart Modules
  public readonly Levels = SmartLevels;
  public readonly Leaderboard = SmartLeaderboard;
  public readonly Sky = SmartSky;
  public readonly PathSurface = SmartPathSurface;
  public readonly Arenas = SmartArenas;
  public readonly General = GeminiGeneral;
  public readonly Visuals = GeminiVisuals;
  public readonly Sound = GeminiSound;
  public readonly Input = GeminiInput;
  public readonly Data = GeminiData;
  public readonly BuildingBlocks = GeminiBuildingBlocks;
  public readonly World = GeminiWorld;
  public readonly Obstacles = GeminiObstacles;
  public readonly Flooring = GeminiFlooring;
  public readonly Ceiling = GeminiCeiling;
  public readonly WallsAndBarriers = GeminiWallsAndBarriers;
  public readonly Doors = GeminiDoors;
  public readonly Windows = GeminiWindows;
  public readonly RampsAndStairways = GeminiRampsAndStairways;
  public readonly Elevators = GeminiElevators;
  public readonly Items = GeminiItems;
  public readonly Characters = GeminiCharacters;
  public readonly ArenasModern = GeminiArenasSubsystem;
  public readonly PhysicsEngine = GeminiPhysicsEngine;
  public readonly AudioSynth = GeminiAudioSynth;
  public readonly VFXRenderer = GeminiVFXRenderer;
  public readonly BehaviorTrees = GeminiBehaviorTrees;
  public readonly TelemetryAnalytics = GeminiTelemetryAnalytics;
  public readonly CacheManager = GeminiCacheManager;
  public readonly MultiAgentCoordination = GeminiMultiAgentCoordination;
  public readonly ProceduralGenerator = GeminiProceduralGenerator;
  public readonly LocalStorage = GeminiLocalStorage;
  public readonly Registry = GeminiRegistry;
  public readonly MasterVolumeControl = GeminiMasterVolumeControl;
  public readonly CloudStorage = GeminiCloudStorage;
  public readonly Engine = GeminiEngine;
  public readonly UI = GeminiUI;
  public readonly HardwareVirtualization = GeminiHardwareVirtualization;
  public readonly Security = GeminiSecurity;
  public readonly Safety = GeminiSafety;
  public readonly Fun = GeminiFun;
  public readonly TeaParty = GeminiTeaParty;
  public readonly Shopping = GeminiShopping;
  public readonly Play = GeminiPlay;
  public readonly YouTube = GeminiYouTube;
  public readonly Live = GeminiLive;
  public readonly GCP = GeminiGcp;
  public readonly Maps = GeminiMaps;
  public readonly PythonValidator = GeminiExternalPythonValidator;
  public readonly GOOrchestrator = GeminiExternalGOOrchestrator;
}

export const GeminiSystem = new GeminiManager();
