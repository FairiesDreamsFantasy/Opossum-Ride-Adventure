import React from "react";
import { OPOSSUM_UI_CONSTANTS } from "../../../General";
import type { QuotaStatusSnapshot } from "../../../../../AI/External/Gemini";

interface QuotaMeterProps {
  quota?: number;
  quotaStatus?: QuotaStatusSnapshot;
}

export const QuotaMeter: React.FC<QuotaMeterProps> = ({
  quota = OPOSSUM_UI_CONSTANTS.DEFAULT_QUOTA,
  quotaStatus
}) => {
  const effectivePct = quotaStatus ? Math.max(0, Math.min(100, quotaStatus.percent)) : Math.max(0, Math.min(100, quota));
  const health = quotaStatus?.healthStatus || "healthy";
  const isRed = health === "rpd_exhausted" || health === "limit_zero" || health === "auth_error";
  const isAmber = health === "rpm_throttled" || health === "tpm_throttled" || (health === "healthy" && effectivePct <= 25);

  const barColor = isRed
    ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
    : isAmber
    ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]"
    : "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]";

  const borderColor = isRed
    ? "border-red-700"
    : isAmber
    ? "border-amber-700"
    : "border-green-800";

  const labelTextColor = isRed
    ? "text-red-300"
    : isAmber
    ? "text-amber-300"
    : "text-green-300";

  return (
    <div
      id="Quota_Meter_Display"
      className={`mb-4 bg-black border ${borderColor} rounded p-3 flex flex-col gap-1.5 shadow-[0_0_10px_rgba(34,197,94,0.1)]`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-green-500 font-bold text-xs uppercase tracking-tighter">
          AI Quota {quotaStatus?.keyBadge ? `(${quotaStatus.keyBadge})` : ""}
        </span>
        <div className="flex-1 mx-2 bg-green-900/30 rounded-full h-3 overflow-hidden border border-green-900/50">
          <div
            className={`${barColor} h-full transition-all duration-500`}
            style={{ width: `${effectivePct}%` }}
          ></div>
        </div>
        <span className={`${labelTextColor} font-mono text-xs min-w-[44px] text-right font-bold`}>
          {Math.round(effectivePct)}%
        </span>
      </div>
      {quotaStatus && (
        <div className="flex flex-wrap items-center justify-between gap-1 text-[9px] font-mono text-zinc-400">
          <span className={labelTextColor}>{quotaStatus.healthLabel}</span>
          <span>
            RPD: {quotaStatus.rpd.remaining}/{quotaStatus.rpd.limit} · 60s RPM: {quotaStatus.rpm.used}/{quotaStatus.rpm.limit}
          </span>
        </div>
      )}
    </div>
  );
};
