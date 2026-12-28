/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Scientific Arena Acoustic Laboratory Bench
 * Provides real Web Audio testing for any selected installed arena:
 * - Three selectable reverb probes: Acoustic Clap Pulse, Surface Footstep, and Moose Hoof
 * - Live Ambience Toggle (starts/stops real arena procedural ambience)
 * - Live BGM Toggle (respects intentional silence in Floor Foyer, Mountains, and Mines)
 * - Live SVG Eyring-Norris & WASM Sabine RT60 Energy Decay Plot + Early Reflection Impulse Spikes
 * - Real computed acoustics, surface resonance, Coulomb friction, and ecology telemetry
 */

import React from "react";
import { Volume2, VolumeX, Waves, Footprints, Music, Radio, Speech } from "lucide-react";
import { ScientificArenaRecord, ReverbProbeKind } from "../General";

interface AcousticLabBenchProps {
  arena: ScientificArenaRecord;
  selectedProbe: ReverbProbeKind;
  onSelectProbe: (probe: ReverbProbeKind) => void;
  onFireProbe: (arena: ScientificArenaRecord, probe: ReverbProbeKind) => void;
  activeProbeKey: string | null;
  activeAmbienceArenaId: string | null;
  isBgmPlaying: boolean;
  onToggleAmbience: (arena: ScientificArenaRecord) => void;
  onToggleBgm: (arena: ScientificArenaRecord) => void;
  onStopAllAudio: () => void;
  onReadArenaInfo: (arena: ScientificArenaRecord) => void;
}

/**
 * Pure mathematical SVG plot of the Schroeder / Eyring-Norris (-60 dB) reverberation decay curve
 * alongside the WebAssembly Sabine RT60 curve and the 4 early reflection delay taps (ms).
 */
const ImpulseDecayChart: React.FC<{ arena: ScientificArenaRecord }> = ({ arena }) => {
  const width = 460;
  const height = 148;
  const padL = 44;
  const padR = 16;
  const padT = 14;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxTimeSec = Math.max(2.0, Math.ceil(Math.max(arena.eyringRt60Seconds, arena.sabineWasmRt60Seconds) * 1.15));

  const xForTime = (tSec: number) => padL + (Math.min(tSec, maxTimeSec) / maxTimeSec) * plotW;
  const yForDb = (db: number) => padT + (Math.max(0, Math.min(60, -db)) / 60) * plotH;

  const eyringEndX = xForTime(arena.eyringRt60Seconds);
  const sabineEndX = xForTime(arena.sabineWasmRt60Seconds);

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-mono text-zinc-400">
        <span className="text-zinc-200 font-semibold">Reverberation Decay Envelope (0 dB to -60 dB)</span>
        <span className="tabular-nums">
          Solid: Eyring {arena.eyringRt60Seconds.toFixed(2)}s · Dashed: WASM Sabine {arena.sabineWasmRt60Seconds.toFixed(2)}s
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-36"
        role="img"
        aria-label={`Acoustic decay curve for ${arena.name}: Eyring RT60 ${arena.eyringRt60Seconds.toFixed(2)} seconds, WASM Sabine RT60 ${arena.sabineWasmRt60Seconds.toFixed(2)} seconds`}
      >
        {/* Horizontal dB grid lines */}
        {[0, -20, -40, -60].map((db) => {
          const y = yForDb(db);
          return (
            <g key={db}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#27272a" strokeWidth="1" />
              <text x={padL - 6} y={y + 3.5} textAnchor="end" fill="#a1a1aa" fontSize="10" fontFamily="monospace">
                {db} dB
              </text>
            </g>
          );
        })}

        {/* Vertical time markers */}
        {[0, 0.25, 0.5, 0.75, 1.0].map((frac) => {
          const t = frac * maxTimeSec;
          const x = xForTime(t);
          return (
            <g key={frac}>
              <line x1={x} y1={padT} x2={x} y2={height - padB} stroke="#1f2937" strokeWidth="1" />
              <text x={x} y={height - 8} textAnchor="middle" fill="#a1a1aa" fontSize="10" fontFamily="monospace">
                {t.toFixed(1)}s
              </text>
            </g>
          );
        })}

        {/* Early reflection impulse taps (first 4 wall/terrain reflections in ms) */}
        {arena.earlyDelayMs.map((delayMs, idx) => {
          const x = xForTime(delayMs / 1000);
          const peakDb = -(idx * 4.5 + 3);
          return (
            <line
              key={`er-${idx}`}
              x1={x}
              y1={height - padB}
              x2={x}
              y2={yForDb(peakDb)}
              stroke="#38bdf8"
              strokeWidth="2"
              opacity="0.85"
            />
          );
        })}

        {/* WASM Sabine RT60 dashed theoretical line */}
        <line
          x1={padL}
          y1={yForDb(0)}
          x2={sabineEndX}
          y2={yForDb(-60)}
          stroke="#94a3b8"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />

        {/* Eyring-Norris RT60 primary empirical line */}
        <polygon
          points={`${padL},${yForDb(0)} ${eyringEndX},${yForDb(-60)} ${padL},${yForDb(-60)}`}
          fill="rgba(245, 158, 11, 0.14)"
        />
        <line
          x1={padL}
          y1={yForDb(0)}
          x2={eyringEndX}
          y2={yForDb(-60)}
          stroke="#f59e0b"
          strokeWidth="2.4"
        />

        {/* RT60 intersection marker */}
        <circle cx={eyringEndX} cy={yForDb(-60)} r="3.5" fill="#fbbf24" />
      </svg>
    </div>
  );
};

export const AcousticLabBench: React.FC<AcousticLabBenchProps> = ({
  arena,
  selectedProbe,
  onSelectProbe,
  onFireProbe,
  activeProbeKey,
  activeAmbienceArenaId,
  isBgmPlaying,
  onToggleAmbience,
  onToggleBgm,
  onStopAllAudio,
  onReadArenaInfo
}) => {
  const isAmbienceActive = activeAmbienceArenaId === arena.id;

  const probeOptions: ReadonlyArray<{
    id: ReverbProbeKind;
    label: string;
    detail: string;
  }> = [
    {
      id: "clap",
      label: "Acoustic Clap Pulse",
      detail: "Broadband transient impulse through live ConvolverNode"
    },
    {
      id: "footstep",
      label: "Surface Footstep",
      detail: `Opossum footing calibrated to ${arena.surfaceType}`
    },
    {
      id: "moose_hoof",
      label: "Moose Hoof",
      detail: `Lateral hoof acoustics on ${arena.lateralMooseSurface}`
    }
  ];

  return (
    <section
      id="Learn_Game_Arenas_Acoustic_Lab_Bench"
      aria-label={`Live Scientific Acoustic Bench for ${arena.name}`}
      className="mb-6 bg-zinc-900 text-zinc-100 border-2 border-amber-400/70 rounded-xl p-4 sm:p-6 shadow-xl"
    >
      {/* Top Bench Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-zinc-800">
        <div className="space-y-1.5">
          <div className="text-xs font-mono text-amber-300">
            {arena.subFamilyLabel} · Place ID: {arena.id}
            {arena.tickFree ? " · Tick-Free Sanctuary" : ""}
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            {arena.name}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 max-w-3xl leading-relaxed">
            {arena.longDescription}
          </p>
          <p className="text-xs text-zinc-400 leading-relaxed">
            <strong className="text-zinc-200">Spatial Accessibility:</strong> {arena.accessibilityInfo}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            id="btn-lab-read-arena-info"
            type="button"
            onClick={() => onReadArenaInfo(arena)}
            className="cursor-pointer px-3.5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-zinc-100 text-xs font-bold min-h-[44px] flex items-center gap-2 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-amber-300"
          >
            <Speech className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span>Read Arena Info</span>
          </button>

          <button
            id="btn-lab-stop-all-audio"
            type="button"
            onClick={onStopAllAudio}
            className="cursor-pointer px-3.5 py-2.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 border border-rose-500/60 text-rose-100 text-xs font-bold min-h-[44px] flex items-center gap-2 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-rose-300"
          >
            <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Stop All Audio</span>
          </button>
        </div>
      </div>

      {/* Main Split: Interactive Audio Probes & Controls + Decay Graph & Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
        {/* Left Column: 3 Reverb Probes + Ambience + BGM */}
        <div className="lg:col-span-6 space-y-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
              1. Select &amp; Fire Reverb Probe ({arena.reverbProfileLabel})
            </div>

            {/* Segmented Probe Selector */}
            <div
              role="radiogroup"
              aria-label="Reverb Test Probe Type"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2"
            >
              {probeOptions.map((probe) => {
                const isSelected = selectedProbe === probe.id;
                return (
                  <button
                    key={probe.id}
                    id={`btn-select-probe-${probe.id}`}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectProbe(probe.id)}
                    className={`cursor-pointer px-3 py-2.5 rounded-lg text-xs font-bold transition-colors min-h-[44px] text-left focus:outline-none focus:ring-2 focus:ring-amber-300 ${
                      isSelected
                        ? "bg-amber-400 text-zinc-950 border border-amber-300"
                        : "bg-zinc-950 text-zinc-200 border border-zinc-700 hover:border-amber-400/60"
                    }`}
                  >
                    <div className="truncate">{probe.label}</div>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-zinc-400">
              {probeOptions.find((p) => p.id === selectedProbe)?.detail}
              {selectedProbe === "moose_hoof" && !arena.allowMoose
                ? " (Note: Moose are excluded from spawning in this arena during gameplay, but you can still audition hoof reverberation here.)"
                : ""}
            </p>

            {/* Primary Fire Selected Probe + Quick 3-Probe Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                id="btn-fire-selected-probe"
                type="button"
                onClick={() => onFireProbe(arena, selectedProbe)}
                className={`cursor-pointer px-5 py-2.5 rounded-lg font-extrabold text-xs sm:text-sm min-h-[44px] flex items-center gap-2 whitespace-nowrap transition-transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-300 ${
                  activeProbeKey === `${arena.id}:${selectedProbe}`
                    ? "bg-amber-300 text-zinc-950"
                    : "bg-amber-400 hover:bg-amber-300 text-zinc-950"
                }`}
              >
                <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {activeProbeKey === `${arena.id}:${selectedProbe}`
                    ? "Testing Reverb..."
                    : `Test Reverb (${probeOptions.find((p) => p.id === selectedProbe)?.label})`}
                </span>
              </button>

              <button
                id="btn-quick-footstep-probe"
                type="button"
                onClick={() => onFireProbe(arena, "footstep")}
                className="cursor-pointer px-3.5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-zinc-100 text-xs font-bold min-h-[44px] flex items-center gap-1.5 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-amber-300"
              >
                <Footprints className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                <span>Test Footstep</span>
              </button>
            </div>
          </div>

          {/* 2. Ambience & BGM Live Controls */}
          <div className="pt-3 border-t border-zinc-800 space-y-2.5">
            <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
              2. Live Environmental Ambience &amp; Music
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                id="btn-toggle-arena-ambience"
                type="button"
                aria-pressed={isAmbienceActive}
                onClick={() => onToggleAmbience(arena)}
                className={`cursor-pointer px-4 py-2.5 rounded-lg font-bold text-xs sm:text-sm min-h-[44px] flex items-center gap-2 whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-300 ${
                  isAmbienceActive
                    ? "bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
                    : "bg-emerald-950/70 text-emerald-200 border border-emerald-500/60 hover:bg-emerald-900/70"
                }`}
              >
                <Waves className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isAmbienceActive ? "Stop Ambience" : "Test Ambience"}</span>
              </button>

              <button
                id="btn-toggle-arena-bgm"
                type="button"
                disabled={arena.hasIntentionalBgmSilence}
                aria-pressed={isAmbienceActive && isBgmPlaying}
                onClick={() => onToggleBgm(arena)}
                className={`px-4 py-2.5 rounded-lg font-bold text-xs sm:text-sm min-h-[44px] flex items-center gap-2 whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-sky-300 ${
                  arena.hasIntentionalBgmSilence
                    ? "bg-zinc-950 text-zinc-500 border border-zinc-800 cursor-not-allowed"
                    : isAmbienceActive && isBgmPlaying
                    ? "cursor-pointer bg-sky-400 text-zinc-950 hover:bg-sky-300"
                    : "cursor-pointer bg-sky-950/70 text-sky-200 border border-sky-500/60 hover:bg-sky-900/70"
                }`}
              >
                <Music className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {arena.hasIntentionalBgmSilence
                    ? "BGM Silent by Design"
                    : isAmbienceActive && isBgmPlaying
                    ? "Stop Arena BGM"
                    : "Preview Arena BGM"}
                </span>
              </button>
            </div>

            <div className="text-xs text-zinc-400 font-mono">
              Ambience Engine: <span className="text-zinc-200">{arena.ambientType}</span> · Theme:{" "}
              <span className="text-zinc-200">{arena.ambientNoise}</span> · BGM:{" "}
              <span className="text-zinc-200">{arena.bgmTrackLabel}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Live Mathematical Decay Curve + Quantitative Metrics */}
        <div className="lg:col-span-6 space-y-3">
          <ImpulseDecayChart arena={arena} />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 font-mono tabular-nums text-xs">
            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <div className="text-[10px] text-zinc-400 uppercase">Eyring RT60</div>
              <div className="text-base font-bold text-amber-300">{arena.eyringRt60Seconds.toFixed(2)} s</div>
              <div className="text-[10px] text-zinc-500">Wetness {Math.round(arena.recommendedWetness * 100)}%</div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <div className="text-[10px] text-zinc-400 uppercase">WASM Sabine</div>
              <div className="text-base font-bold text-zinc-100">{arena.sabineWasmRt60Seconds.toFixed(2)} s</div>
              <div className="text-[10px] text-zinc-500">α = {arena.meanAbsorptionAlpha.toFixed(2)}</div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <div className="text-[10px] text-zinc-400 uppercase">Helmholtz f_H</div>
              <div className="text-base font-bold text-sky-300">{arena.helmholtzHz.toFixed(2)} Hz</div>
              <div className="text-[10px] text-zinc-500">{arena.volumeM3.toLocaleString()} m³</div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <div className="text-[10px] text-zinc-400 uppercase">Coulomb Friction</div>
              <div className="text-sm font-bold text-zinc-100">
                μk {arena.kineticFrictionMu.toFixed(2)} / μs {arena.staticFrictionMu.toFixed(2)}
              </div>
              <div className="text-[10px] text-zinc-500">Wind drag {arena.windResistanceFactor.toFixed(2)}</div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <div className="text-[10px] text-zinc-400 uppercase">Surface Resonance</div>
              <div className="text-sm font-bold text-zinc-100">
                {arena.surfaceResonanceHz} Hz (Q {arena.surfaceResonanceQ.toFixed(1)})
              </div>
              <div className="text-[10px] text-zinc-500">Thud {arena.surfaceThudHz} Hz</div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">
              <div className="text-[10px] text-zinc-400 uppercase">Climate &amp; Ecology</div>
              <div className="text-sm font-bold text-zinc-100">{arena.ambientTempC.toFixed(1)} °C</div>
              <div className="text-[10px] text-zinc-500">
                {arena.allowMoose ? "Moose Active" : "Moose Excluded"} ·{" "}
                {arena.allowMonkeys ? `Monkeys (${arena.monkeyBiome})` : "No Monkeys"}
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-[11px] font-mono text-zinc-300 flex flex-wrap gap-x-4 gap-y-1 tabular-nums">
            <span>
              Early Reflections: [{arena.earlyDelayMs.map((d) => `${d.toFixed(1)}ms`).join(", ")}]
            </span>
            <span>
              Lateral Lanes (L/C/R): {arena.lateralLaneSurfaces.join(" / ")}
            </span>
            {arena.hasAquaticRefuge && (
              <span className="text-sky-300">Aquatic Moose Refuge: {arena.aquaticBodyType}</span>
            )}
            {!arena.allowMoose && arena.mooseExclusionReason && (
              <span className="text-amber-300">{arena.mooseExclusionReason}</span>
            )}
            <span>
              Feral Pigs: {arena.allowFeralPigs ? `Density ${(arena.baseFeralPigDensity * 100).toFixed(0)}%` : "Excluded"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcousticLabBench;
