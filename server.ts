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
    modelId === "gemini-3.8-flash" ||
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

function extractGeminiErrorInfo(error: any): { message: string; reason?: string; statusText?: string } {
  const rawMessage = typeof error?.message === "string" ? error.message.trim() : "Fullstack Gemini SDK Proxy error.";
  try {
    const parsed = JSON.parse(rawMessage);
    const inner = parsed?.error || parsed;
    const message = typeof inner?.message === "string" ? inner.message : rawMessage;
    const statusText = typeof inner?.status === "string" ? inner.status : undefined;
    const details = Array.isArray(inner?.details) ? inner.details : [];
    const reasonEntry = details.find((d: any) => typeof d?.reason === "string");
    return {
      message,
      reason: reasonEntry?.reason,
      statusText
    };
  } catch {
    return { message: rawMessage };
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: "10mb" }));

  // Fullstack Gemini Proxy Endpoint powered by server-side @google/genai SDK
  app.post("/api/gemini/generate", async (req, res) => {
    let resolvedKey = "";
    let clientAborted = false;
    req.on("close", () => {
      if (!res.writableEnded) {
        clientAborted = true;
      }
    });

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

      if (!contents) {
        return res.status(400).json({ error: "Missing contents payload for Gemini request.", statusCode: 400 });
      }

      const requiresV1Beta =
        apiVersion === "v1beta" ||
        targetModel.includes("-tts") ||
        Boolean(config?.speechConfig) ||
        (Array.isArray(config?.responseModalities) && config.responseModalities.includes("AUDIO"));

      const sanitizedConfig = sanitizeConfigForModel(targetModel, config, systemInstruction);

      const ai = new GoogleGenAI({
        apiKey: resolvedKey,
        ...(requiresV1Beta ? { apiVersion: "v1beta" } : {}),
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });

      const maxAttempts = 3;
      let response: any = null;
      let lastSdkError: any = null;

      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        if (clientAborted) {
          return res.status(499).json({ error: "Client aborted Gemini request.", statusCode: 499 });
        }
        try {
          response = await ai.models.generateContent({
            model: targetModel,
            contents,
            ...(sanitizedConfig ? { config: sanitizedConfig } : {})
          });
          lastSdkError = null;
          break;
        } catch (attemptErr: any) {
          lastSdkError = attemptErr;
          const attemptStatus = Number(attemptErr?.status || attemptErr?.statusCode || attemptErr?.code);
          const attemptInfo = extractGeminiErrorInfo(attemptErr);
          const isTransientOverload =
            attemptStatus === 502 ||
            attemptStatus === 503 ||
            attemptStatus === 504 ||
            attemptInfo.statusText === "UNAVAILABLE" ||
            /high demand|temporarily unavailable|overloaded/i.test(attemptInfo.message);

          if (!isTransientOverload || attempt === maxAttempts || clientAborted) {
            throw attemptErr;
          }

          const delayMs = attempt * 650 + Math.floor(Math.random() * 250);
          console.warn(
            `[Fullstack Gemini Retry ${attempt}/${maxAttempts - 1}] Transient ${attemptStatus || "503"} (${targetModel}); waiting ${delayMs}ms...`
          );
          await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
      }

      if (!response && lastSdkError) {
        throw lastSdkError;
      }

      const finishReason = response?.candidates?.[0]?.finishReason || null;
      return res.json({
        text: response?.text || "",
        candidates: response?.candidates || [],
        finishReason,
        usageMetadata: response?.usageMetadata || null,
        modelUsed: targetModel,
        apiVersion: requiresV1Beta ? "v1beta" : "v1"
      });
    } catch (error: any) {
      if (clientAborted || res.writableEnded) {
        return;
      }
      const rawStatus = Number(error?.status || error?.statusCode || error?.code);
      const statusCode = Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;
      const info = extractGeminiErrorInfo(error);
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
      return res.status(statusCode).json({
        error: info.message,
        reason: info.reason,
        status: info.statusText,
        keyDiagnostic,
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

  app.listen(PORT, () => {
    console.log(`Fullstack Opossum Ride Adventure Server running on http://localhost:${PORT}`);
  });
}

startServer();
