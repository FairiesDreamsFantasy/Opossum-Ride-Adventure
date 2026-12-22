/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React, { useState } from "react";
import {
  CopyleftEnforcementGeneral,
  evaluateCopyleftCompliance,
  CopyleftPlatformCheckResult,
  OFFICIAL_DRM_FREE_URL
} from "./General";
import {
  OpossumSwitchDegradedGame,
  SwitchDegradedGame
} from "./Switch_Degradation";

export * from "./General";
export * from "./Environment";
export * from "./Browsers_And_OS";
export * from "./Firmware_And_BIOS";
export * from "./Homebrew_And_Modded_Consoles";
export * from "./Open_Forks";
export * from "./DRM_Media_Fingerprint";
export * from "./DRM_Detectors";
export * from "./Switch_Degradation";
export {
  buildCopyleftWasmBinary,
  isWasmCopyleftEngineActive,
  computeFnv1aViaWasm,
  evaluateComplianceViaWasm,
  WASM_VEC_CLOSED_CONSOLE_SDK
} from "./Native_And_Offline/WebAssembly/WasmCopyleftBridge";

/**
 * React Component rendered whenever a closed-source DRM platform attempts execution.
 * Displays the sovereign educational notice + zero-PII Counterfeit Media Forensic Trace report.
 */
export const CopyleftEnforcementNotice: React.FC<{
  result?: CopyleftPlatformCheckResult;
  onAcknowledge?: () => void;
}> = ({ result, onAcknowledge }) => {
  const [copiedTrace, setCopiedTrace] = useState(false);

  const message =
    result?.enforcementMessage ||
    CopyleftEnforcementGeneral.defaultEnforcementMessage;
  const isSwitchCartridge =
    result?.platformType === "NINTENDO_SWITCH_DRM_CARTRIDGE";
  const trace = result?.fingerprintReport?.physicalMediaTrace;
  const traceId = result?.fingerprintReport?.fingerprintId;
  const consumerReportSummary = trace?.consumerReportSummary;

  const handleCopyTrace = () => {
    if (!consumerReportSummary || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    void navigator.clipboard.writeText(consumerReportSummary).then(() => {
      setCopiedTrace(true);
      setTimeout(() => setCopiedTrace(false), 2200);
    });
  };

  return (
    <div
      id="copyleft-hard-enforcement-screen"
      className="min-h-screen bg-black text-amber-200 flex flex-col items-center justify-center p-6 text-center font-mono selection:bg-amber-900 selection:text-white"
    >
      <div className="max-w-xl w-full border-2 border-amber-600/70 bg-zinc-950 p-8 rounded-lg shadow-[0_0_50px_rgba(217,119,6,0.25)] space-y-5">
        <div className="space-y-2">
          <span className="text-4xl" role="img" aria-label="Shield">
            🛡️
          </span>
          <h1 className="text-xl md:text-2xl font-bold tracking-wider text-amber-400 uppercase">
            Fairies Dreams &amp; Fantasy — Opossum Ride Adventure
          </h1>
          <p className="text-xs text-amber-500/80 uppercase tracking-widest">
            Sovereign Copyleft Enforcement System
          </p>
        </div>

        <div className="h-0.5 w-24 bg-amber-700/60 mx-auto rounded" />

        <div className="p-4 bg-zinc-900/90 border border-amber-500/30 rounded text-left">
          <p className="text-sm md:text-base text-amber-100 font-semibold leading-relaxed">
            {message}
          </p>
        </div>

        {trace && traceId && traceId !== "NONE" && (
          <div className="p-3 bg-zinc-900/70 border border-zinc-700 rounded text-left text-xs space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-amber-300 uppercase">
                Counterfeit Media Forensic Trace (Zero-PII)
              </span>
              <span className="text-[11px] text-zinc-400">{traceId}</span>
            </div>
            <p className="text-zinc-300 break-words">
              Medium: {trace.mediumLabel} ({trace.carrierChannel}, FS={trace.filesystemDetected})
            </p>
            {trace.lockMechanisms.length > 0 && (
              <p className="text-amber-200/90 break-words">
                Detected DRM: {trace.lockMechanisms.join(" | ")}
              </p>
            )}
            {result?.homebrewSpoofAttemptDetected && (
              <p className="text-red-400 font-bold break-words">
                Tamper Alert: Spoofed Homebrew flag rejected alongside active DRM lock.
              </p>
            )}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-zinc-400">
                Watermark Tag: {result?.drmWatermarkTag ?? "DRM"}
              </span>
              {consumerReportSummary && (
                <button
                  type="button"
                  onClick={handleCopyTrace}
                  className="px-2.5 py-1 bg-zinc-800 hover:bg-zinc-700 border border-amber-600/50 text-amber-200 rounded text-[11px] cursor-pointer"
                >
                  {copiedTrace ? "Copied Trace Report" : "Copy Trace Report"}
                </button>
              )}
            </div>
          </div>
        )}

        {isSwitchCartridge && onAcknowledge && (
          <div className="pt-1">
            <button
              type="button"
              onClick={onAcknowledge}
              className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-black font-bold uppercase tracking-wider rounded transition-all duration-200 active:scale-95 shadow-[0_0_20px_rgba(217,119,6,0.4)] cursor-pointer text-xs md:text-sm"
            >
              Continue to Christian/Babylonian Degraded Mode (13 Levels)
            </button>
          </div>
        )}

        <div className="text-[11px] text-zinc-400 space-y-1">
          <p>Authentic DRM-Free URL: {OFFICIAL_DRM_FREE_URL}</p>
          <p>License: GNU General Public License v3 (GPL v3)</p>
          <p>Anti-Tivoization &amp; Digital Sovereignty Guaranteed</p>
        </div>
      </div>
    </div>
  );
};

export const CopyleftEnforcement = {
  ...CopyleftEnforcementGeneral,
  NoticeComponent: CopyleftEnforcementNotice,
  DegradedGameComponent: OpossumSwitchDegradedGame,
  SwitchDegradedGame,
  check: evaluateCopyleftCompliance
};

export default CopyleftEnforcement;
