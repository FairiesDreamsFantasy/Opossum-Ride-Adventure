/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Scientific Per-Key Gemini RUsage & Rate-Limit Telemetry Engine
 *
 * Zero-placebo guarantees:
 * 1. Strict per-API-key isolation via non-reversible 64-bit FNV-1a dual-lane fingerprinting.
 *    Raw API keys are NEVER persisted to localStorage.
 * 2. Model- and tier-calibrated RPM / TPM / RPD reference ceilings with automatic
 *    self-calibration whenever Google returns an explicit quotaLimitValue in HTTP 429 details.
 * 3. Exact rolling 60-second window (RPM & TPM) plus America/Los_Angeles Pacific-midnight
 *    daily window (RPD) matching Google AI Studio's quota reset boundary.
 * 4. Strict separation of verified API usageMetadata (prompt / output / thinking tokens)
 *    from heuristic character-based fallback estimates.
 * 5. Authoritative upstream HTTP 429 (RPM / TPM / RPD / LIMIT_ZERO) and 401/403 auth signals
 *    that override local optimism immediately.
 */

import { AITier } from "./Defaults";

export type QuotaDimension = "RPM" | "TPM" | "RPD" | "LIMIT_ZERO" | "UNKNOWN";

export type QuotaHealthStatus =
  | "idle"
  | "healthy"
  | "rpm_throttled"
  | "tpm_throttled"
  | "rpd_exhausted"
  | "limit_zero"
  | "auth_error";

export interface QuotaDiagnosticPayload {
  dimension: QuotaDimension;
  retryAfterSec?: number;
  quotaLimitValue?: number;
  quotaMetric?: string;
  quotaId?: string;
  model?: string;
}

export interface StructuredUsageRecord {
  modelUsed: string;
  promptTokens: number;
  outputTokens: number;
  thoughtsTokens: number;
  totalTokens: number;
  isVerifiedMetadata: boolean;
  latencyMs: number;
  attemptsUsed: number;
}

export interface ModelRateLimits {
  rpm: number;
  tpm: number;
  rpd: number;
}

export interface ModelQuotaCalibration {
  free: ModelRateLimits;
  paid: ModelRateLimits;
}

/**
 * Reference Gemini Developer API ceilings per model & tier.
 * Free-tier paid-only models explicitly report 0/0/0 to reflect Google's limit: 0 allocation.
 * Any live 429 quotaLimitValue reported by Google automatically overrides these reference ceilings
 * for the active API key & model.
 */
export const MODEL_QUOTA_PROFILES: Record<string, ModelQuotaCalibration> = {
  "gemini-4-hydrogen": {
    free: { rpm: 10, tpm: 250000, rpd: 250 },
    paid: { rpm: 1000, tpm: 2000000, rpd: 10000 }
  },
  "gemini-helium": {
    free: { rpm: 10, tpm: 250000, rpd: 250 },
    paid: { rpm: 1000, tpm: 2000000, rpd: 10000 }
  },
  "gemini-3.5-flash-lite": {
    free: { rpm: 15, tpm: 250000, rpd: 1000 },
    paid: { rpm: 4000, tpm: 4000000, rpd: 50000 }
  },
  "gemini-3.8-flash-lite-tts": {
    free: { rpm: 3, tpm: 10000, rpd: 15 },
    paid: { rpm: 150, tpm: 1000000, rpd: 5000 }
  },
  "gemini-3.8-flash-tts": {
    free: { rpm: 3, tpm: 10000, rpd: 15 },
    paid: { rpm: 150, tpm: 1000000, rpd: 5000 }
  },
  "gemini-4-live": {
    free: { rpm: 5, tpm: 250000, rpd: 100 },
    paid: { rpm: 500, tpm: 2000000, rpd: 10000 }
  },
  "gemini-4-live-translate": {
    free: { rpm: 5, tpm: 250000, rpd: 100 },
    paid: { rpm: 500, tpm: 2000000, rpd: 10000 }
  },
  "gemini-4-neon": {
    free: { rpm: 0, tpm: 0, rpd: 0 },
    paid: { rpm: 300, tpm: 2000000, rpd: 5000 }
  },
  "gemini-4-argon": {
    free: { rpm: 0, tpm: 0, rpd: 0 },
    paid: { rpm: 300, tpm: 2000000, rpd: 5000 }
  },
  "gemini-4-carbon": {
    free: { rpm: 0, tpm: 0, rpd: 0 },
    paid: { rpm: 150, tpm: 2000000, rpd: 2000 }
  },
  "gemini-3.1-flash-lite-image": {
    free: { rpm: 0, tpm: 0, rpd: 0 },
    paid: { rpm: 20, tpm: 500000, rpd: 1000 }
  },
  "gemini-nano-banana-3": {
    free: { rpm: 0, tpm: 0, rpd: 0 },
    paid: { rpm: 10, tpm: 500000, rpd: 250 }
  },
  "gemini-3.1-pro-preview": {
    free: { rpm: 0, tpm: 0, rpd: 0 },
    paid: { rpm: 150, tpm: 2000000, rpd: 1000 }
  }
};

const DEFAULT_FALLBACK_PROFILE: ModelQuotaCalibration = {
  free: { rpm: 10, tpm: 250000, rpd: 250 },
  paid: { rpm: 500, tpm: 2000000, rpd: 10000 }
};

export interface WindowMetricSnapshot {
  used: number;
  limit: number;
  remaining: number;
  percent: number;
  isServerCalibrated: boolean;
}

export interface KeyLastCallTelemetry {
  timestamp: number;
  modelUsed: string;
  promptTokens: number;
  outputTokens: number;
  thoughtsTokens: number;
  totalTokens: number;
  isVerifiedMetadata: boolean;
  latencyMs: number;
  attemptsUsed: number;
}

export interface PersistedKeyTelemetry {
  keyId: string;
  keyBadge: string;
  pacificDate: string;
  dailyRequests: number;
  dailyByModel: Record<string, number>;
  recentEvents: { ts: number; tokens: number; modelId: string }[];
  totalRequests: number;
  verifiedCalls: number;
  estimatedCalls: number;
  upstreamAttempts: number;
  failedRequests: number;
  rateLimitedCount: number;
  promptTokens: number;
  outputTokens: number;
  thoughtsTokens: number;
  totalTokens: number;
  estimatedTokens: number;
  calibratedOverrides: Record<string, Partial<ModelRateLimits>>;
  upstreamState: {
    status: QuotaHealthStatus;
    retryUntilMs: number;
    pacificExhaustedDate: string | null;
    dimension: QuotaDimension | null;
    quotaMetric: string | null;
    quotaLimitValue: number | null;
    lastHttpStatus: number | null;
    message: string | null;
    model: string | null;
    updatedAt: number;
  };
  lastCall: KeyLastCallTelemetry | null;
}

export interface QuotaStatusSnapshot {
  current: number;
  max: number;
  percent: number;
  healthStatus: QuotaHealthStatus;
  healthLabel: string;
  limitingFactor: "RPD" | "RPM" | "TPM" | "SERVER_429_RPM" | "SERVER_429_TPM" | "SERVER_429_RPD" | "LIMIT_ZERO" | "AUTH_ERROR" | "NO_KEY";
  retryAfterSec: number;
  rpm: WindowMetricSnapshot;
  tpm: WindowMetricSnapshot;
  rpd: WindowMetricSnapshot;
  nextMinuteWindowRecoverySec: number;
  pacificDate: string;
  keyId: string | null;
  keyBadge: string;
  isServerCalibrated: boolean;
  lastDiagnosticMessage: string | null;
  quotaMetric: string | null;
}

const STORAGE_PREFIX = "ora_gemini_rusage_v2_";
const ROLLING_WINDOW_MS = 60_000;
const MAX_RECENT_EVENTS = 500;

/**
 * Deterministic non-reversible 64-bit dual-lane FNV-1a + avalanche fingerprint.
 * Produces an isolated storage key without ever storing raw API key material.
 */
export function computeApiKeyFingerprint(rawKey: string): { keyId: string; keyBadge: string } {
  const clean = (rawKey || "").trim();
  if (!clean) {
    return { keyId: "", keyBadge: "NO-KEY" };
  }

  let h1 = 0x811c9dc5 >>> 0;
  let h2 = 0x01000193 >>> 0;
  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 ^= (ch + ((i + 1) * 31)) & 0xff;
    h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
  }

  // Final avalanche mix
  h1 ^= h1 >>> 16;
  h1 = Math.imul(h1, 0x7feb352d) >>> 0;
  h1 ^= h1 >>> 15;
  h2 ^= h2 >>> 13;
  h2 = Math.imul(h2, 0xc2b2ae35) >>> 0;
  h2 ^= h2 >>> 16;

  const hex = `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`;
  return {
    keyId: `k_${hex}`,
    keyBadge: `#${hex.slice(0, 8).toUpperCase()}`
  };
}

/**
 * Returns current calendar date in America/Los_Angeles (YYYY-MM-DD),
 * matching Google AI Studio's midnight Pacific RPD quota reset boundary.
 */
export function getPacificDateKey(nowMs: number = Date.now()): string {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Los_Angeles",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date(nowMs));
    const y = parts.find((p) => p.type === "year")?.value;
    const m = parts.find((p) => p.type === "month")?.value;
    const d = parts.find((p) => p.type === "day")?.value;
    if (y && m && d) {
      return `${y}-${m}-${d}`;
    }
  } catch {
    // Fallback below
  }
  // Safe PST fallback (UTC-8)
  const pst = new Date(nowMs - 8 * 3600 * 1000);
  return pst.toISOString().slice(0, 10);
}

export function getReferenceModelLimits(modelId: string, tier: AITier): ModelRateLimits {
  const profile = MODEL_QUOTA_PROFILES[modelId] || DEFAULT_FALLBACK_PROFILE;
  return tier === "Paid" ? { ...profile.paid } : { ...profile.free };
}

function createEmptyKeyRecord(keyId: string, keyBadge: string, nowMs: number = Date.now()): PersistedKeyTelemetry {
  return {
    keyId,
    keyBadge,
    pacificDate: getPacificDateKey(nowMs),
    dailyRequests: 0,
    dailyByModel: {},
    recentEvents: [],
    totalRequests: 0,
    verifiedCalls: 0,
    estimatedCalls: 0,
    upstreamAttempts: 0,
    failedRequests: 0,
    rateLimitedCount: 0,
    promptTokens: 0,
    outputTokens: 0,
    thoughtsTokens: 0,
    totalTokens: 0,
    estimatedTokens: 0,
    calibratedOverrides: {},
    upstreamState: {
      status: "healthy",
      retryUntilMs: 0,
      pacificExhaustedDate: null,
      dimension: null,
      quotaMetric: null,
      quotaLimitValue: null,
      lastHttpStatus: null,
      message: null,
      model: null,
      updatedAt: nowMs
    },
    lastCall: null
  };
}

export class PerKeyUsageTelemetryStore {
  private activeKeyId: string | null = null;
  private activeRecord: PersistedKeyTelemetry | null = null;
  private memoryStore: Map<string, PersistedKeyTelemetry> = new Map();

  private readFromStorage(keyId: string): PersistedKeyTelemetry | null {
    if (this.memoryStore.has(keyId)) {
      return this.memoryStore.get(keyId)!;
    }
    if (typeof window === "undefined" || !window.localStorage) {
      return null;
    }
    try {
      const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${keyId}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as PersistedKeyTelemetry;
      if (!parsed || typeof parsed !== "object" || parsed.keyId !== keyId) {
        return null;
      }
      this.memoryStore.set(keyId, parsed);
      return parsed;
    } catch {
      return null;
    }
  }

  private persistRecord(record: PersistedKeyTelemetry): void {
    this.memoryStore.set(record.keyId, record);
    if (typeof window === "undefined" || !window.localStorage) return;
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${record.keyId}`, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors in restricted/incognito browsers
    }
  }

  private normalizeWindows(record: PersistedKeyTelemetry, nowMs: number = Date.now()): boolean {
    let mutated = false;
    const todayPT = getPacificDateKey(nowMs);

    // Roll over daily counters cleanly at Pacific midnight
    if (record.pacificDate !== todayPT) {
      record.pacificDate = todayPT;
      record.dailyRequests = 0;
      record.dailyByModel = {};
      if (record.upstreamState.status === "rpd_exhausted") {
        record.upstreamState.status = "healthy";
        record.upstreamState.pacificExhaustedDate = null;
        record.upstreamState.retryUntilMs = 0;
        record.upstreamState.message = null;
      }
      mutated = true;
    }

    // Prune rolling 60-second window events
    const cutoff = nowMs - ROLLING_WINDOW_MS;
    const prevLen = record.recentEvents.length;
    if (prevLen > 0) {
      record.recentEvents = record.recentEvents.filter((e) => e.ts > cutoff);
      if (record.recentEvents.length > MAX_RECENT_EVENTS) {
        record.recentEvents = record.recentEvents.slice(-MAX_RECENT_EVENTS);
      }
      if (record.recentEvents.length !== prevLen) {
        mutated = true;
      }
    }

    // Automatically clear expired minute-level 429 throttles once retryUntilMs elapses
    if (
      (record.upstreamState.status === "rpm_throttled" || record.upstreamState.status === "tpm_throttled") &&
      record.upstreamState.retryUntilMs > 0 &&
      nowMs >= record.upstreamState.retryUntilMs
    ) {
      record.upstreamState.status = "healthy";
      record.upstreamState.retryUntilMs = 0;
      record.upstreamState.updatedAt = nowMs;
      mutated = true;
    }

    return mutated;
  }

  /**
   * Switches active telemetry context to the given API key.
   * Returns true if the key identity changed (e.g. testing a separate account key).
   */
  public activateKey(rawApiKey: string): { keyChanged: boolean; keyId: string | null; keyBadge: string } {
    const clean = (rawApiKey || "").trim();
    if (!clean) {
      const changed = this.activeKeyId !== null;
      this.activeKeyId = null;
      this.activeRecord = null;
      return { keyChanged: changed, keyId: null, keyBadge: "NO-KEY" };
    }

    const { keyId, keyBadge } = computeApiKeyFingerprint(clean);
    const keyChanged = this.activeKeyId !== keyId;
    this.activeKeyId = keyId;

    let existing = this.readFromStorage(keyId);
    if (!existing) {
      existing = createEmptyKeyRecord(keyId, keyBadge);
      this.persistRecord(existing);
    } else {
      existing.keyBadge = keyBadge;
      if (this.normalizeWindows(existing)) {
        this.persistRecord(existing);
      }
    }
    this.activeRecord = existing;
    return { keyChanged, keyId, keyBadge };
  }

  public clearActiveKey(): void {
    this.activeKeyId = null;
    this.activeRecord = null;
  }

  /**
   * Resets observed local-app counters and clears stale error states for the currently active key only.
   */
  public resetActiveKeyStats(): void {
    if (!this.activeKeyId || !this.activeRecord) return;
    const fresh = createEmptyKeyRecord(this.activeKeyId, this.activeRecord.keyBadge);
    this.activeRecord = fresh;
    this.persistRecord(fresh);
  }

  public recordSuccessfulCall(usage: StructuredUsageRecord): void {
    if (!this.activeRecord) return;
    const now = Date.now();
    this.normalizeWindows(this.activeRecord, now);

    const prompt = Math.max(0, Math.floor(usage.promptTokens || 0));
    const output = Math.max(0, Math.floor(usage.outputTokens || 0));
    const thoughts = Math.max(0, Math.floor(usage.thoughtsTokens || 0));
    const total = Math.max(prompt + output + thoughts, Math.floor(usage.totalTokens || 0));
    const modelId = usage.modelUsed || "unknown";
    const attempts = Math.max(1, Math.floor(usage.attemptsUsed || 1));

    this.activeRecord.totalRequests += 1;
    this.activeRecord.dailyRequests += 1;
    this.activeRecord.dailyByModel[modelId] = (this.activeRecord.dailyByModel[modelId] || 0) + 1;
    this.activeRecord.upstreamAttempts += attempts;

    if (usage.isVerifiedMetadata) {
      this.activeRecord.verifiedCalls += 1;
    } else {
      this.activeRecord.estimatedCalls += 1;
      this.activeRecord.estimatedTokens += total;
    }

    this.activeRecord.promptTokens += prompt;
    this.activeRecord.outputTokens += output;
    this.activeRecord.thoughtsTokens += thoughts;
    this.activeRecord.totalTokens += total;

    this.activeRecord.recentEvents.push({
      ts: now,
      tokens: total,
      modelId
    });
    if (this.activeRecord.recentEvents.length > MAX_RECENT_EVENTS) {
      this.activeRecord.recentEvents = this.activeRecord.recentEvents.slice(-MAX_RECENT_EVENTS);
    }

    // A genuine 200 OK response proves the key is valid and currently unblocked for this model
    this.activeRecord.upstreamState = {
      status: "healthy",
      retryUntilMs: 0,
      pacificExhaustedDate: null,
      dimension: null,
      quotaMetric: null,
      quotaLimitValue: null,
      lastHttpStatus: 200,
      message: null,
      model: modelId,
      updatedAt: now
    };

    this.activeRecord.lastCall = {
      timestamp: now,
      modelUsed: modelId,
      promptTokens: prompt,
      outputTokens: output,
      thoughtsTokens: thoughts,
      totalTokens: total,
      isVerifiedMetadata: usage.isVerifiedMetadata,
      latencyMs: Math.max(0, Math.round(usage.latencyMs || 0)),
      attemptsUsed: attempts
    };

    this.persistRecord(this.activeRecord);
  }

  public recordApiError(params: {
    statusCode: number;
    message: string;
    reason?: string;
    modelUsed?: string;
    attemptsUsed?: number;
    quotaDiagnostic?: QuotaDiagnosticPayload | null;
  }): void {
    if (!this.activeRecord) return;
    const now = Date.now();
    this.normalizeWindows(this.activeRecord, now);

    const status = Number(params.statusCode || 500);
    const modelId = params.modelUsed || "unknown";
    this.activeRecord.failedRequests += 1;
    this.activeRecord.upstreamAttempts += Math.max(1, Math.floor(params.attemptsUsed || 1));

    const isAuthFailure =
      (status === 400 && (params.reason === "API_KEY_INVALID" || /API key not valid/i.test(params.message))) ||
      status === 401 ||
      status === 403;

    if (isAuthFailure) {
      this.activeRecord.upstreamState = {
        status: "auth_error",
        retryUntilMs: 0,
        pacificExhaustedDate: null,
        dimension: null,
        quotaMetric: null,
        quotaLimitValue: null,
        lastHttpStatus: status,
        message: params.message,
        model: modelId,
        updatedAt: now
      };
      this.persistRecord(this.activeRecord);
      return;
    }

    if (status === 429 || /RESOURCE_EXHAUSTED|quota exceeded|rate limit/i.test(params.message)) {
      this.activeRecord.rateLimitedCount += 1;
      const diag = params.quotaDiagnostic;
      const dimension: QuotaDimension = diag?.dimension || inferDimensionFromMessage(params.message);
      const retrySec = Math.max(
        5,
        Math.min(
          3600,
          Math.ceil(typeof diag?.retryAfterSec === "number" && diag.retryAfterSec > 0 ? diag.retryAfterSec : 60)
        )
      );

      // Self-calibrate model ceilings if Google reported an explicit numeric quotaLimitValue
      if (typeof diag?.quotaLimitValue === "number" && Number.isFinite(diag.quotaLimitValue) && diag.quotaLimitValue >= 0) {
        const targetModel = diag.model || modelId;
        const currentOverride = this.activeRecord.calibratedOverrides[targetModel] || {};
        if (dimension === "LIMIT_ZERO" || diag.quotaLimitValue === 0) {
          this.activeRecord.calibratedOverrides[targetModel] = { ...currentOverride, rpm: 0, tpm: 0, rpd: 0 };
        } else if (dimension === "RPM") {
          this.activeRecord.calibratedOverrides[targetModel] = { ...currentOverride, rpm: diag.quotaLimitValue };
        } else if (dimension === "TPM") {
          this.activeRecord.calibratedOverrides[targetModel] = { ...currentOverride, tpm: diag.quotaLimitValue };
        } else if (dimension === "RPD") {
          this.activeRecord.calibratedOverrides[targetModel] = { ...currentOverride, rpd: diag.quotaLimitValue };
        }
      }

      let nextHealth: QuotaHealthStatus = "rpm_throttled";
      let retryUntilMs = now + retrySec * 1000;
      let pacificExhaustedDate: string | null = null;

      if (dimension === "LIMIT_ZERO") {
        nextHealth = "limit_zero";
        retryUntilMs = 0;
      } else if (dimension === "RPD") {
        nextHealth = "rpd_exhausted";
        retryUntilMs = 0;
        pacificExhaustedDate = getPacificDateKey(now);
      } else if (dimension === "TPM") {
        nextHealth = "tpm_throttled";
      } else {
        nextHealth = "rpm_throttled";
      }

      this.activeRecord.upstreamState = {
        status: nextHealth,
        retryUntilMs,
        pacificExhaustedDate,
        dimension,
        quotaMetric: diag?.quotaMetric || null,
        quotaLimitValue: typeof diag?.quotaLimitValue === "number" ? diag.quotaLimitValue : null,
        lastHttpStatus: 429,
        message: params.message,
        model: diag?.model || modelId,
        updatedAt: now
      };

      this.persistRecord(this.activeRecord);
      return;
    }

    // Non-quota transient errors (503/504) update lastHttpStatus without fabricating a 0% quota lockout
    this.activeRecord.upstreamState.lastHttpStatus = status;
    this.activeRecord.upstreamState.message = params.message;
    this.activeRecord.upstreamState.updatedAt = now;
    this.persistRecord(this.activeRecord);
  }

  public getActiveRecord(): PersistedKeyTelemetry | null {
    if (!this.activeRecord) return null;
    if (this.normalizeWindows(this.activeRecord)) {
      this.persistRecord(this.activeRecord);
    }
    return this.activeRecord;
  }

  public computeQuotaSnapshot(selectedModel: string, tier: AITier, nowMs: number = Date.now()): QuotaStatusSnapshot {
    const todayPT = getPacificDateKey(nowMs);
    if (!this.activeRecord) {
      const zeroMetric: WindowMetricSnapshot = {
        used: 0,
        limit: 0,
        remaining: 0,
        percent: 0,
        isServerCalibrated: false
      };
      return {
        current: 0,
        max: 0,
        percent: 0,
        healthStatus: "idle",
        healthLabel: "No API Key Configured",
        limitingFactor: "NO_KEY",
        retryAfterSec: 0,
        rpm: zeroMetric,
        tpm: zeroMetric,
        rpd: zeroMetric,
        nextMinuteWindowRecoverySec: 0,
        pacificDate: todayPT,
        keyId: null,
        keyBadge: "NO-KEY",
        isServerCalibrated: false,
        lastDiagnosticMessage: null,
        quotaMetric: null
      };
    }

    if (this.normalizeWindows(this.activeRecord, nowMs)) {
      this.persistRecord(this.activeRecord);
    }

    const rec = this.activeRecord;
    const refLimits = getReferenceModelLimits(selectedModel, tier);
    const override = rec.calibratedOverrides[selectedModel] || {};

    const rpmLimit = override.rpm !== undefined ? override.rpm : refLimits.rpm;
    const tpmLimit = override.tpm !== undefined ? override.tpm : refLimits.tpm;
    const rpdLimit = override.rpd !== undefined ? override.rpd : refLimits.rpd;

    // Model-scoped rolling 60s window & daily counts (matching Google's per-model rate limit buckets)
    const modelRecent = rec.recentEvents.filter((e) => e.modelId === selectedModel);
    const rpmUsed = modelRecent.length;
    const tpmUsed = modelRecent.reduce((acc, e) => acc + e.tokens, 0);
    const rpdUsed = rec.dailyByModel[selectedModel] || 0;

    const oldestRecentTs = modelRecent.length > 0 ? modelRecent[0].ts : 0;
    const nextMinuteWindowRecoverySec =
      oldestRecentTs > 0 ? Math.max(0, Math.ceil((oldestRecentTs + ROLLING_WINDOW_MS - nowMs) / 1000)) : 0;

    const buildWindow = (used: number, limit: number, isCalibrated: boolean): WindowMetricSnapshot => {
      if (limit <= 0) {
        return { used, limit: 0, remaining: 0, percent: 0, isServerCalibrated: isCalibrated };
      }
      const remaining = Math.max(0, limit - used);
      const percent = Number(Math.min(100, Math.max(0, (remaining / limit) * 100)).toFixed(2));
      return { used, limit, remaining, percent, isServerCalibrated: isCalibrated };
    };

    const rpm = buildWindow(rpmUsed, rpmLimit, override.rpm !== undefined);
    const tpm = buildWindow(tpmUsed, tpmLimit, override.tpm !== undefined);
    const rpd = buildWindow(rpdUsed, rpdLimit, override.rpd !== undefined);

    const upstream = rec.upstreamState;
    const upstreamAppliesToModel = !upstream.model || upstream.model === selectedModel;

    // 1. Auth error overrides everything
    if (upstream.status === "auth_error") {
      return {
        current: 0,
        max: rpd.limit,
        percent: 0,
        healthStatus: "auth_error",
        healthLabel: "API Key Rejected (401/403)",
        limitingFactor: "AUTH_ERROR",
        retryAfterSec: 0,
        rpm,
        tpm,
        rpd,
        nextMinuteWindowRecoverySec,
        pacificDate: rec.pacificDate,
        keyId: rec.keyId,
        keyBadge: rec.keyBadge,
        isServerCalibrated: true,
        lastDiagnosticMessage: upstream.message,
        quotaMetric: upstream.quotaMetric
      };
    }

    // 2. Limit 0 (either Google explicitly reported limit: 0 or free-tier selected a paid-only model)
    if ((upstream.status === "limit_zero" && upstreamAppliesToModel) || (rpdLimit === 0 && rpmLimit === 0)) {
      return {
        current: 0,
        max: 0,
        percent: 0,
        healthStatus: "limit_zero",
        healthLabel: "Limit 0 (Model Unavailable on Tier)",
        limitingFactor: "LIMIT_ZERO",
        retryAfterSec: 0,
        rpm,
        tpm,
        rpd,
        nextMinuteWindowRecoverySec,
        pacificDate: rec.pacificDate,
        keyId: rec.keyId,
        keyBadge: rec.keyBadge,
        isServerCalibrated: override.rpd !== undefined || upstream.status === "limit_zero",
        lastDiagnosticMessage: upstream.message || `${selectedModel} has 0 allocation on ${tier} tier.`,
        quotaMetric: upstream.quotaMetric
      };
    }

    // 3. Authoritative Google 429 Daily Quota Exhausted
    if (upstream.status === "rpd_exhausted" && upstreamAppliesToModel && upstream.pacificExhaustedDate === rec.pacificDate) {
      return {
        current: 0,
        max: rpd.limit,
        percent: 0,
        healthStatus: "rpd_exhausted",
        healthLabel: "Daily Quota Exhausted (HTTP 429)",
        limitingFactor: "SERVER_429_RPD",
        retryAfterSec: 0,
        rpm,
        tpm,
        rpd: { ...rpd, remaining: 0, percent: 0, isServerCalibrated: true },
        nextMinuteWindowRecoverySec,
        pacificDate: rec.pacificDate,
        keyId: rec.keyId,
        keyBadge: rec.keyBadge,
        isServerCalibrated: true,
        lastDiagnosticMessage: upstream.message,
        quotaMetric: upstream.quotaMetric
      };
    }

    // 4. Authoritative Google 429 Minute-Window Throttle (RPM or TPM)
    if (
      (upstream.status === "rpm_throttled" || upstream.status === "tpm_throttled") &&
      upstreamAppliesToModel &&
      upstream.retryUntilMs > nowMs
    ) {
      const retryAfterSec = Math.max(1, Math.ceil((upstream.retryUntilMs - nowMs) / 1000));
      const isTpm = upstream.status === "tpm_throttled";
      return {
        current: rpd.remaining,
        max: rpd.limit,
        percent: 0,
        healthStatus: upstream.status,
        healthLabel: isTpm ? `TPM Cooldown (${retryAfterSec}s)` : `RPM Cooldown (${retryAfterSec}s)`,
        limitingFactor: isTpm ? "SERVER_429_TPM" : "SERVER_429_RPM",
        retryAfterSec,
        rpm: isTpm ? rpm : { ...rpm, remaining: 0, percent: 0, isServerCalibrated: true },
        tpm: isTpm ? { ...tpm, remaining: 0, percent: 0, isServerCalibrated: true } : tpm,
        rpd,
        nextMinuteWindowRecoverySec: Math.max(nextMinuteWindowRecoverySec, retryAfterSec),
        pacificDate: rec.pacificDate,
        keyId: rec.keyId,
        keyBadge: rec.keyBadge,
        isServerCalibrated: true,
        lastDiagnosticMessage: upstream.message,
        quotaMetric: upstream.quotaMetric
      };
    }

    // 5. Healthy — compute truthful bottleneck across RPM, TPM, and RPD
    let limitingFactor: QuotaStatusSnapshot["limitingFactor"] = "RPD";
    let compositePercent = rpd.percent;
    if (rpm.percent < compositePercent) {
      compositePercent = rpm.percent;
      limitingFactor = "RPM";
    }
    if (tpm.percent < compositePercent) {
      compositePercent = tpm.percent;
      limitingFactor = "TPM";
    }

    let healthStatus: QuotaHealthStatus = "healthy";
    let healthLabel = "Healthy (Local Window)";
    let retryAfterSec = 0;

    if (rpd.remaining <= 0) {
      healthStatus = "rpd_exhausted";
      healthLabel = "Daily Reference Ceiling Reached";
    } else if (rpm.remaining <= 0) {
      healthStatus = "rpm_throttled";
      retryAfterSec = nextMinuteWindowRecoverySec;
      healthLabel = `Minute RPM Window Full (${retryAfterSec}s)`;
    } else if (tpm.remaining <= 0) {
      healthStatus = "tpm_throttled";
      retryAfterSec = nextMinuteWindowRecoverySec;
      healthLabel = `Minute TPM Window Full (${retryAfterSec}s)`;
    } else if (rec.verifiedCalls > 0) {
      healthLabel = "Healthy · Verified Metadata";
    }

    return {
      current: rpd.remaining,
      max: rpd.limit,
      percent: Number(compositePercent.toFixed(2)),
      healthStatus,
      healthLabel,
      limitingFactor,
      retryAfterSec,
      rpm,
      tpm,
      rpd,
      nextMinuteWindowRecoverySec,
      pacificDate: rec.pacificDate,
      keyId: rec.keyId,
      keyBadge: rec.keyBadge,
      isServerCalibrated: rpm.isServerCalibrated || tpm.isServerCalibrated || rpd.isServerCalibrated,
      lastDiagnosticMessage: upstream.message,
      quotaMetric: upstream.quotaMetric
    };
  }
}

function inferDimensionFromMessage(message: string): QuotaDimension {
  const lower = (message || "").toLowerCase();
  if (/limit:\s*0\b|free_tier.*limit:\s*0|quota.*is\s*0\b/i.test(lower)) {
    return "LIMIT_ZERO";
  }
  if (/per\s*day|daily|rpd|requestsperday/i.test(lower)) {
    return "RPD";
  }
  if (/tokens\s*per\s*minute|tpm|input_token_count|token.*minute/i.test(lower)) {
    return "TPM";
  }
  if (/requests\s*per\s*minute|rpm|requestsperminute/i.test(lower)) {
    return "RPM";
  }
  return "UNKNOWN";
}
