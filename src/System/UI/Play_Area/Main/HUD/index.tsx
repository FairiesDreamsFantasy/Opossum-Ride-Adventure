/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { GameLevel } from "../../../../../types";
import { GeminiSystem } from "../../../../AI/External/Gemini";

import { isOfflineDistroMode } from "../../../../Utilities/offlineDistro";

interface HUDProps {
  currentLevelId: number;
  currentLevel: GameLevel;
  playerZ: number;
  score: number;
  ticksEaten: number;
  Measured_Distance_Value: (meters: number) => string;
  getEdibleItemName: (levelId: number) => string;
  largeText?: boolean;
}

export const HUD: React.FC<HUDProps> = ({
  currentLevelId,
  currentLevel,
  playerZ,
  score,
  ticksEaten,
  Measured_Distance_Value,
  getEdibleItemName,
  largeText = false
}) => {
  const offlineDistro = isOfflineDistroMode();
  const [quotaStatus, setQuotaStatus] = React.useState(() => GeminiSystem.getQuotaStatus());

  React.useEffect(() => {
    const sync = () => setQuotaStatus(GeminiSystem.getQuotaStatus());
    sync();
    const unsub = GeminiSystem.subscribe(sync);
    const timer = window.setInterval(() => {
      const latest = GeminiSystem.getQuotaStatus();
      if (latest.retryAfterSec > 0 || latest.nextMinuteWindowRecoverySec > 0) {
        setQuotaStatus(latest);
      }
    }, 1000);
    return () => {
      unsub();
      window.clearInterval(timer);
    };
  }, []);

  const textSizeClass = largeText ? "text-base md:text-lg font-bold" : "text-xs md:text-sm";
  const isErrorOrExhausted =
    quotaStatus.healthStatus === "rpd_exhausted" ||
    quotaStatus.healthStatus === "limit_zero" ||
    quotaStatus.healthStatus === "auth_error";
  const isThrottled =
    quotaStatus.healthStatus === "rpm_throttled" ||
    quotaStatus.healthStatus === "tpm_throttled" ||
    quotaStatus.percent <= 25;

  const barColorClass = isErrorOrExhausted
    ? "bg-red-500"
    : isThrottled
    ? "bg-amber-400"
    : "bg-green-500";

  const statusTextClass = isErrorOrExhausted
    ? "text-red-300"
    : isThrottled
    ? "text-amber-300"
    : "text-green-200";

  const compactLabel =
    quotaStatus.healthStatus === "rpm_throttled"
      ? `RPM ${quotaStatus.retryAfterSec}s`
      : quotaStatus.healthStatus === "tpm_throttled"
      ? `TPM ${quotaStatus.retryAfterSec}s`
      : quotaStatus.healthStatus === "rpd_exhausted"
      ? "0% 429"
      : quotaStatus.healthStatus === "limit_zero"
      ? "LIM 0"
      : quotaStatus.healthStatus === "auth_error"
      ? "KEY ERR"
      : `${Math.round(quotaStatus.percent)}%`;

  const quotaTitle = `Key ${quotaStatus.keyBadge} · ${quotaStatus.healthLabel} · RPD: ${quotaStatus.rpd.remaining}/${quotaStatus.rpd.limit} · 60s RPM: ${quotaStatus.rpm.used}/${quotaStatus.rpm.limit}`;

  return (
    <div id="HUD_Container" className={offlineDistro ? "w-full flex justify-center shrink-0" : "w-full flex justify-end"}>
      <div
        id="Dashboard_Panel"
        className={
          offlineDistro
            ? `flex flex-wrap items-center justify-between gap-4 bg-black/95 px-4 py-1 border-b border-green-900/70 font-mono tabular-nums text-green-300 w-full ${textSizeClass}`
            : `flex flex-wrap items-center gap-4 bg-zinc-950/80 px-4 py-2 rounded-md border border-green-900 font-mono text-green-300 w-full md:w-auto shadow-md ${textSizeClass}`
        }
      >
        <div>
          LEVEL: <span className="text-white font-bold">{currentLevelId}</span>
        </div>
        <div className="border-l border-green-900/70 h-3.5" />
        <div>
          DISTANCE: <span className="text-white font-bold">{Measured_Distance_Value(playerZ)} / {Measured_Distance_Value(currentLevel.targetDistance)}</span>
        </div>
        <div className="border-l border-green-900/70 h-3.5" />
        <div>
          SCORE: <span className="text-white font-bold">{score}</span>
        </div>
        <div className="border-l border-green-900/70 h-3.5" />
        <div>
          {getEdibleItemName(currentLevelId).toUpperCase()}: <span className="text-green-200 font-bold">{ticksEaten}</span>
        </div>
        
        {GeminiSystem.isReady() && (
          <>
            <div className="border-l border-green-900 h-4" />
            <div className="flex items-center gap-2" title={quotaTitle} aria-label={quotaTitle}>
              <span className="text-[10px]">AI_QUOTA:</span>
              <div className="w-16 h-2 bg-green-950 border border-green-900 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${barColorClass}`} 
                  style={{ width: `${Math.max(0, Math.min(100, quotaStatus.percent))}%` }}
                />
              </div>
              <span className={`text-[10px] font-bold ${statusTextClass}`}>{compactLabel}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
