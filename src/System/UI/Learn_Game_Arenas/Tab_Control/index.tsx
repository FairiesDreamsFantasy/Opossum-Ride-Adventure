/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { ARENA_TAB_DEFINITIONS, ArenaTabCategory } from "../General";

interface ArenaTabControlProps {
  activeTab: ArenaTabCategory;
  onTabChange: (tab: ArenaTabCategory) => void;
  countsByTab: Record<ArenaTabCategory, number>;
}

export const ArenaTabControl: React.FC<ArenaTabControlProps> = ({
  activeTab,
  onTabChange,
  countsByTab
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex = currentIndex;
    const len = ARENA_TAB_DEFINITIONS.length;
    if (e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % len;
      e.preventDefault();
    } else if (e.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + len) % len;
      e.preventDefault();
    } else if (e.key === "Home") {
      nextIndex = 0;
      e.preventDefault();
    } else if (e.key === "End") {
      nextIndex = len - 1;
      e.preventDefault();
    }

    if (nextIndex !== currentIndex) {
      const nextTab = ARENA_TAB_DEFINITIONS[nextIndex].id;
      onTabChange(nextTab);
      const targetBtn = document.getElementById(`arena-tab-btn-${nextTab}`);
      targetBtn?.focus();
    }
  };

  return (
    <nav
      id="Learn_Game_Arenas_Tab_Nav"
      aria-label="Arena Categories Navigation"
      className="w-full mb-6 border-b border-amber-500/40 pb-3"
    >
      <div
        role="tablist"
        aria-label="Installed Arena Category Tabs"
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
      >
        {ARENA_TAB_DEFINITIONS.map((tab, idx) => {
          const isSelected = activeTab === tab.id;
          const count = countsByTab[tab.id] ?? 0;
          return (
            <button
              key={tab.id}
              id={`arena-tab-btn-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={tab.panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onTabChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`cursor-pointer px-4 sm:px-5 py-2.5 rounded-t-lg font-bold text-xs sm:text-sm tracking-wide transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-amber-400 min-h-[44px] flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
                isSelected
                  ? "bg-amber-400 text-zinc-950 border-t-2 border-x-2 border-amber-500 font-extrabold shadow-sm"
                  : "bg-zinc-900 text-amber-200 hover:bg-zinc-800 hover:text-white border-t border-x border-zinc-700"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`font-mono tabular-nums text-[11px] ${
                  isSelected ? "text-zinc-900" : "text-zinc-400"
                }`}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default ArenaTabControl;
