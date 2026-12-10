/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DEFAULT_GEMINI_MODEL } from "./Defaults";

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

export function isManagedFullstackHost(proxyEndpointConfirmed: boolean): boolean {
  if (proxyEndpointConfirmed) return true;
  if (typeof window === "undefined") return true;
  const host = (window.location.hostname || "").toLowerCase();
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".run.app") ||
    host.endsWith(".web.app")
  );
}

export interface ExecuteProxyParams {
  apiKey: string;
  model?: string;
  contents: any;
  config?: Record<string, any>;
  apiVersion?: "v1" | "v1beta";
  signal?: AbortSignal;
  proxyEndpointConfirmed: boolean;
  onProxyConfirmed: () => void;
  recordUsage: (inTokens: number, outTokens: number) => void;
}

/**
 * Executes a server-backed Gemini API request via /api/gemini/generate.
 * Correctly classifies proxy reconnects / HTML responses as transient 503 status
 * to prevent false 15-60s global lockout thrashing.
 */
export async function executeGeminiProxyCall(params: ExecuteProxyParams): Promise<GeminiExecuteResponse> {
  const { apiKey, proxyEndpointConfirmed, onProxyConfirmed, recordUsage } = params;
  if (!apiKey) {
    throw new Error("Missing Gemini API Key. Configure your key in Insert AI.");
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

  // Create a 35-second fallback timeout controller if no custom signal was supplied
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let activeSignal = params.signal;
  if (!activeSignal) {
    const fallbackController = new AbortController();
    timeoutId = setTimeout(() => {
      fallbackController.abort(new Error("Gemini request timed out after 35 seconds."));
    }, 35000);
    activeSignal = fallbackController.signal;
  }

  try {
    let data: any = null;
    let usedStaticFallback = false;

    const proxyRes = await fetch("/api/gemini/generate", {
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
        apiVersion: resolvedApiVersion
      })
    });

    const contentType = proxyRes.headers.get("content-type") || "";
    const proxyReturnedJson = contentType.includes("application/json");
    if (proxyReturnedJson) {
      onProxyConfirmed();
    }

    const isStaticHostFallbackEligible =
      !isManagedFullstackHost(proxyEndpointConfirmed) &&
      (proxyRes.status === 404 ||
        proxyRes.status === 405 ||
        (proxyRes.ok && !proxyReturnedJson));

    if (isStaticHostFallbackEligible) {
      usedStaticFallback = true;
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

    recordUsage(actualInputTokens, actualOutputTokens);

    return {
      text: extractedText,
      candidates,
      finishReason,
      usageMetadata: usage,
      modelUsed: data?.modelUsed || targetModel,
      latencyMs: Math.round(performance.now() - startedAt)
    };
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId);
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
