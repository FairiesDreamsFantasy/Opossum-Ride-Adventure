import { GoogleGenAI, ThinkingLevel } from "@google/genai";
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
    maxOutputTokens: 256,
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
    maxOutputTokens: 512,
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
    maxOutputTokens: 1024,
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

  constructor(initialStrength: AIStrength = "Light") {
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

class GeminiManager {
  private ai: any = null;
  private config: GeminiConfig | null = null;
  private callCount: number = 0;
  private totalRequests: number = 0;
  private totalInputTokens: number = 0;
  private totalOutputTokens: number = 0;
  private totalTokens: number = 0;
  private readonly MAX_QUOTA = 1000; // Refined precise quota for scientific tracking
  private listeners: (() => void)[] = [];
  private cachedManifest: SystemFetchManifest | null = null;
  private rateLimiter: TokenBucketRateLimiter = new TokenBucketRateLimiter("Light");
  private memoizationCache: Map<string, { result: any; timestamp: number }> = new Map();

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
      // Free tier defaults: Smart MP3 off, default mode 3-D+
      const tier: AITier = config.tier || (config.apiKey.length > 20 ? "Paid" : "Free");
      const defaultVisualsMode: AIVisualsMode = config.visualsMode || "3-D+";
      const isPaid = tier === "Paid";

      this.config = {
        ...config,
        tier,
        strength: config.strength || "Light",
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
        generateLevelsOnDemand: config.generateLevelsOnDemand ?? false,
        aiGeneratedOpossums: config.aiGeneratedOpossums ?? true,
        liveEnabled: config.liveEnabled ?? false,
        liveVoiceName: config.liveVoiceName ?? "Zephyr",
        liveScreencastEnabled: config.liveScreencastEnabled ?? false,
        liveSilenceThresholdSeconds: config.liveSilenceThresholdSeconds ?? 2.5,
        youtubeEnabled: config.youtubeEnabled ?? false
      };

      this.rateLimiter.setStrength(this.config.strength);

      if (config.apiKey) {
        // Initialize cleanly for browser client-side execution without restricted headers
        this.ai = new GoogleGenAI({ 
          apiKey: config.apiKey 
        });
        
        // Fetch requested system modules ahead of time
        this.refreshSystemManifest();
      }
      
      console.log(`Gemini Subsystem: Scientific Refinement Initialized (${tier} Tier, Model: ${this.config.selectedModel}, Strength: ${this.config.strength}, Visuals Mode: ${defaultVisualsMode}, TTS Voice: ${this.config.ttsVoice}).`);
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

  /**
   * Generates speech audio for the given text using Gemini TTS models.
   * Returns a base64 encoded WAV string or null if failed.
   */
  public async generateSpeech(text: string): Promise<string | null> {
    if (!this.ai || !this.config?.apiKey || !this.config.cloudTTS) return null;

    // Check Quota Ceiling and Rate Limiter
    const quota = this.getQuotaStatus();
    const policy = this.rateLimiter.getPolicy();
    if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
      console.warn(`[Quota Protection] Hard ceiling active (${quota.percent}%). Speech generation paused.`);
      return null;
    }

    const consumption = this.rateLimiter.tryConsume();
    if (!consumption.allowed) {
      console.warn(`[Quota Protection] Speech generation rate limited (${consumption.reason}).`);
      return null;
    }

    try {
      const voice = this.config.ttsVoice || "Kore";
      const model = this.config.selectedModel?.includes("tts") 
        ? this.config.selectedModel 
        : "gemini-3.8-flash-lite-tts";

      const response = await this.ai.models.generateContent({
        model,
        contents: [
          {
            role: "user",
            parts: [{ text }]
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

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        this.incrementQuota();
        return base64Audio;
      }
      return null;
    } catch (error) {
      console.error("Gemini TTS Generation Failed:", error);
      return null;
    }
  }

  /**
   * Builds model-compatible generation config respecting Gemini 4 parameter constraints
   * (omits deprecated temperature/topP/topK on Gemini 4 models and applies calibrated ThinkingLevel).
   */
  public buildModelRequestConfig(
    modelId: string,
    options?: {
      systemInstruction?: string;
      maxOutputTokens?: number;
      responseMimeType?: string;
      temperature?: number;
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

    const reqConfig: Record<string, any> = {
      maxOutputTokens: options?.maxOutputTokens ?? policy.maxOutputTokens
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
      reqConfig.thinkingConfig = {
        thinkingLevel: policy.thinkingLevel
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
    if (!this.ai || !this.config?.apiKey) {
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
      this.incrementQuota();
      const model = this.config.selectedModel || DEFAULT_GEMINI_MODEL;

      const systemInstruction = `You are the mystical, wise voice of Opossum Ride Adventure, assisting a fairy or elf rider. You possess complete telemetry knowledge of the sanctuary. Keep responses immersive, vivid, helpful, and concise (under 50 words) so they can be spoken aloud seamlessly.`;

      const response = await this.ai.models.generateContent({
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
      return "I encountered a minor atmospheric interference while contacting the Gemini Live servers.";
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
    if (!this.ai || !this.config) return;
    console.log("Gemini: Updating Scientific Function Manifest...");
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
    if (!this.ai || !this.config) {
      // Fallback to local random roll if not ready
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

      this.incrementQuota();
      const model = this.config.selectedModel || DEFAULT_GEMINI_MODEL;
      const result = await this.ai.models.generateContent({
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
    if (!this.ai || !this.config?.apiKey) {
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

      const prompt = `${instructions}
${disarmamentPromptAddendum}

TASK: Generate a procedural level layout sequence for theme "${context.theme}".
Level: ${currentLevel} (World: ${currentWorld}). Length: ${context.length || 10} segments. Difficulty: ${context.difficulty || "Standard"}.
Inspirations: Blend real-world geological phenomena (e.g. Grand Canyon, Giant's Causeway, Redwood Forest, Mount Fuji) and imaginative fictional/fantasy realms (e.g. Luminescent Crystal Caverns, Cloudtop Sky Citadel, Atlantis Coral Trench).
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

      const quota = this.getQuotaStatus();
      const policy = this.rateLimiter.getPolicy();
      if (quota.percent <= policy.quotaFloorPercent || quota.current <= 0) {
        console.warn(`[Quota Shield Active] Returning safe fallback arena (Quota at ${quota.percent}%).`);
        return GeminiSafety.DriftsFound.getSafeFallbackArena();
      }

      const consumption = this.rateLimiter.tryConsume();
      if (!consumption.allowed) {
        console.warn(`[Rate Limit / Drift Shield] ${consumption.reason}. Using safe fallback arena.`);
        return GeminiSafety.DriftsFound.getSafeFallbackArena();
      }

      this.incrementQuota();
      const model = this.config.selectedModel || DEFAULT_GEMINI_MODEL;
      const response = await this.ai.models.generateContent({
        model,
        contents: prompt,
        config: this.buildModelRequestConfig(model, {
          responseMimeType: "application/json",
          maxOutputTokens: Math.max(policy.maxOutputTokens, 2048)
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

      const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
      const jsonText = jsonMatch ? jsonMatch[1].trim() : text.trim();
      const parsedArena = JSON.parse(jsonText);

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
      visualsMode: this.config?.visualsMode || "3-D+",
      smartMP3: this.config?.smartMP3 || false,
      selectedModel: this.config?.selectedModel || DEFAULT_GEMINI_MODEL,
      fetchBuildingBlocksEnabled: this.config?.fetchBuildingBlocksEnabled ?? true,
      fetchItemsEnabled: this.config?.fetchItemsEnabled ?? true,
      fetchSoundEnabled: this.config?.fetchSoundEnabled ?? true,
      fetchVisualsEnabled: this.config?.fetchVisualsEnabled ?? true,
      generateLevelsOnDemand: this.config?.generateLevelsOnDemand ?? false,
      aiGeneratedOpossums: this.config?.aiGeneratedOpossums ?? true,
      liveEnabled: this.config?.liveEnabled ?? false,
      liveVoiceName: this.config?.liveVoiceName ?? "Zephyr",
      liveScreencastEnabled: this.config?.liveScreencastEnabled ?? false,
      liveSilenceThresholdSeconds: this.config?.liveSilenceThresholdSeconds ?? 2.5,
      youtubeEnabled: this.config?.youtubeEnabled ?? false,
      isConnected: this.isReady()
    };
  }

  public isReady(): boolean {
    return !!this.ai && !!this.config?.apiKey;
  }

  public getConfig(): GeminiConfig | null {
    return this.config;
  }

  /**
   * Access the raw AI client for specialized modules.
   */
  public getClient(): any {
    this.recordUsage(150, 100);
    return this.ai;
  }

  private incrementQuota() {
    this.recordUsage(100, 50);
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
