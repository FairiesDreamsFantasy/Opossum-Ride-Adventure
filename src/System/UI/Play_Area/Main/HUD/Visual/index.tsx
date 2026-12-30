/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { OpossumCharacter, RiderCharacter, GameLevel } from "../../../../../../types";
import { PlaceResolver } from "../../../../../Engine/Resolver";

interface VisualHUDProps {
  showVisualHUD: boolean;
  defaultRider: RiderCharacter;
  selectedOpossum: OpossumCharacter;
  currentLevel: GameLevel;
  largeText?: boolean;
}

/**
 * VisualHUD Component
 * Displays overlay information for the player and opossum status.
 * Protected against arbitrary changes.
 */
export const VisualHUD: React.FC<VisualHUDProps> = ({
  showVisualHUD,
  defaultRider,
  selectedOpossum,
  currentLevel,
  largeText = false
}) => {
  if (!showVisualHUD) return null;

  const currentPlace = PlaceResolver.resolvePlace(currentLevel.placeId, currentLevel.name);
  const displaySurface = currentLevel.surfaceType || currentPlace.surfaceType;
  const fontClass = largeText ? "text-xs md:text-sm font-bold" : "text-[10px]";

  return (
    <>
      <div className={`pointer-events-none absolute top-2.5 left-2.5 flex flex-col gap-0.5 bg-black/75 border border-green-900/80 px-2.5 py-1 rounded text-left font-mono text-green-400 ${fontClass}`}>
        <p>RIDER: {defaultRider.name || "UNNAMED"} ({defaultRider.height})</p>
        <p>OPOSSUM: {selectedOpossum.name} ({selectedOpossum.gender})</p>
        <p>POSTURE: {selectedOpossum.headOrientation}</p>
      </div>

      <div className={`pointer-events-none absolute top-2.5 right-2.5 flex flex-col gap-0.5 bg-black/75 border border-green-900/80 px-2.5 py-1 rounded text-right font-mono text-green-400 ${fontClass}`}>
        <p>PLACE: {currentPlace.name}</p>
        <p>SURFACE: {displaySurface}</p>
        <p>SOUNDTRACK: {currentPlace.footstepSound}</p>
      </div>
    </>
  );
};
