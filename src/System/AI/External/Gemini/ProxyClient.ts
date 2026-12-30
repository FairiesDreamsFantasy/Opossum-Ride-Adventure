/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { DEFAULT_GEMINI_MODEL } from "./Defaults";
import { QuotaDiagnosticPayload, StructuredUsageRecord } from "./UsageTelemetry";
import { isOfflineDistroMode, isOnlineConnectivityAvailable } from "../../../Utilities/offlineDistro";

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
  isVerifiedMetadata: boolean;
  attemptsUsed: number;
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

export function isManagedFullstackHost(proxyEndpointConfirmed: boolean): boolean {
  if (isOfflineDistroMode()) return false;
  if (proxyEndpointConfirmed) return true;
  if (typeof window === "undefined") return true;
  if (window.location?.protocol === "file:") return false;
  const host = (window.location.hostname || "").toLowerCase();
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".run.app") ||
    host.endsWith(".web.app")
  );
}

export interface GeminiStreamProgressEvent {
  type: "progress" | "heartbeat" | "chunk" | "retry";
  phase?: string;
  model?: string;
  nextModel?: string;
  attempt?: number;
  maxAttempts?: number;
  chars?: number;
  elapsedMs?: number;
  delayMs?: number;
  statusCode?: number;
  message?: string;
}

export interface ExecuteProxyParams {
  apiKey: string;
  model?: string;
  contents: any;
  config?: Record<string, any>;
  apiVersion?: "v1" | "v1beta";
  signal?: AbortSignal;
  timeoutMs?: number;
  stream?: boolean;
  inactivityTimeoutMs?: number;
  onStreamProgress?: (event: GeminiStreamProgressEvent) => void;
  proxyEndpointConfirmed: boolean;
  onProxyConfirmed: () => void;
  recordUsage: (usage: StructuredUsageRecord) => void;
}

/**
 * Executes a server-backed Gemini API request via /api/gemini/generate,
 * or directly via Google's Gemini HTTPS REST API in offline/static builds when connected to the internet.
 * Supports NDJSON chunked streaming with liveness heartbeats so active generations are never
 * terminated by arbitrary wall-clock second caps, while detecting true stalled sockets.
 */
export async function executeGeminiProxyCall(params: ExecuteProxyParams): Promise<GeminiExecuteResponse> {
  const { apiKey, proxyEndpointConfirmed, onProxyConfirmed, recordUsage } = params;
  if (!apiKey) {
    throw new Error("Missing Gemini API Key. Configure your key in Insert AI.");
  }

  if (!isOnlineConnectivityAvailable()) {
    const offlineErr: Error & { statusCode?: number; isTransient?: boolean } = new Error(
      "Offline mode detected: connect to the internet to use optional Insert AI features. All local worlds and arenas remain playable offline."
    );
    offlineErr.statusCode = 0;
    offlineErr.isTransient = true;
    throw offlineErr;
  }

  if (params.signal?.aborted) {
    throw new DOMException("Aborted", "AbortError");
  }

  const targetModel = params.model || DEFAULT_GEMINI_MODEL;
  const requiresV1Beta =
    params.apiVersion === "v1beta" ||
    targetModel.includes("-tts") ||
    Boolean(params.config?.speechConfig) ||
    (Array.isArray(params.config?.responseModalities) && params.config.responseModalities.includes("AUDIO"));
  const resolvedApiVersion: "v1" | "v1beta" = requiresV1Beta ? "v1beta" : "v1";

  const startedAt = performance.now();
  const useStream = Boolean(params.stream);
  // For streaming calls, timeout measures socket inactivity (no heartbeat/chunk for 60s), NOT total synthesis duration
  const watchdogMs = useStream
    ? Math.max(15000, params.inactivityTimeoutMs ?? 60000)
    : Math.max(5000, params.timeoutMs ?? 120000);
  const watchdogSeconds = Math.round(watchdogMs / 1000);

  const requestController = new AbortController();
  let didTimeout = false;
  let timeoutErr: (Error & { statusCode?: number; isTransient?: boolean }) | null = null;
  let watchdogTimer: ReturnType<typeof setTimeout> | null = null;

  const resetWatchdog = () => {
    if (watchdogTimer) {
      clearTimeout(watchdogTimer);
    }
    watchdogTimer = setTimeout(() => {
      didTimeout = true;
      const msg = useStream
        ? `Gemini stream stalled with no liveness heartbeat for ${watchdogSeconds} seconds.`
        : `Gemini request timed out after ${watchdogSeconds} seconds.`;
      const err: Error & { statusCode?: number; isTransient?: boolean } = new Error(msg);
      err.name = "GeminiTimeoutError";
      err.statusCode = 504;
      err.isTransient = true;
      timeoutErr = err;
      requestController.abort(err);
    }, watchdogMs);
  };

  const onExternalAbort = () => {
    requestController.abort(params.signal?.reason || new DOMException("Aborted", "AbortError"));
  };
  if (params.signal) {
    params.signal.addEventListener("abort", onExternalAbort, { once: true });
  }

  resetWatchdog();
  const activeSignal = requestController.signal;

  try {
    let data: any = null;
    let usedStaticFallback = false;

    const forceDirectRest =
      isOfflineDistroMode() ||
      (typeof window !== "undefined" && window.location?.protocol === "file:");

    let proxyRes: Response | null = null;
    if (forceDirectRest) {
      usedStaticFallback = true;
    } else {
      try {
        proxyRes = await fetch("/api/gemini/generate", {
          method: "POST",
          signal: activeSignal,
          headers: {
            "Content-Type": "application/json",
            "x-gemini-api-key": apiKey
          },
          body: JSON.stringify({
            model: targetModel,
            contents: params.contents,
            config: params.config,
            apiVersion: resolvedApiVersion,
            stream: useStream
          })
        });
      } catch (proxyFetchErr: any) {
        if (didTimeout || activeSignal.aborted) {
          throw proxyFetchErr;
        }
        // Local static server or offline wrapper without /api/gemini/generate backend: fall back cleanly to direct HTTPS REST
        usedStaticFallback = true;
      }
    }

    resetWatchdog();

    const contentType = (proxyRes?.headers.get("content-type") || "").toLowerCase();
    const proxyReturnedNdjson = contentType.includes("application/x-ndjson");
    const proxyReturnedJson = contentType.includes("application/json");
    if (proxyRes && (proxyReturnedNdjson || proxyReturnedJson)) {
      onProxyConfirmed();
    }

    const isStaticHostFallbackEligible =
      usedStaticFallback ||
      (proxyRes !== null &&
        !isManagedFullstackHost(proxyEndpointConfirmed) &&
        (proxyRes.status === 404 ||
          proxyRes.status === 405 ||
          (proxyRes.ok && !proxyReturnedJson && !proxyReturnedNdjson)));

    if (isStaticHostFallbackEligible || !proxyRes) {
      usedStaticFallback = true;
    } else if (proxyReturnedNdjson && proxyRes.body) {
      const reader = proxyRes.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let streamDonePayload: any = null;

      const handleNdjsonLine = (line: string) => {
        const trimmed = line.trim();
        if (!trimmed) return;
        let evt: any;
        try {
          evt = JSON.parse(trimmed);
        } catch {
          return;
        }
        resetWatchdog();

        if (evt.type === "done") {
          streamDonePayload = evt;
        } else if (evt.type === "error") {
          const status = Number(evt.statusCode || 500);
          const msg = evt.error || `Gemini Stream Error (HTTP ${status})`;
          const err: any = new Error(msg);
          err.statusCode = status;
          err.reason = evt.reason;
          err.keyDiagnostic = evt.keyDiagnostic;
          err.quotaDiagnostic = (evt.quotaDiagnostic as QuotaDiagnosticPayload | null) || null;
          err.attemptsUsed = typeof evt.attemptsUsed === "number" ? evt.attemptsUsed : 1;
          err.modelUsed = evt.modelUsed || targetModel;
          err.isTransient =
            status === 502 ||
            status === 503 ||
            status === 504 ||
            /high demand|temporarily unavailable|overloaded|deadline|timed out|timeout/i.test(msg);
          throw err;
        } else if (
          evt.type === "progress" ||
          evt.type === "heartbeat" ||
          evt.type === "chunk" ||
          evt.type === "retry"
        ) {
          params.onStreamProgress?.(evt as GeminiStreamProgressEvent);
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (value) {
          resetWatchdog();
          buffer += decoder.decode(value, { stream: true });
          let newlineIdx = buffer.indexOf("\n");
          while (newlineIdx !== -1) {
            const line = buffer.slice(0, newlineIdx);
            buffer = buffer.slice(newlineIdx + 1);
            handleNdjsonLine(line);
            newlineIdx = buffer.indexOf("\n");
          }
        }
        if (done) {
          buffer += decoder.decode();
          if (buffer.trim()) {
            handleNdjsonLine(buffer);
          }
          break;
        }
      }

      if (!streamDonePayload) {
        const eofErr: any = new Error("Gemini NDJSON stream closed before final completion frame.");
        eofErr.statusCode = 503;
        eofErr.isTransient = true;
        throw eofErr;
      }
      data = streamDonePayload;
    } else {
      if (!proxyReturnedJson) {
        // Scientific Fix: Non-JSON responses (HTML gateway holding pages/restarts) are ALWAYS transient gateway issues (503)
        const transientErr: any = new Error(
          `Gemini backend proxy returned non-JSON response (HTTP ${proxyRes.status}); server may be restarting.`
        );
        transientErr.statusCode = 503;
        transientErr.isTransient = true;
        throw transientErr;
      }

      const parsed = await proxyRes.json();

      if (!proxyRes.ok) {
        const msg = parsed?.error || `Gemini Proxy Error (HTTP ${proxyRes.status})`;
        const err: any = new Error(msg);
        err.statusCode = proxyRes.status;
        err.reason = parsed?.reason;
        err.keyDiagnostic = parsed?.keyDiagnostic;
        err.quotaDiagnostic = (parsed?.quotaDiagnostic as QuotaDiagnosticPayload | null) || null;
        err.attemptsUsed = typeof parsed?.attemptsUsed === "number" ? parsed.attemptsUsed : 1;
        err.modelUsed = parsed?.modelUsed || targetModel;
        throw err;
      }
      data = parsed;
    }

    if (usedStaticFallback) {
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
        signal: activeSignal,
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
        err.modelUsed = targetModel;
        err.attemptsUsed = 1;
        if (directRes.status === 429 || directJson?.error?.status === "RESOURCE_EXHAUSTED") {
          const details = Array.isArray(directJson?.error?.details) ? directJson.error.details : [];
          const retryEntry = details.find((d: any) => typeof d?.retryDelay === "string");
          const quotaEntry = details.find((d: any) => Array.isArray(d?.violations));
          const violation = quotaEntry?.violations?.[0];
          const retryMatch = String(retryEntry?.retryDelay || "").match(/(\d+(?:\.\d+)?)s/i);
          const rawLimit = violation?.quotaValue;
          const quotaLimitValue =
            rawLimit !== undefined && Number.isFinite(Number(rawLimit)) ? Number(rawLimit) : undefined;
          const combined = `${violation?.quotaId || ""} ${violation?.quotaMetric || ""} ${msg}`;
          const dimension =
            quotaLimitValue === 0 || /limit:\s*0\b/i.test(msg)
              ? "LIMIT_ZERO"
              : /PerDay|per_day|daily|RPD/i.test(combined)
              ? "RPD"
              : /TokensPerMinute|token_count|TPM/i.test(combined)
              ? "TPM"
              : /RequestsPerMinute|PerMinute|RPM/i.test(combined)
              ? "RPM"
              : "UNKNOWN";
          err.quotaDiagnostic = {
            dimension,
            retryAfterSec: retryMatch ? Math.ceil(Number(retryMatch[1])) : undefined,
            quotaLimitValue,
            quotaMetric: violation?.quotaMetric,
            quotaId: violation?.quotaId,
            model: violation?.quotaDimensions?.model || targetModel
          } as QuotaDiagnosticPayload;
        }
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
    const hasVerifiedMetadata =
      typeof usage?.promptTokenCount === "number" ||
      typeof usage?.candidatesTokenCount === "number" ||
      typeof usage?.totalTokenCount === "number";

    const serializedInput = typeof params.contents === "string" ? params.contents : JSON.stringify(params.contents || "");
    const promptTokens =
      typeof usage?.promptTokenCount === "number"
        ? usage.promptTokenCount
        : Math.max(1, Math.ceil(serializedInput.length / 4));
    // Scientific accuracy: keep candidate output tokens strictly separate from thinking/reasoning tokens
    const outputTokens =
      typeof usage?.candidatesTokenCount === "number"
        ? usage.candidatesTokenCount
        : Math.max(0, Math.ceil(extractedText.length / 4));
    const thoughtsTokens =
      typeof usage?.thoughtsTokenCount === "number" ? Math.max(0, usage.thoughtsTokenCount) : 0;
    const totalTokens =
      typeof usage?.totalTokenCount === "number"
        ? usage.totalTokenCount
        : promptTokens + outputTokens + thoughtsTokens;

    const latencyMs = Math.round(performance.now() - startedAt);
    const modelUsed = data?.modelUsed || targetModel;
    const attemptsUsed = typeof data?.attemptsUsed === "number" && data.attemptsUsed > 0 ? data.attemptsUsed : 1;

    recordUsage({
      modelUsed,
      promptTokens,
      outputTokens,
      thoughtsTokens,
      totalTokens,
      isVerifiedMetadata: hasVerifiedMetadata,
      latencyMs,
      attemptsUsed
    });

    return {
      text: extractedText,
      candidates,
      finishReason,
      usageMetadata: usage,
      isVerifiedMetadata: hasVerifiedMetadata,
      attemptsUsed,
      modelUsed,
      latencyMs
    };
  } catch (err: any) {
    if (didTimeout && timeoutErr) {
      throw timeoutErr;
    }
    throw err;
  } finally {
    if (watchdogTimer) {
      clearTimeout(watchdogTimer);
    }
    if (params.signal) {
      params.signal.removeEventListener("abort", onExternalAbort);
    }
  }
}

/**
 * Parses structured JSON payloads from Gemini text outputs cleanly,
 * validating finishReason against MAX_TOKENS truncation and isolating balanced JSON blocks.
 */
export function parseGeminiJsonResponse<T = any>(rawText: string, finishReason?: string | null): T {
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
