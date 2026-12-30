/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Interactive Grand Palace Hall Scene Banner & 40-Opossum Companion Inspector
 * Enables sighted and screen-reader users to explore all 24 Jill Opossums,
 * all 16 Emperor Jack Opossums bringing quilts to the upstairs tatami room,
 * the 6 palace wall/door tile artworks, and the 7-color rainbow triangle paths.
 */

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Crown, Sparkles } from "lucide-react";
import {
  PALACE_HALL_CONFIG,
  PALACE_JILL_OPOSSUMS,
  PALACE_JACK_EMPEROR_OPOSSUMS,
  PALACE_TILE_ARTWORKS,
  RAINBOW_TRIANGLE_PATH_COLORS
} from "./PalaceCharacters";
import { JillOpossumFigure, JackEmperorOpossumFigure } from "./PalaceBackdrop";

export const PalaceCompanionsBanner: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [rosterView, setRosterView] = useState<"jills" | "jacks" | "tiles">("jills");

  return (
    <section
      id="Learn_Game_Arenas_Palace_Banner"
      aria-label="Grand Palace Hall Setting and 40 Opossum Companions"
      className="mb-6 bg-zinc-950/88 border border-amber-400/50 rounded-xl p-4 sm:p-5 shadow-lg backdrop-blur-md"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-4xl">
          <div className="flex items-center gap-2 text-amber-300">
            <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <h2 className="text-sm font-bold tracking-wider uppercase">
              {PALACE_HALL_CONFIG.hallName}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
            Beneath a <strong className="text-amber-200">{PALACE_HALL_CONFIG.ceilingHeightFeet}-foot vaulted palace ceiling</strong> lined with walls and arched doors of varying ceramic tile art, a{" "}
            <strong className="text-white">checked black-and-white marble floor</strong> is crossed by{" "}
            <strong className="text-amber-200">rugged 7-color rainbow paths woven with arranged triangles</strong>.{" "}
            <strong className="text-rose-200">{PALACE_HALL_CONFIG.jillOpossumCount} unique bipedal Jill Opossums</strong> in full family-friendly gowns and aprons greet travelers across the hall while{" "}
            <strong className="text-emerald-200">{PALACE_HALL_CONFIG.jackEmperorOpossumCount} upright Emperor Jack Opossums</strong> in imperial robes carry folded quilts up the grand stairway to the{" "}
            <strong className="text-amber-200">upstairs tatami room</strong>.
          </p>

          {/* Clean unboxed typographic architectural metadata */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs font-mono text-zinc-400 tabular-nums">
            <span>20 ft Ceiling</span>
            <span aria-hidden="true">·</span>
            <span>B&amp;W Checkered Floor</span>
            <span aria-hidden="true">·</span>
            <span>7-Color Triangle Runners</span>
            <span aria-hidden="true">·</span>
            <span>24 Jill Opossums</span>
            <span aria-hidden="true">·</span>
            <span>16 Emperor Jack Opossums</span>
            <span aria-hidden="true">·</span>
            <span>6 Tile Art Panels</span>
          </div>
        </div>

        <button
          id="btn-toggle-palace-roster"
          type="button"
          aria-expanded={expanded}
          aria-controls="Palace_Companions_Drawer"
          onClick={() => setExpanded((prev) => !prev)}
          className="cursor-pointer shrink-0 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-amber-400/60 text-amber-200 font-bold text-xs sm:text-sm transition-colors min-h-[44px] flex items-center justify-center gap-2 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-amber-300"
        >
          <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{expanded ? "Hide Palace Gallery" : "Inspect Palace & 40 Opossums"}</span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Expandable Accessible Gallery for all 24 Jills, 16 Emperor Jacks, and 6 Tile Artworks */}
      {expanded && (
        <div
          id="Palace_Companions_Drawer"
          className="mt-5 pt-4 border-t border-zinc-800 space-y-4"
        >
          {/* 7-Color Rainbow Triangle Strip Swatch Reference */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300">
            <span className="font-semibold text-amber-200">7-Color Rainbow Triangle Paths:</span>
            {RAINBOW_TRIANGLE_PATH_COLORS.map((color) => (
              <span key={color.name} className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                <svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true">
                  <polygon points="0,10 6,0 12,10" fill={color.hex} />
                </svg>
                <span>{color.name}</span>
              </span>
            ))}
          </div>

          {/* Segmented Gallery Switcher */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Palace Gallery Sections">
            <button
              type="button"
              role="tab"
              aria-selected={rosterView === "jills"}
              onClick={() => setRosterView("jills")}
              className={`cursor-pointer px-4 py-2 rounded-md text-xs font-bold transition-colors min-h-[40px] whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-amber-300 ${
                rosterView === "jills"
                  ? "bg-amber-400 text-zinc-950"
                  : "bg-zinc-900 text-zinc-300 border border-zinc-700 hover:bg-zinc-800"
              }`}
            >
              24 Jill Opossums (Gowns &amp; Aprons)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={rosterView === "jacks"}
              onClick={() => setRosterView("jacks")}
              className={`cursor-pointer px-4 py-2 rounded-md text-xs font-bold transition-colors min-h-[40px] whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-amber-300 ${
                rosterView === "jacks"
                  ? "bg-amber-400 text-zinc-950"
                  : "bg-zinc-900 text-zinc-300 border border-zinc-700 hover:bg-zinc-800"
              }`}
            >
              16 Emperor Jack Opossums (Stairway Quilts)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={rosterView === "tiles"}
              onClick={() => setRosterView("tiles")}
              className={`cursor-pointer px-4 py-2 rounded-md text-xs font-bold transition-colors min-h-[40px] whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-amber-300 ${
                rosterView === "tiles"
                  ? "bg-amber-400 text-zinc-950"
                  : "bg-zinc-900 text-zinc-300 border border-zinc-700 hover:bg-zinc-800"
              }`}
            >
              6 Wall &amp; Door Tile Artworks
            </button>
          </div>

          {rosterView === "jills" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-96 overflow-y-auto pr-1">
              {PALACE_JILL_OPOSSUMS.map((jill) => (
                <div
                  key={jill.id}
                  className="bg-zinc-900/90 border border-zinc-800 rounded-lg p-3 flex items-center gap-3"
                >
                  <svg viewBox="-32 -40 64 90" className="w-12 h-16 shrink-0" aria-hidden="true">
                    <JillOpossumFigure jill={{ ...jill, sceneX: 0, sceneY: 0, scale: 1 }} />
                  </svg>
                  <div className="min-w-0 text-xs">
                    <div className="font-bold text-amber-200 truncate">
                      #{jill.number} {jill.name}
                    </div>
                    <div className="text-zinc-300 truncate">{jill.gownName}</div>
                    <div className="text-[11px] text-zinc-400 font-mono truncate">
                      {jill.furColor} · {jill.posture}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {rosterView === "jacks" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-96 overflow-y-auto pr-1">
              {PALACE_JACK_EMPEROR_OPOSSUMS.map((jack) => (
                <div
                  key={jack.id}
                  className="bg-zinc-900/90 border border-zinc-800 rounded-lg p-3 flex items-center gap-3"
                >
                  <svg viewBox="-32 -42 68 90" className="w-12 h-16 shrink-0" aria-hidden="true">
                    <JackEmperorOpossumFigure jack={{ ...jack, sceneX: 0, sceneY: 0, scale: 1 }} />
                  </svg>
                  <div className="min-w-0 text-xs">
                    <div className="font-bold text-amber-200 truncate">
                      #{jack.number} {jack.name}
                    </div>
                    <div className="text-zinc-300 truncate">{jack.quiltName}</div>
                    <div className="text-[11px] text-zinc-400 font-mono truncate">
                      Step {jack.stairStep}/16 · {jack.furColor}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {rosterView === "tiles" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PALACE_TILE_ARTWORKS.map((art) => (
                <div key={art.id} className="bg-zinc-900/90 border border-zinc-800 rounded-lg p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-amber-200">{art.title}</span>
                    <span
                      className="w-4 h-4 rounded-sm border border-amber-300/60 shrink-0"
                      style={{ backgroundColor: art.primaryHex }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[11px] text-zinc-300 leading-relaxed">{art.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default PalaceCompanionsBanner;
