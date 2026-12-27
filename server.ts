import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const THINKING_LEVEL_MAP: Record<string, ThinkingLevel> = {
  MINIMAL: ThinkingLevel.MINIMAL,
  LOW: ThinkingLevel.LOW,
  MEDIUM: ThinkingLevel.MEDIUM,
  HIGH: ThinkingLevel.HIGH,
  XHIGH: ThinkingLevel.XHIGH
};

function sanitizeConfigForModel(modelId: string, rawConfig: any, topLevelSystemInstruction?: string): Record<string, any> | undefined {
  const cfg: Record<string, any> = rawConfig && typeof rawConfig === "object" ? { ...rawConfig } : {};

  if (topLevelSystemInstruction && !cfg.systemInstruction) {
    cfg.systemInstruction = topLevelSystemInstruction;
  }

  const isGemini4Family = modelId.startsWith("gemini-4-");
  if (isGemini4Family) {
    // Gemini 4 models reject deprecated sampling params and thinkingBudget with 400 INVALID_ARGUMENT
    delete cfg.temperature;
    delete cfg.topP;
    delete cfg.topK;
    delete cfg.candidateCount;
    if (cfg.thinkingConfig && typeof cfg.thinkingConfig === "object") {
      const nextThinking = { ...cfg.thinkingConfig };
      delete nextThinking.thinkingBudget;
      cfg.thinkingConfig = nextThinking;
    }
  }

  // Normalize ThinkingLevel enum strings & guard model-specific support
  if (cfg.thinkingConfig && typeof cfg.thinkingConfig === "object" && cfg.thinkingConfig.thinkingLevel) {
    const rawLevel = String(cfg.thinkingConfig.thinkingLevel).toUpperCase();
    let mapped = THINKING_LEVEL_MAP[rawLevel] || ThinkingLevel.LOW;

    if (isGemini4Family && mapped === ThinkingLevel.MINIMAL) {
      mapped = ThinkingLevel.LOW;
    }
    if (
      mapped === ThinkingLevel.XHIGH &&
      modelId !== "gemini-4-hydrogen" &&
      modelId !== "gemini-4-neon"
    ) {
      mapped = ThinkingLevel.HIGH;
    }
    cfg.thinkingConfig = { ...cfg.thinkingConfig, thinkingLevel: mapped };
  }

  // Strip thinkingConfig on TTS, Image, 2.5, or Live audio models that don't accept it
  const supportsThinking =
    modelId === "gemini-4-hydrogen" ||
    modelId === "gemini-4-neon" ||
    modelId === "gemini-4-argon" ||
    modelId === "gemini-4-carbon" ||
    modelId === "gemini-helium" ||
    modelId === "gemini-3.1-pro-preview";
  if (!supportsThinking) {
    delete cfg.thinkingConfig;
  }

  return Object.keys(cfg).length > 0 ? cfg : undefined;
}

function buildSafeKeyShapeDiagnostic(key: string): string {
  const clean = key.trim();
  if (!clean) return "empty key";
  const prefix = clean.length >= 4 ? clean.slice(0, 4) : clean;
  const suffix = clean.length >= 8 ? clean.slice(-4) : "";
  const preview = suffix ? `${prefix}••••${suffix}` : `${prefix}••••`;
  const standardGoogleFormat = /^AIza[0-9A-Za-z_-]{35}$/.test(clean);
  return `length=${clean.length}, preview="${preview}", standardGoogleFormat=${standardGoogleFormat}`;
}

interface ServerQuotaDiagnostic {
  dimension: "RPM" | "TPM" | "RPD" | "LIMIT_ZERO" | "UNKNOWN";
  retryAfterSec?: number;
  quotaLimitValue?: number;
  quotaMetric?: string;
  quotaId?: string;
  model?: string;
}

function parseRetryDelaySeconds(rawDelay: unknown): number | undefined {
  if (typeof rawDelay === "number" && Number.isFinite(rawDelay) && rawDelay > 0) {
    return Math.ceil(rawDelay);
  }
  if (typeof rawDelay !== "string") return undefined;
  const trimmed = rawDelay.trim();
  const minSecMatch = trimmed.match(/^(\d+)m(\d+(?:\.\d+)?)s$/i);
  if (minSecMatch) {
    return Math.ceil(Number(minSecMatch[1]) * 60 + Number(minSecMatch[2]));
  }
  const secMatch = trimmed.match(/^(\d+(?:\.\d+)?)s?$/i);
  if (secMatch) {
    const val = Number(secMatch[1]);
    return Number.isFinite(val) && val > 0 ? Math.ceil(val) : undefined;
  }
  return undefined;
}

function classifyQuotaDimension(
  quotaMetric: string,
  quotaId: string,
  quotaLimitValue: number | undefined,
  message: string
): ServerQuotaDiagnostic["dimension"] {
  if (quotaLimitValue === 0 || /limit:\s*0\b/i.test(message)) {
    return "LIMIT_ZERO";
  }
  const combined = `${quotaId} ${quotaMetric} ${message}`;
  if (/PerDay|per_day|requests_per_day|per\s*day|daily|\bRPD\b/i.test(combined)) {
    return "RPD";
  }
  if (/TokensPerMinute|token_count|tokens_per_minute|tokens\s*per\s*minute|\bTPM\b/i.test(combined)) {
    return "TPM";
  }
  if (/RequestsPerMinute|PerMinute|requests_per_minute|requests\s*per\s*minute|\bRPM\b/i.test(combined)) {
    return "RPM";
  }
  return "UNKNOWN";
}

function extractGeminiErrorInfo(
  error: any,
  modelContext?: string
): { message: string; reason?: string; statusText?: string; quotaDiagnostic?: ServerQuotaDiagnostic } {
  const rawMessage = typeof error?.message === "string" ? error.message.trim() : "Fullstack Gemini SDK Proxy error.";
  const headerRetryAfter =
    parseRetryDelaySeconds(error?.headers?.get?.("retry-after")) ??
    parseRetryDelaySeconds(error?.response?.headers?.get?.("retry-after"));

  let message = rawMessage;
  let statusText: string | undefined;
  let reason: string | undefined;
  let details: any[] = [];

  try {
    const parsed = JSON.parse(rawMessage);
    const inner = parsed?.error || parsed;
    if (typeof inner?.message === "string") message = inner.message;
    if (typeof inner?.status === "string") statusText = inner.status;
    if (Array.isArray(inner?.details)) details = inner.details;
  } catch {
    if (Array.isArray(error?.details)) {
      details = error.details;
    }
  }

  const reasonEntry = details.find((d: any) => typeof d?.reason === "string");
  if (reasonEntry?.reason) {
    reason = reasonEntry.reason;
  }

  const retryEntry = details.find(
    (d: any) =>
      (typeof d?.["@type"] === "string" && d["@type"].includes("RetryInfo")) ||
      typeof d?.retryDelay === "string"
  );
  const msgRetryMatch = message.match(/retry\s+in\s+(\d+(?:\.\d+)?)s/i);
  const retryAfterSec =
    parseRetryDelaySeconds(retryEntry?.retryDelay) ??
    headerRetryAfter ??
    (msgRetryMatch ? Math.ceil(Number(msgRetryMatch[1])) : undefined);

  const quotaFailureEntry = details.find(
    (d: any) =>
      (typeof d?.["@type"] === "string" && d["@type"].includes("QuotaFailure")) ||
      Array.isArray(d?.violations)
  );
  const firstViolation = Array.isArray(quotaFailureEntry?.violations) ? quotaFailureEntry.violations[0] : null;
  const quotaMetric = typeof firstViolation?.quotaMetric === "string" ? firstViolation.quotaMetric : undefined;
  const quotaId = typeof firstViolation?.quotaId === "string" ? firstViolation.quotaId : undefined;
  const rawQuotaVal = firstViolation?.quotaValue ?? firstViolation?.quotaDimensions?.quota_value;
  let quotaLimitValue: number | undefined;
  if (rawQuotaVal !== undefined && rawQuotaVal !== null && rawQuotaVal !== "") {
    const parsedNum = Number(rawQuotaVal);
    if (Number.isFinite(parsedNum) && parsedNum >= 0) {
      quotaLimitValue = parsedNum;
    }
  } else {
    const limitMatch = message.match(/limit:\s*(\d+)/i);
    if (limitMatch) {
      quotaLimitValue = Number(limitMatch[1]);
    }
  }

  const violationModel =
    typeof firstViolation?.quotaDimensions?.model === "string"
      ? firstViolation.quotaDimensions.model
      : modelContext;

  const isQuotaError =
    statusText === "RESOURCE_EXHAUSTED" ||
    Boolean(firstViolation) ||
    Number(error?.status || error?.statusCode || error?.code) === 429 ||
    /RESOURCE_EXHAUSTED|quota exceeded|rate limit/i.test(message);

  const quotaDiagnostic: ServerQuotaDiagnostic | undefined = isQuotaError
    ? {
        dimension: classifyQuotaDimension(quotaMetric || "", quotaId || "", quotaLimitValue, message),
        ...(retryAfterSec !== undefined ? { retryAfterSec } : {}),
        ...(quotaLimitValue !== undefined ? { quotaLimitValue } : {}),
        ...(quotaMetric ? { quotaMetric } : {}),
        ...(quotaId ? { quotaId } : {}),
        ...(violationModel ? { model: violationModel } : {})
      }
    : undefined;

  return {
    message,
    reason,
    statusText,
    ...(quotaDiagnostic ? { quotaDiagnostic } : {})
  };
}

// Non-deprecated fallback models used ONLY when the player's primary model experiences 503/504 overload
const FREE_MODEL_RESILIENCE_CHAIN = ["gemini-4-hydrogen", "gemini-helium", "gemini-3.5-flash-lite"];
const PAID_MODEL_RESILIENCE_CHAIN = ["gemini-4-neon", "gemini-4-hydrogen", "gemini-helium", "gemini-3.5-flash-lite"];

function resolveResilienceCandidates(primaryModel: string): string[] {
  // Never auto-switch specialized TTS / Image / Live audio endpoints
  if (
    primaryModel.includes("-tts") ||
    primaryModel.includes("image") ||
    primaryModel.includes("nano-banana") ||
    primaryModel.includes("-live") ||
    primaryModel.includes("omni") ||
    primaryModel.includes("genie")
  ) {
    return [primaryModel];
  }
  const isPaidPrimary =
    primaryModel === "gemini-4-neon" ||
    primaryModel === "gemini-4-argon" ||
    primaryModel === "gemini-4-carbon" ||
    primaryModel === "gemini-3.1-pro-preview";
  const chain = isPaidPrimary ? PAID_MODEL_RESILIENCE_CHAIN : FREE_MODEL_RESILIENCE_CHAIN;
  const result = [primaryModel];
  for (const candidate of chain) {
    if (!result.includes(candidate)) {
      result.push(candidate);
    }
  }
  return result;
}

function isTransientUpstreamError(statusCode: number, info: { message: string; statusText?: string }): boolean {
  return (
    statusCode === 429 ||
    statusCode === 502 ||
    statusCode === 503 ||
    statusCode === 504 ||
    info.statusText === "UNAVAILABLE" ||
    info.statusText === "DEADLINE_EXPIRED" ||
    info.statusText === "RESOURCE_EXHAUSTED" ||
    /high demand|temporarily unavailable|overloaded|deadline expired|timed out|timeout|econnreset/i.test(info.message)
  );
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: "10mb" }));

  // Fullstack Gemini Proxy Endpoint powered by server-side @google/genai SDK
  app.post("/api/gemini/generate", async (req, res) => {
    const reqStartedAt = Date.now();
    // Remove arbitrary short socket timeouts; liveness is managed via NDJSON heartbeats & client AbortController
    req.setTimeout(0);
    res.setTimeout(0);

    let resolvedKey = "";
    let clientAborted = false;
    const serverAbortController = new AbortController();
    // Scientific Fix (Node 22): req.on("close") fires immediately after express.json() consumes the request stream,
    // even while the client HTTP connection is still open waiting for a response. Only res.on("close") before
    // res.writableEnded reliably indicates an authentic premature client disconnect.
    res.on("close", () => {
      if (!res.writableEnded) {
        clientAborted = true;
        serverAbortController.abort();
      }
    });

    const wantStream = Boolean(req.body?.stream);
    let streamStarted = false;
    let heartbeatTimer: ReturnType<typeof setInterval> | null = null;
    let currentPhase = "initializing";
    let activeModel = "gemini-4-hydrogen";
    let currentAttempt = 1;
    let streamedChars = 0;

    const writeNdjsonFrame = (payload: Record<string, any>) => {
      if (clientAborted || res.writableEnded) return;
      try {
        res.write(`${JSON.stringify(payload)}\n`);
        (res as any).flush?.();
      } catch {
        // Ignore write errors on closed sockets
      }
    };

    try {
      const headerKey =
        (typeof req.headers["x-gemini-api-key"] === "string" ? req.headers["x-gemini-api-key"].trim() : "") ||
        (typeof req.headers.authorization === "string" && req.headers.authorization.startsWith("Bearer ")
          ? req.headers.authorization.slice(7).trim()
          : "");

      const bodyKey = typeof req.body?.apiKey === "string" ? req.body.apiKey.trim() : "";
      const envKey = typeof process.env.GEMINI_API_KEY === "string" ? process.env.GEMINI_API_KEY.trim() : "";
      resolvedKey = (headerKey || bodyKey || envKey)
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .replace(/^(GEMINI_API_KEY|GOOGLE_API_KEY|API_KEY)\s*=\s*/i, "")
        .replace(/^Bearer\s+/i, "")
        .replace(/^["'`]+|["'`]+$/g, "")
        .trim();

      if (!resolvedKey) {
        return res.status(400).json({ error: "Missing Gemini API Key. Enter a valid key in Insert AI.", reason: "API_KEY_MISSING", statusCode: 400 });
      }

      const { model, contents, config, systemInstruction, apiVersion } = req.body || {};
      const targetModel = typeof model === "string" && model.trim().length > 0 ? model.trim() : "gemini-4-hydrogen";
      activeModel = targetModel;

      if (!contents) {
        return res.status(400).json({ error: "Missing contents payload for Gemini request.", statusCode: 400 });
      }

      const requiresV1Beta =
        apiVersion === "v1beta" ||
        targetModel.includes("-tts") ||
        Boolean(config?.speechConfig) ||
        (Array.isArray(config?.responseModalities) && config.responseModalities.includes("AUDIO"));

      const ai = new GoogleGenAI({
        apiKey: resolvedKey,
        ...(requiresV1Beta ? { apiVersion: "v1beta" } : {}),
        httpOptions: {
          // Generous 10-minute upstream socket budget so complex arena generation is never chopped at 180s/240s
          timeout: 600000,
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });

      if (wantStream) {
        streamStarted = true;
        res.status(200);
        res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache, no-transform");
        res.setHeader("X-Accel-Buffering", "no");
        res.flushHeaders?.();

        currentPhase = "connected";
        writeNdjsonFrame({
          type: "progress",
          phase: currentPhase,
          model: activeModel,
          attempt: 1,
          chars: 0,
          elapsedMs: 0
        });

        heartbeatTimer = setInterval(() => {
          writeNdjsonFrame({
            type: "heartbeat",
            phase: currentPhase,
            model: activeModel,
            attempt: currentAttempt,
            chars: streamedChars,
            elapsedMs: Date.now() - reqStartedAt
          });
        }, 2000);
      }

      const candidateModels = resolveResilienceCandidates(targetModel);
      // Plan execution schedule: 2 fast retries on primary model, then 1 attempt each on resilience fallbacks
      const attemptSchedule: { modelId: string; backoffBaseMs: number }[] = [
        { modelId: candidateModels[0], backoffBaseMs: 1400 },
        { modelId: candidateModels[0], backoffBaseMs: 2800 },
        ...candidateModels.slice(1).map((m) => ({ modelId: m, backoffBaseMs: 900 }))
      ];

      let finalText = "";
      let finalCandidates: any[] = [];
      let finalFinishReason: string | null = null;
      let finalUsageMetadata: any = null;
      let succeeded = false;
      let lastSdkError: any = null;

      for (let idx = 0; idx < attemptSchedule.length; idx += 1) {
        if (clientAborted) {
          if (heartbeatTimer) clearInterval(heartbeatTimer);
          if (!streamStarted) {
            return res.status(499).json({ error: "Client aborted Gemini request.", statusCode: 499 });
          }
          return res.end();
        }

        const step = attemptSchedule[idx];
        activeModel = step.modelId;
        currentAttempt = idx + 1;
        streamedChars = 0;

        const sanitizedConfig = sanitizeConfigForModel(activeModel, config, systemInstruction);
        const requestConfig: Record<string, any> = {
          ...(sanitizedConfig || {}),
          abortSignal: serverAbortController.signal
        };

        try {
          if (wantStream) {
            currentPhase = "waiting";
            let accumulatedText = "";
            let latestCandidates: any[] = [];
            let latestFinishReason: string | null = null;
            let latestUsage: any = null;
            let lastEmitAt = 0;

            const streamResult = await ai.models.generateContentStream({
              model: activeModel,
              contents,
              config: requestConfig
            });

            for await (const chunk of streamResult) {
              if (clientAborted) break;
              currentPhase = "streaming";
              const chunkText = typeof chunk?.text === "string" ? chunk.text : "";
              if (chunkText) {
                accumulatedText += chunkText;
                streamedChars = accumulatedText.length;
              }
              if (Array.isArray(chunk?.candidates) && chunk.candidates.length > 0) {
                latestCandidates = chunk.candidates;
                if (chunk.candidates[0]?.finishReason) {
                  latestFinishReason = chunk.candidates[0].finishReason;
                }
              }
              if (chunk?.usageMetadata) {
                latestUsage = chunk.usageMetadata;
              }

              const now = Date.now();
              if (chunkText && (now - lastEmitAt >= 120 || accumulatedText.length === chunkText.length)) {
                lastEmitAt = now;
                writeNdjsonFrame({
                  type: "chunk",
                  phase: "streaming",
                  model: activeModel,
                  attempt: currentAttempt,
                  chars: streamedChars,
                  elapsedMs: now - reqStartedAt
                });
              }
            }

            finalText = accumulatedText;
            finalCandidates =
              latestCandidates.length > 0
                ? [
                    {
                      ...latestCandidates[0],
                      finishReason: latestFinishReason || latestCandidates[0]?.finishReason,
                      content: {
                        role: latestCandidates[0]?.content?.role || "model",
                        parts: [{ text: accumulatedText }]
                      }
                    }
                  ]
                : [];
            finalFinishReason = latestFinishReason;
            finalUsageMetadata = latestUsage;
            succeeded = true;
            lastSdkError = null;
            break;
          } else {
            const response = await ai.models.generateContent({
              model: activeModel,
              contents,
              config: requestConfig
            });
            finalText = response?.text || "";
            finalCandidates = response?.candidates || [];
            finalFinishReason = response?.candidates?.[0]?.finishReason || null;
            finalUsageMetadata = response?.usageMetadata || null;
            succeeded = true;
            lastSdkError = null;
            break;
          }
        } catch (attemptErr: any) {
          lastSdkError = attemptErr;
          const attemptStatus = Number(attemptErr?.status || attemptErr?.statusCode || attemptErr?.code);
          const attemptInfo = extractGeminiErrorInfo(attemptErr, activeModel);
          const isQuota429 =
            attemptStatus === 429 ||
            attemptInfo.statusText === "RESOURCE_EXHAUSTED" ||
            Boolean(attemptInfo.quotaDiagnostic);

          // Scientific fix: HTTP 429 RESOURCE_EXHAUSTED is an authoritative per-key quota signal.
          // Propagate it immediately with structured QuotaFailure/RetryInfo diagnostics instead of
          // masking exhaustion via silent retries or burning another model's quota.
          if (isQuota429) {
            throw attemptErr;
          }

          const transient = isTransientUpstreamError(attemptStatus, attemptInfo);

          const hasMoreSteps = idx + 1 < attemptSchedule.length;
          if (!transient || !hasMoreSteps || clientAborted) {
            throw attemptErr;
          }

          const nextStep = attemptSchedule[idx + 1];
          const delayMs = step.backoffBaseMs + Math.floor(Math.random() * 500);
          currentPhase = "retrying";
          console.warn(
            `[Fullstack Gemini Retry ${idx + 1}/${attemptSchedule.length - 1}] Transient ${attemptStatus || "503"} (${activeModel}) -> next: ${nextStep.modelId}; waiting ${delayMs}ms...`
          );

          if (wantStream) {
            writeNdjsonFrame({
              type: "retry",
              phase: "retrying",
              model: activeModel,
              nextModel: nextStep.modelId,
              attempt: currentAttempt + 1,
              maxAttempts: attemptSchedule.length,
              statusCode: attemptStatus || 503,
              delayMs,
              message: attemptInfo.message,
              elapsedMs: Date.now() - reqStartedAt
            });
          }

          await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
      }

      if (heartbeatTimer) {
        clearInterval(heartbeatTimer);
        heartbeatTimer = null;
      }

      if (!succeeded && lastSdkError) {
        throw lastSdkError;
      }

      if (wantStream) {
        writeNdjsonFrame({
          type: "done",
          text: finalText,
          candidates: finalCandidates,
          finishReason: finalFinishReason,
          usageMetadata: finalUsageMetadata,
          modelUsed: activeModel,
          attemptsUsed: currentAttempt,
          apiVersion: requiresV1Beta ? "v1beta" : "v1",
          elapsedMs: Date.now() - reqStartedAt
        });
        return res.end();
      }

      return res.json({
        text: finalText,
        candidates: finalCandidates,
        finishReason: finalFinishReason,
        usageMetadata: finalUsageMetadata,
        modelUsed: activeModel,
        attemptsUsed: currentAttempt,
        apiVersion: requiresV1Beta ? "v1beta" : "v1"
      });
    } catch (error: any) {
      if (heartbeatTimer) {
        clearInterval(heartbeatTimer);
        heartbeatTimer = null;
      }
      if (clientAborted) {
        if (streamStarted && !res.writableEnded) {
          res.end();
        }
        return;
      }

      const rawStatus = Number(error?.status || error?.statusCode || error?.code);
      const statusCode = Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;
      const info = extractGeminiErrorInfo(error, activeModel);
      let keyDiagnostic = resolvedKey ? buildSafeKeyShapeDiagnostic(resolvedKey) : undefined;

      // Cross-check Google gateway directly via v1beta/models on API_KEY_INVALID to isolate key rejection from model/payload
      if (resolvedKey && (info.reason === "API_KEY_INVALID" || /API key not valid/i.test(info.message))) {
        try {
          const probe = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1", {
            method: "GET",
            headers: { "x-goog-api-key": resolvedKey }
          });
          keyDiagnostic = `${keyDiagnostic}, directModelsProbeHTTP=${probe.status}`;
        } catch {
          keyDiagnostic = `${keyDiagnostic}, directModelsProbeHTTP=network_error`;
        }
      }

      console.error(`[Fullstack Gemini SDK Error ${statusCode}]:`, info.reason || info.message, keyDiagnostic ? `(${keyDiagnostic})` : "");

      if (streamStarted) {
        writeNdjsonFrame({
          type: "error",
          error: info.message,
          reason: info.reason,
          status: info.statusText,
          keyDiagnostic,
          quotaDiagnostic: info.quotaDiagnostic || null,
          attemptsUsed: currentAttempt,
          statusCode,
          modelUsed: activeModel
        });
        if (!res.writableEnded) {
          res.end();
        }
        return;
      }

      if (res.writableEnded) return;
      return res.status(statusCode).json({
        error: info.message,
        reason: info.reason,
        status: info.statusText,
        keyDiagnostic,
        quotaDiagnostic: info.quotaDiagnostic || null,
        attemptsUsed: currentAttempt,
        modelUsed: activeModel,
        statusCode
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Mount Vite development middleware in non-production environments
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0", port: Number(PORT), allowedHosts: true, hmr: false },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const server = app.listen(PORT, () => {
    console.log(`Fullstack Opossum Ride Adventure Server running on http://localhost:${PORT}`);
  });
  server.requestTimeout = 0;
  server.headersTimeout = 65000;
}

startServer();
