/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Learn Game Arenas — Grand Palace Hall Scientific Acoustic Laboratory
 * Showcases all installed arenas with live Web Audio reverb testing (3 selectable probes:
 * Acoustic Clap Pulse, Surface Footstep, Moose Hoof), live Ambience & BGM previews,
 * Eyring-Norris & WASM Sabine RT60 decay curves, surface resonance & friction readouts,
 * and the unique Grand Palace Hall backdrop (20ft ceiling, checked B&W floor, 7-color
 * rainbow triangle paths, varying wall/door tile art, grand stairway to upstairs tatami
 * room, 24 unique bipedal Jill Opossums in gowns/aprons, and 16 Emperor Jack Opossums
 * carrying folded quilts upright up the stairway).
 */

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { ArrowLeft, Play, Search, VolumeX, Radio, Waves, Footprints } from "lucide-react";
import { SoundService } from "../../Sound";
import { playProceduralSound, speakWords, stopSpeaking } from "../../Sound/TTS";
import {
  getInstalledScientificArenas,
  ARENA_TAB_DEFINITIONS,
  ArenaTabCategory,
  ReverbProbeKind,
  ScientificArenaRecord
} from "./General";
import { ArenaTabControl } from "./Tab_Control";
import { AcousticLabBench } from "./Acoustic_Lab";
import { PalaceBackdrop, PalaceCompanionsBanner } from "./Palace_Scene";

export * from "./General";
export * from "./Tab_Control";
export * from "./Acoustic_Lab";
export * from "./Palace_Scene";

interface LearnGameArenasProps {
  onBackToLanding: () => void;
  onStartGame: () => void;
}

export const LearnGameArenas: React.FC<LearnGameArenasProps> = ({
  onBackToLanding,
  onStartGame
}) => {
  const allArenas = useMemo(() => getInstalledScientificArenas(), []);

  const [activeTab, setActiveTab] = useState<ArenaTabCategory>("gardens");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedArenaId, setSelectedArenaId] = useState<string>(allArenas[0]?.id || "garden");
  const [selectedProbe, setSelectedProbe] = useState<ReverbProbeKind>("clap");
  const [activeProbeKey, setActiveProbeKey] = useState<string | null>(null);
  const [activeAmbienceArenaId, setActiveAmbienceArenaId] = useState<string | null>(null);
  const [isBgmPlaying, setIsBgmPlaying] = useState<boolean>(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>("");

  const countsByTab = useMemo(() => {
    const counts: Record<ArenaTabCategory, number> = {
      gardens: 0,
      orchards: 0,
      farms_fields: 0,
      wilderness: 0,
      mines_quarry: 0,
      temples_manor: 0
    };
    for (const arena of allArenas) {
      counts[arena.tabCategory] += 1;
    }
    return counts;
  }, [allArenas]);

  const filteredArenas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length > 0) {
      return allArenas.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q) ||
          a.subFamilyLabel.toLowerCase().includes(q) ||
          a.surfaceType.toLowerCase().includes(q) ||
          a.reverbProfileLabel.toLowerCase().includes(q) ||
          a.ambientNoise.toLowerCase().includes(q)
      );
    }
    return allArenas.filter((a) => a.tabCategory === activeTab);
  }, [allArenas, activeTab, searchQuery]);

  const selectedArena = useMemo(() => {
    return (
      allArenas.find((a) => a.id === selectedArenaId) ||
      filteredArenas[0] ||
      allArenas[0]
    );
  }, [allArenas, selectedArenaId, filteredArenas]);

  const stopAllArenaAudio = useCallback(() => {
    try {
      SoundService.stopArenaAudio();
      stopSpeaking();
    } catch (e) {
      console.warn("Stop arena audio warning:", e);
    }
    setActiveAmbienceArenaId(null);
    setIsBgmPlaying(false);
    setLiveAnnouncement("Stopped all arena ambience, music, and speech.");
  }, []);

  // Ensure complete Web Audio cleanup when leaving Learn Game Arenas
  useEffect(() => {
    return () => {
      try {
        SoundService.stopArenaAudio();
        SoundService.setPlaceId("garden", false);
        stopSpeaking();
      } catch {
        // Ignore teardown warnings
      }
    };
  }, []);

  const handleBackToLanding = () => {
    stopAllArenaAudio();
    onBackToLanding();
  };

  const handleStartGame = () => {
    stopAllArenaAudio();
    playProceduralSound("chatter");
    onStartGame();
  };

  const handleTabChange = (nextTab: ArenaTabCategory) => {
    setActiveTab(nextTab);
    setSearchQuery("");
    const firstInTab = allArenas.find((a) => a.tabCategory === nextTab);
    if (firstInTab) {
      setSelectedArenaId(firstInTab.id);
    }
  };

  const ensureAudioReadyForArena = useCallback(async (arena: ScientificArenaRecord) => {
    const ctx = SoundService.getContext();
    if (ctx && ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        // Browser policy guard
      }
    }
    SoundService.setPlaceId(arena.id, false);
  }, []);

  const handleFireProbe = useCallback(
    async (arena: ScientificArenaRecord, probe: ReverbProbeKind) => {
      setSelectedArenaId(arena.id);
      const key = `${arena.id}:${probe}`;
      setActiveProbeKey(key);
      try {
        await ensureAudioReadyForArena(arena);
        if (probe === "clap") {
          await SoundService.playAcousticClapProbe(arena.recommendedWetness);
          setLiveAnnouncement(
            `Fired acoustic clap impulse in ${arena.name} using ${arena.reverbProfileLabel} reverb, Eyring RT60 ${arena.eyringRt60Seconds.toFixed(2)} seconds.`
          );
        } else if (probe === "footstep") {
          SoundService.playFootstep(arena.surfaceType);
          setLiveAnnouncement(
            `Played surface footstep in ${arena.name} on ${arena.surfaceType} with ${arena.reverbProfileLabel} reverb.`
          );
        } else {
          SoundService.playMooseHoofOnSurface(arena.lateralMooseSurface, "Bull", 0);
          setLiveAnnouncement(
            `Played moose hoof probe in ${arena.name} on ${arena.lateralMooseSurface} surface with ${arena.reverbProfileLabel} reverb.`
          );
        }
      } catch (e) {
        console.warn("Arena probe playback warning:", e);
      }

      window.setTimeout(() => {
        setActiveProbeKey((prev) => (prev === key ? null : prev));
      }, 650);
    },
    [ensureAudioReadyForArena]
  );

  const handleToggleAmbience = useCallback(
    async (arena: ScientificArenaRecord) => {
      setSelectedArenaId(arena.id);
      if (activeAmbienceArenaId === arena.id) {
        SoundService.stopArenaAudio();
        setActiveAmbienceArenaId(null);
        setIsBgmPlaying(false);
        setLiveAnnouncement(`Stopped live ambience for ${arena.name}.`);
        return;
      }

      try {
        await ensureAudioReadyForArena(arena);
        await SoundService.startArenaAmbience(arena.id, false);
        setActiveAmbienceArenaId(arena.id);
        setIsBgmPlaying(false);
        setLiveAnnouncement(`Started live ambience for ${arena.name}: ${arena.ambientType}.`);
      } catch (e) {
        console.warn("Arena ambience preview warning:", e);
      }
    },
    [activeAmbienceArenaId, ensureAudioReadyForArena]
  );

  const handleToggleBgm = useCallback(
    async (arena: ScientificArenaRecord) => {
      if (arena.hasIntentionalBgmSilence) return;
      setSelectedArenaId(arena.id);

      if (activeAmbienceArenaId === arena.id && isBgmPlaying) {
        SoundService.setMusicEnabled(false);
        setIsBgmPlaying(false);
        setLiveAnnouncement(`Stopped background music preview for ${arena.name}.`);
        return;
      }

      try {
        await ensureAudioReadyForArena(arena);
        await SoundService.startArenaAmbience(arena.id, true);
        setActiveAmbienceArenaId(arena.id);
        setIsBgmPlaying(true);
        setLiveAnnouncement(`Playing ambience and ${arena.bgmTrackLabel} music for ${arena.name}.`);
      } catch (e) {
        console.warn("Arena BGM preview warning:", e);
      }
    },
    [activeAmbienceArenaId, isBgmPlaying, ensureAudioReadyForArena]
  );

  const handleReadArenaInfo = useCallback((arena: ScientificArenaRecord) => {
    const summary = `${arena.name}. ${arena.longDescription} ${arena.accessibilityInfo} Reverb profile: ${arena.reverbProfileLabel}. Eyring reverberation time: ${arena.eyringRt60Seconds.toFixed(2)} seconds. ${arena.allowMoose ? "Moose are active here." : "Moose are excluded here."}`;
    speakWords(summary, true);
    setLiveAnnouncement(`Reading description for ${arena.name}. Press Control at any time to stop speech.`);
  }, []);

  const currentTabMeta =
    ARENA_TAB_DEFINITIONS.find((t) => t.id === activeTab) || ARENA_TAB_DEFINITIONS[0];

  return (
    <div
      id="Learn_Game_Arenas_Master_Container"
      className="relative min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between overflow-x-hidden font-sans selection:bg-amber-400 selection:text-zinc-950"
    >
      {/* Screen-Reader Live Status Region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Grand Palace Architectural & 40-Opossum Companion Background Layer */}
      <PalaceBackdrop />

      {/* Foreground Content */}
      <div className="relative z-10 flex-1 flex flex-col max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* Top Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b-2 border-amber-400/50 bg-zinc-950/85 backdrop-blur-md rounded-xl p-4 shadow-lg mb-6">
          <div className="flex items-center gap-3">
            <button
              id="btn-arenas-return-landing-header"
              type="button"
              onClick={handleBackToLanding}
              aria-label="Return to Opossum Ride Adventure Landing Page"
              className="cursor-pointer group px-4 py-2.5 rounded-lg bg-zinc-900 border-2 border-amber-400/60 hover:border-amber-300 text-amber-300 hover:text-amber-200 transition-colors duration-150 min-h-[44px] flex items-center gap-2 text-sm font-bold whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform shrink-0" />
              <span>Opossum Ride Adventure</span>
            </button>
            <span className="hidden sm:inline-block text-zinc-600" aria-hidden="true">
              |
            </span>
            <div className="hidden sm:block">
              <h1 className="text-xl font-extrabold text-amber-300 tracking-wide">
                The Grand Palace Hall: Learn Game Arenas
              </h1>
              <p className="text-xs text-zinc-300">
                Live Web Audio Reverb Probes, Environmental Ambience &amp; Scientific Biome Acoustics ({allArenas.length} Installed Arenas)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeAmbienceArenaId && (
              <button
                id="btn-arenas-stop-audio-header"
                type="button"
                onClick={stopAllArenaAudio}
                className="cursor-pointer px-4 py-2.5 rounded-lg bg-rose-950/90 hover:bg-rose-900 border border-rose-500/70 text-rose-100 font-bold text-xs tracking-wide transition-colors min-h-[44px] flex items-center gap-2 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-rose-300"
              >
                <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Stop Audio</span>
              </button>
            )}
            <button
              id="btn-arenas-start-game-header"
              type="button"
              onClick={handleStartGame}
              aria-label="Start Opossum Ride Adventure Game"
              className="cursor-pointer px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-extrabold text-sm tracking-wide uppercase transition-colors duration-150 min-h-[44px] flex items-center gap-2 whitespace-nowrap shrink-0 focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
              <span>Start Game</span>
            </button>
          </div>
        </header>

        {/* Grand Palace Hall & 40 Opossum Companions Banner */}
        <PalaceCompanionsBanner />

        {/* Interactive Palace Arena Acoustic Demonstration Table */}
        <main
          id="Learn_Game_Arenas_Interactive_Table"
          className="flex-1 bg-zinc-50 text-zinc-950 rounded-2xl p-4 sm:p-7 shadow-[0_10px_35px_rgba(0,0,0,0.65)] border-4 border-amber-400 relative"
          style={{
            boxShadow: "0 0 0 3px #18181b, 0 10px 40px rgba(0,0,0,0.8)"
          }}
        >
          {/* Decorative Corner Accents */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-600" aria-hidden="true" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-600" aria-hidden="true" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-600" aria-hidden="true" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-600" aria-hidden="true" />

          {/* Table Header */}
          <div className="text-center mb-5 max-w-3xl mx-auto">
            <div className="text-xs font-mono font-semibold text-amber-800 tracking-wide">
              Installed Arena Acoustic Laboratory · {allArenas.length} Verified Biomes &amp; Subarenas
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 mt-1 tracking-tight text-balance">
              Arena Reverb, Ambience &amp; Surface Physics Bench
            </h2>
            <p className="text-xs sm:text-sm text-zinc-700 mt-1.5 leading-relaxed">
              Select any installed arena below to test its live Web Audio impulse-response convolver with three acoustic probes, audition its procedural ambience, and inspect real Eyring-Norris and WebAssembly Sabine decay measurements.
            </p>
          </div>

          {/* Search Filter Bar */}
          <div className="max-w-xl mx-auto mb-5">
            <label htmlFor="arena-search-input" className="sr-only">
              Search installed arenas by name, surface, reverb profile, or ambience
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="arena-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter all 107 arenas by name, surface, reverb, or biome (e.g. Simulated Salt Mine, Orchid, Obsidian)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border-2 border-zinc-300 focus:border-amber-500 text-zinc-900 placeholder:text-zinc-500 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300 min-h-[44px]"
              />
            </div>
          </div>

          {/* Accessible Category Tabs */}
          {!searchQuery.trim() && (
            <ArenaTabControl
              activeTab={activeTab}
              onTabChange={handleTabChange}
              countsByTab={countsByTab}
            />
          )}

          {/* Featured Live Scientific Acoustic Bench for Currently Selected Arena */}
          {selectedArena && (
            <AcousticLabBench
              arena={selectedArena}
              selectedProbe={selectedProbe}
              onSelectProbe={setSelectedProbe}
              onFireProbe={handleFireProbe}
              activeProbeKey={activeProbeKey}
              activeAmbienceArenaId={activeAmbienceArenaId}
              isBgmPlaying={isBgmPlaying}
              onToggleAmbience={handleToggleAmbience}
              onToggleBgm={handleToggleBgm}
              onStopAllAudio={stopAllArenaAudio}
              onReadArenaInfo={handleReadArenaInfo}
            />
          )}

          {/* Arena Cards Grid */}
          <div
            id={currentTabMeta.panelId}
            role="tabpanel"
            aria-labelledby={`arena-tab-btn-${currentTabMeta.id}`}
            tabIndex={0}
            className="focus:outline-none"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-zinc-700 font-mono tabular-nums">
              <span>
                {searchQuery.trim()
                  ? `Showing ${filteredArenas.length} matching arenas for "${searchQuery.trim()}"`
                  : `${currentTabMeta.label}: ${filteredArenas.length} installed arenas`}
              </span>
              <span>Click any arena to inspect its decay curve in the bench above</span>
            </div>

            {filteredArenas.length === 0 ? (
              <div className="bg-zinc-900 text-zinc-200 rounded-xl p-8 text-center border border-zinc-700">
                <p className="text-sm font-semibold">No installed arenas matched &ldquo;{searchQuery}&rdquo;.</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-3 cursor-pointer px-4 py-2 rounded-lg bg-amber-400 text-zinc-950 font-bold text-xs min-h-[40px]"
                >
                  Clear Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredArenas.map((arena) => {
                  const isSelected = selectedArena?.id === arena.id;
                  const isAmbPlaying = activeAmbienceArenaId === arena.id;
                  const isProbing = activeProbeKey === `${arena.id}:${selectedProbe}`;

                  return (
                    <article
                      key={arena.id}
                      className={`rounded-xl p-4 flex flex-col justify-between transition-colors duration-150 border-2 ${
                        isSelected
                          ? "bg-zinc-900 text-zinc-100 border-amber-400 shadow-lg"
                          : "bg-zinc-950 text-zinc-100 border-zinc-800 hover:border-amber-400/70"
                      }`}
                    >
                      <div className="space-y-2">
                        {/* Unboxed typographic kicker metadata */}
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-400 tabular-nums">
                          <span className="truncate">{arena.subFamilyLabel}</span>
                          <span className="text-amber-300 shrink-0">RT60 {arena.eyringRt60Seconds.toFixed(2)}s</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedArenaId(arena.id)}
                          className="cursor-pointer text-left w-full group focus:outline-none focus:underline"
                        >
                          <h4 className="font-bold text-base text-white group-hover:text-amber-300 transition-colors leading-snug">
                            {arena.name}
                          </h4>
                        </button>

                        <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
                          {arena.description}
                        </p>

                        {/* Compact Scientific Spec Summary */}
                        <div className="pt-1.5 border-t border-zinc-800/90 text-[11px] font-mono text-zinc-400 space-y-1 tabular-nums">
                          <div className="truncate">
                            <span className="text-zinc-500">Reverb:</span>{" "}
                            <span className="text-amber-200">{arena.reverbProfileLabel}</span>
                          </div>
                          <div className="truncate">
                            <span className="text-zinc-500">Surface:</span>{" "}
                            <span className="text-zinc-200">{arena.surfaceType}</span>
                          </div>
                          <div className="flex flex-wrap gap-x-2 text-zinc-400">
                            <span>μk {arena.kineticFrictionMu.toFixed(2)}</span>
                            <span aria-hidden="true">·</span>
                            <span>{arena.ambientTempC.toFixed(0)}°C</span>
                            <span aria-hidden="true">·</span>
                            <span className={arena.allowMoose ? "text-emerald-300" : "text-amber-300"}>
                              {arena.allowMoose ? "Moose Active" : "Moose-Free"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Inline Real Web Audio Test Actions */}
                      <div className="mt-4 pt-3 border-t border-zinc-800 grid grid-cols-3 gap-1.5">
                        <button
                          id={`btn-card-reverb-${arena.id}`}
                          type="button"
                          onClick={() => handleFireProbe(arena, selectedProbe)}
                          aria-label={`Test reverb in ${arena.name}`}
                          className={`cursor-pointer px-2 py-2 rounded-md text-[11px] font-bold min-h-[40px] flex items-center justify-center gap-1 transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-amber-300 ${
                            isProbing
                              ? "bg-amber-400 text-zinc-950"
                              : "bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40"
                          }`}
                        >
                          <Radio className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Reverb</span>
                        </button>

                        <button
                          id={`btn-card-step-${arena.id}`}
                          type="button"
                          onClick={() => handleFireProbe(arena, "footstep")}
                          aria-label={`Test footstep in ${arena.name}`}
                          className="cursor-pointer px-2 py-2 rounded-md text-[11px] font-bold min-h-[40px] flex items-center justify-center gap-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-amber-300"
                        >
                          <Footprints className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Step</span>
                        </button>

                        <button
                          id={`btn-card-ambience-${arena.id}`}
                          type="button"
                          aria-pressed={isAmbPlaying}
                          onClick={() => handleToggleAmbience(arena)}
                          aria-label={`${isAmbPlaying ? "Stop" : "Test"} ambience in ${arena.name}`}
                          className={`cursor-pointer px-2 py-2 rounded-md text-[11px] font-bold min-h-[40px] flex items-center justify-center gap-1 transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-emerald-300 ${
                            isAmbPlaying
                              ? "bg-emerald-500 text-zinc-950"
                              : "bg-emerald-950/70 hover:bg-emerald-900/70 text-emerald-200 border border-emerald-500/50"
                          }`}
                        >
                          <Waves className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{isAmbPlaying ? "Stop" : "Amb."}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </main>

        {/* Bottom Footer */}
        <footer className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-950/85 border border-amber-400/35 rounded-xl p-4 backdrop-blur-md">
          <div className="text-xs text-zinc-300 text-center sm:text-left">
            <span>Press </span>
            <kbd className="px-1.5 py-0.5 bg-zinc-800 text-amber-300 rounded border border-zinc-700 font-mono text-[11px]">
              Ctrl
            </kbd>
            <span> at any time to immediately cancel active speech announcements. Leaving this hall stops all live ambience automatically.</span>
          </div>

          <button
            id="btn-arenas-start-game-footer"
            type="button"
            onClick={handleStartGame}
            aria-label="Start Playing Opossum Ride Adventure"
            className="w-full sm:w-auto px-8 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-zinc-950 font-black text-sm tracking-wider uppercase transition-colors duration-150 min-h-[44px] flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-amber-300"
          >
            <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
            <span>Start Game</span>
          </button>
        </footer>
      </div>
    </div>
  );
};

export default LearnGameArenas;
