/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Grand Palace Hall Layered Architectural Backdrop
 * Renders the 20-foot vaulted palace ceiling, walls & arched doors with varying tile art,
 * checked black-and-white marble flooring, rugged 7-color rainbow triangular runner paths,
 * grand stairway ascending to an illuminated upstairs tatami room, and all 40 unique
 * bipedal opossum companions (24 Jill Opossums in large gowns with aprons + 16 Emperor
 * Jack Opossums carrying folded quilts upright up the stairway).
 */

import React from "react";
import {
  PALACE_JILL_OPOSSUMS,
  PALACE_JACK_EMPEROR_OPOSSUMS,
  PALACE_TILE_ARTWORKS,
  RAINBOW_TRIANGLE_PATH_COLORS,
  PalaceJillOpossum,
  PalaceJackEmperorOpossum,
  PalaceTileArtwork
} from "./PalaceCharacters";

/**
 * Renders a single unique bipedal Jill Opossum in a full gown/dress assembly with apron.
 */
export const JillOpossumFigure: React.FC<{ jill: PalaceJillOpossum }> = ({ jill }) => {
  const walkOffset = jill.posture === "walking" ? 3 : 0;
  return (
    <g
      transform={`translate(${jill.sceneX}, ${jill.sceneY}) scale(${jill.scale})`}
      aria-hidden="true"
    >
      {/* Floor shadow */}
      <ellipse cx="0" cy="44" rx="22" ry="6" fill="rgba(0,0,0,0.45)" />

      {/* Prehensile opossum tail peeking gracefully from behind the gown */}
      <path
        d="M 12 24 C 26 26, 30 36, 20 40"
        fill="none"
        stroke="#f4b6c2"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Bipedal shoes peeking beneath gown hem */}
      <ellipse cx={-7 - walkOffset} cy="42" rx="4.5" ry="2.6" fill="#18181b" />
      <ellipse cx={7 + walkOffset} cy="42" rx="4.5" ry="2.6" fill="#18181b" />

      {/* Large family-friendly gown / skirt assembly */}
      <path
        d="M -9 -2 L 9 -2 L 22 40 Q 0 45 -22 40 Z"
        fill={jill.gownPrimaryHex}
        stroke={jill.gownTrimHex}
        strokeWidth="1.8"
      />
      {/* Pleated vertical gown highlights */}
      <path
        d="M -6 0 L -13 39 M 6 0 L 13 39"
        stroke={jill.gownTrimHex}
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Ruffled gown trim hem */}
      <path
        d="M -21 36 Q -14 40 -7 36 Q 0 40 7 36 Q 14 40 21 36"
        fill="none"
        stroke={jill.gownTrimHex}
        strokeWidth="2"
      />

      {/* Crisp family-friendly apron over gown */}
      <path
        d="M -7 -1 L 7 -1 L 12 31 Q 0 35 -12 31 Z"
        fill={jill.apronHex}
        stroke={jill.apronTrimHex}
        strokeWidth="1.4"
      />
      {/* Apron bodice bib & waist sash */}
      <rect x="-6.5" y="-11" width="13" height="10" rx="2" fill={jill.apronHex} stroke={jill.apronTrimHex} strokeWidth="1" />
      <rect x="-9" y="-2" width="18" height="3.2" rx="1.4" fill={jill.apronTrimHex} />

      {/* Puffed gown sleeves & bipedal arms */}
      <circle cx="-11" cy="-9" r="5" fill={jill.gownPrimaryHex} stroke={jill.gownTrimHex} strokeWidth="1.2" />
      <circle cx="11" cy="-9" r="5" fill={jill.gownPrimaryHex} stroke={jill.gownTrimHex} strokeWidth="1.2" />
      <path d="M -13 -6 L -16 4" stroke={jill.furHex} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 13 -6 L 16 4" stroke={jill.furHex} strokeWidth="3.2" strokeLinecap="round" />

      {/* Upright Opossum Head, Rounded Ears & Pointed Snout */}
      <circle cx="-7" cy="-28" r="4.5" fill={jill.furHex} stroke="#27272a" strokeWidth="0.8" />
      <circle cx="-7" cy="-28" r="2.3" fill={jill.earInnerHex} />
      <circle cx="7" cy="-28" r="4.5" fill={jill.furHex} stroke="#27272a" strokeWidth="0.8" />
      <circle cx="7" cy="-28" r="2.3" fill={jill.earInnerHex} />

      <ellipse cx="0" cy="-20" rx="8.8" ry="8" fill={jill.furHex} stroke="#27272a" strokeWidth="0.9" />
      {/* Pointed gentle snout */}
      <path d="M -4 -18 Q 0 -11 4 -18 Z" fill="#fafafa" opacity="0.85" />
      <circle cx="0" cy="-14.5" r="1.7" fill="#fb7185" />
      {/* Expressive dark eyes */}
      <circle cx="-3.3" cy="-21.5" r="1.35" fill="#09090b" />
      <circle cx="3.3" cy="-21.5" r="1.35" fill="#09090b" />
      <circle cx="-3.7" cy="-22" r="0.45" fill="#ffffff" />
      <circle cx="2.9" cy="-22" r="0.45" fill="#ffffff" />

      {/* Decorative ribbon crown / hair bow */}
      <path
        d="M -6 -29 Q 0 -33 6 -29"
        fill="none"
        stroke={jill.gownTrimHex}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  );
};

/**
 * Renders a single unique bipedal Jack Opossum in Imperial Emperor attire carrying a folded quilt
 * up the grand palace stairway toward the upstairs tatami room.
 */
export const JackEmperorOpossumFigure: React.FC<{ jack: PalaceJackEmperorOpossum }> = ({ jack }) => {
  return (
    <g
      transform={`translate(${jack.sceneX}, ${jack.sceneY}) scale(${jack.scale})`}
      aria-hidden="true"
    >
      {/* Stair tread shadow */}
      <ellipse cx="0" cy="40" rx="16" ry="4.5" fill="rgba(0,0,0,0.5)" />

      {/* Prehensile opossum tail */}
      <path
        d="M -10 24 C -22 25, -24 34, -16 37"
        fill="none"
        stroke="#f4b6c2"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Upright imperial boots ascending stairs */}
      <ellipse cx="-5" cy="38" rx="4.2" ry="2.4" fill="#18181b" stroke={jack.robeTrimHex} strokeWidth="0.8" />
      <ellipse cx="6" cy="34" rx="4.2" ry="2.4" fill="#18181b" stroke={jack.robeTrimHex} strokeWidth="0.8" />

      {/* Imperial Emperor Robe */}
      <path
        d="M -10 -12 L 10 -12 L 16 36 L -15 36 Z"
        fill={jack.robePrimaryHex}
        stroke={jack.robeTrimHex}
        strokeWidth="1.8"
      />
      {/* Gold embroidered center placket */}
      <rect x="-2.4" y="-11" width="4.8" height="46" fill={jack.robeTrimHex} opacity="0.85" />
      {/* Royal waist sash */}
      <rect x="-11.5" y="4" width="23" height="4.5" rx="1.5" fill={jack.sashHex} stroke={jack.robeTrimHex} strokeWidth="1" />
      {/* Imperial shoulder mantle */}
      <path
        d="M -13 -12 Q 0 -17 13 -12 L 11 -4 Q 0 -7 -11 -4 Z"
        fill={jack.robeTrimHex}
        opacity="0.92"
      />

      {/* Upright Opossum Head */}
      <circle cx="-6.5" cy="-27" r="4.2" fill={jack.furHex} stroke="#27272a" strokeWidth="0.8" />
      <circle cx="-6.5" cy="-27" r="2.1" fill={jack.earInnerHex} />
      <circle cx="6.5" cy="-27" r="4.2" fill={jack.furHex} stroke="#27272a" strokeWidth="0.8" />
      <circle cx="6.5" cy="-27" r="2.1" fill={jack.earInnerHex} />

      <ellipse cx="0" cy="-20" rx="8.2" ry="7.6" fill={jack.furHex} stroke="#27272a" strokeWidth="0.9" />
      <path d="M -3.5 -18 Q 0 -12 3.5 -18 Z" fill="#fafafa" opacity="0.85" />
      <circle cx="0" cy="-15" r="1.6" fill="#fb7185" />
      <circle cx="-3" cy="-21.5" r="1.3" fill="#09090b" />
      <circle cx="3" cy="-21.5" r="1.3" fill="#09090b" />

      {/* Imperial Emperor Crown / Diadem */}
      <path
        d="M -8 -27 L -6 -35 L -2 -30 L 0 -37 L 2 -30 L 6 -35 L 8 -27 Z"
        fill={jack.crownHex}
        stroke="#78350f"
        strokeWidth="1"
      />
      <circle cx="0" cy="-33" r="1.4" fill="#dc2626" />

      {/* Folded Quilt Carried Upright in Both Arms Toward the Upstairs Tatami Room */}
      <g transform="translate(8, -2) rotate(-8)">
        <rect
          x="-11"
          y="-7"
          width="22"
          height="14"
          rx="3"
          fill={jack.quiltPrimaryHex}
          stroke={jack.quiltPatternHex}
          strokeWidth="1.5"
        />
        {/* Quilted diamond stitching */}
        <path
          d="M -9 -2 L -3 -6 L 3 -2 L 9 -6 M -9 4 L -3 0 L 3 4 L 9 0"
          fill="none"
          stroke={jack.quiltPatternHex}
          strokeWidth="1.2"
        />
        {/* Layered folded quilt edge */}
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1" />
      </g>

      {/* Arms cradling the folded quilt */}
      <path d="M -9 -6 Q -2 4 4 2" fill="none" stroke={jack.robePrimaryHex} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M 9 -6 Q 13 0 11 5" fill="none" stroke={jack.robePrimaryHex} strokeWidth="4.2" strokeLinecap="round" />
    </g>
  );
};

/**
 * Renders meaningful geometric & botanical ceramic tile artwork inside palace walls and arched doors.
 */
const PalaceWallTileArt: React.FC<{ art: PalaceTileArtwork; x: number; y: number; w: number; h: number }> = ({
  art,
  x,
  y,
  w,
  h
}) => {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const isDoor = art.placement.includes("door");

  return (
    <g aria-hidden="true">
      {isDoor ? (
        <>
          {/* Grand Arched Palace Doorway */}
          <path
            d={`M ${x} ${y + h} L ${x} ${y + 38} A ${w / 2} 38 0 0 1 ${x + w} ${y + 38} L ${x + w} ${y + h} Z`}
            fill={art.primaryHex}
            stroke="#d4af37"
            strokeWidth="3.5"
          />
          {/* Inner door panel */}
          <path
            d={`M ${x + 12} ${y + h - 4} L ${x + 12} ${y + 44} A ${w / 2 - 12} 30 0 0 1 ${x + w - 12} ${y + 44} L ${x + w - 12} ${y + h - 4} Z`}
            fill="rgba(9,9,11,0.42)"
            stroke={art.secondaryHex}
            strokeWidth="1.6"
          />
          {/* Brass double-door handles */}
          <circle cx={cx - 7} cy={cy + 30} r="3.2" fill="#facc15" />
          <circle cx={cx + 7} cy={cy + 30} r="3.2" fill="#facc15" />
        </>
      ) : (
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx="4"
          fill={art.primaryHex}
          stroke="#d4af37"
          strokeWidth="3"
        />
      )}

      {/* Meaningful varying ceramic tile mosaic artwork */}
      {art.motif === "star_compass" && (
        <g>
          <polygon
            points={`${cx},${cy - 44} ${cx + 12},${cy - 12} ${cx + 44},${cy} ${cx + 12},${cy + 12} ${cx},${cy + 44} ${cx - 12},${cy + 12} ${cx - 44},${cy} ${cx - 12},${cy - 12}`}
            fill={art.secondaryHex}
            stroke={art.accentHex}
            strokeWidth="1.6"
          />
          <circle cx={cx} cy={cy} r="13" fill={art.primaryHex} stroke={art.accentHex} strokeWidth="2" />
        </g>
      )}
      {art.motif === "botanical_lotus" && (
        <g>
          <path
            d={`M ${cx} ${cy - 36} Q ${cx + 26} ${cy - 8} ${cx} ${cy + 20} Q ${cx - 26} ${cy - 8} ${cx} ${cy - 36} Z`}
            fill={art.secondaryHex}
            opacity="0.85"
          />
          <path
            d={`M ${cx - 28} ${cy - 12} Q ${cx} ${cy - 2} ${cx} ${cy + 22} Q ${cx - 26} ${cy + 14} ${cx - 28} ${cy - 12} Z`}
            fill={art.accentHex}
            opacity="0.7"
          />
          <path
            d={`M ${cx + 28} ${cy - 12} Q ${cx} ${cy - 2} ${cx} ${cy + 22} Q ${cx + 26} ${cy + 14} ${cx + 28} ${cy - 12} Z`}
            fill={art.accentHex}
            opacity="0.7"
          />
        </g>
      )}
      {art.motif === "mountain_river" && (
        <g>
          <polygon
            points={`${x + 14},${y + h - 22} ${cx - 16},${y + 34} ${cx + 12},${y + h - 22}`}
            fill={art.secondaryHex}
            opacity="0.82"
          />
          <polygon
            points={`${cx - 6},${y + h - 22} ${cx + 24},${y + 48} ${x + w - 14},${y + h - 22}`}
            fill="#94a3b8"
            opacity="0.88"
          />
          <path
            d={`M ${x + 12} ${y + h - 24} Q ${cx} ${y + h - 38} ${x + w - 12} ${y + h - 24} L ${x + w - 12} ${y + h - 10} L ${x + 12} ${y + h - 10} Z`}
            fill={art.accentHex}
            opacity="0.85"
          />
        </g>
      )}
      {art.motif === "sunburst_medallion" && (
        <g>
          <circle cx={cx} cy={cy} r="32" fill={art.secondaryHex} opacity="0.88" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1={cx + Math.cos((deg * Math.PI) / 180) * 34}
              y1={cy + Math.sin((deg * Math.PI) / 180) * 34}
              x2={cx + Math.cos((deg * Math.PI) / 180) * 50}
              y2={cy + Math.sin((deg * Math.PI) / 180) * 50}
              stroke={art.accentHex}
              strokeWidth="2.4"
            />
          ))}
          <circle cx={cx} cy={cy} r="16" fill={art.primaryHex} stroke={art.accentHex} strokeWidth="2" />
        </g>
      )}
      {art.motif === "prism_chevron" && (
        <g>
          {RAINBOW_TRIANGLE_PATH_COLORS.map((c, idx) => (
            <polygon
              key={c.name}
              points={`${cx},${y + 44 + idx * 14} ${cx + 30},${y + 62 + idx * 14} ${cx - 30},${y + 62 + idx * 14}`}
              fill={c.hex}
              opacity="0.82"
            />
          ))}
        </g>
      )}
      {art.motif === "tatami_crane" && (
        <g>
          <rect x={x + 14} y={y + 18} width={w - 28} height={h - 36} fill="none" stroke={art.secondaryHex} strokeWidth="1.6" />
          <path
            d={`M ${cx - 26} ${cy + 8} Q ${cx} ${cy - 28} ${cx + 26} ${cy + 8} Q ${cx} ${cy - 6} ${cx - 26} ${cy + 8} Z`}
            fill={art.accentHex}
            opacity="0.85"
          />
          <circle cx={cx} cy={cy - 22} r="10" fill={art.secondaryHex} opacity="0.7" />
        </g>
      )}
    </g>
  );
};

export const PalaceBackdrop: React.FC = () => {
  // Generate perspective black-and-white checkerboard tiles for the palace floor
  const floorRows = 10;
  const floorCols = 18;
  const floorTopY = 470;
  const floorBottomY = 900;

  // Generate 7-color rainbow rugged runner path triangles along the hall
  const triangleColumns = 14;

  return (
    <div
      id="Learn_Game_Arenas_Palace_Backdrop"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full opacity-55"
      >
        <defs>
          <linearGradient id="palaceCeilingGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>
          <linearGradient id="palaceWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#292524" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>
          <linearGradient id="tatamiRoomGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#d9f99d" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#a3e635" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="chandelierHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. 20-FOOT HIGH VAULTED PALACE CEILING */}
        <rect x="0" y="0" width="1440" height="220" fill="url(#palaceCeilingGrad)" />
        {/* Architectural coffered vault arches representing 20-foot elevation */}
        {[180, 540, 900, 1260].map((archCenter) => (
          <g key={archCenter}>
            <path
              d={`M ${archCenter - 180} 220 Q ${archCenter} 20 ${archCenter + 180} 220`}
              fill="none"
              stroke="#d4af37"
              strokeWidth="4"
              strokeOpacity="0.55"
            />
            <circle cx={archCenter} cy="92" r="64" fill="url(#chandelierHalo)" />
            {/* Palace chandelier */}
            <line x1={archCenter} y1="0" x2={archCenter} y2="76" stroke="#d4af37" strokeWidth="2.5" />
            <path
              d={`M ${archCenter - 32} 84 Q ${archCenter} 98 ${archCenter + 32} 84`}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.5"
            />
            <circle cx={archCenter - 26} cy="80" r="4" fill="#fef08a" />
            <circle cx={archCenter} cy="86" r="5" fill="#fef9c3" />
            <circle cx={archCenter + 26} cy="80" r="4" fill="#fef08a" />
          </g>
        ))}
        {/* Ceiling cornice molding */}
        <rect x="0" y="212" width="1440" height="12" fill="#d4af37" opacity="0.65" />

        {/* 2. PALACE WALLS & GRAND ARCHED DOORS WITH MEANINGFUL VARYING TILE ART */}
        <rect x="0" y="224" width="1440" height="246" fill="url(#palaceWallGrad)" />
        <PalaceWallTileArt art={PALACE_TILE_ARTWORKS[0]} x={34} y={252} w={154} h={192} />
        <PalaceWallTileArt art={PALACE_TILE_ARTWORKS[1]} x={214} y={244} w={146} h={226} />
        <PalaceWallTileArt art={PALACE_TILE_ARTWORKS[2]} x={392} y={252} w={184} h={192} />
        <PalaceWallTileArt art={PALACE_TILE_ARTWORKS[3]} x={604} y={252} w={184} h={192} />
        <PalaceWallTileArt art={PALACE_TILE_ARTWORKS[4]} x={816} y={244} w={146} h={226} />
        <PalaceWallTileArt art={PALACE_TILE_ARTWORKS[5]} x={990} y={252} w={140} h={192} />

        {/* 3. UPSTAIRS TATAMI ROOM (Illuminated Mezzanine Destination at Top of Stairway) */}
        <g>
          <rect x="1220" y="102" width="212" height="162" rx="6" fill="url(#tatamiRoomGlow)" stroke="#d4af37" strokeWidth="4" />
          {/* Shoji lattice screen backdrop */}
          {[0, 1, 2, 3, 4].map((col) => (
            <line key={`sc-${col}`} x1={1240 + col * 42} y1="110" x2={1240 + col * 42} y2="214" stroke="#78350f" strokeOpacity="0.45" strokeWidth="1.5" />
          ))}
          {[0, 1, 2].map((row) => (
            <line key={`sr-${row}`} x1="1226" y1={134 + row * 32} x2="1426" y2={134 + row * 32} stroke="#78350f" strokeOpacity="0.45" strokeWidth="1.5" />
          ))}
          {/* Woven green-straw Tatami floor mats with dark brocade borders (heri) */}
          <rect x="1228" y="214" width="96" height="44" fill="#bef264" stroke="#1e293b" strokeWidth="3.5" />
          <rect x="1324" y="214" width="100" height="44" fill="#a3e635" stroke="#1e293b" strokeWidth="3.5" />
          {/* Folded quilts stacked neatly inside the upstairs tatami room */}
          <rect x="1376" y="196" width="38" height="12" rx="2" fill="#dc2626" stroke="#fef08a" strokeWidth="1.2" />
          <rect x="1378" y="184" width="34" height="12" rx="2" fill="#2563eb" stroke="#bfdbfe" strokeWidth="1.2" />
          <rect x="1380" y="172" width="30" height="12" rx="2" fill="#16a34a" stroke="#bbf7d0" strokeWidth="1.2" />
        </g>

        {/* 4. CHECKED BLACK AND WHITE MARBLE PALACE FLOOR */}
        {Array.from({ length: floorRows }).map((_, row) => {
          const y1 = floorTopY + (row / floorRows) * (floorBottomY - floorTopY);
          const y2 = floorTopY + ((row + 1) / floorRows) * (floorBottomY - floorTopY);
          return Array.from({ length: floorCols }).map((__, col) => {
            const x1 = (col / floorCols) * 1440;
            const x2 = ((col + 1) / floorCols) * 1440;
            const isWhite = (row + col) % 2 === 0;
            return (
              <rect
                key={`tile-${row}-${col}`}
                x={x1}
                y={y1}
                width={x2 - x1 + 0.5}
                height={y2 - y1 + 0.5}
                fill={isWhite ? "#f4f4f5" : "#111827"}
                stroke="#52525b"
                strokeWidth="0.6"
              />
            );
          });
        })}

        {/* 5. RUGGED 7-COLOR RAINBOW RUNNER PATHS WITH ARRANGED TRIANGLES */}
        <g opacity="0.92">
          {/* Primary horizontal ceremonial runner path across the palace floor */}
          <rect x="0" y="592" width="1135" height="98" fill="#18181b" stroke="#d4af37" strokeWidth="3.5" />
          {RAINBOW_TRIANGLE_PATH_COLORS.map((color, bandIdx) => {
            const bandY = 596 + bandIdx * 13;
            return (
              <g key={color.name}>
                <rect x="0" y={bandY} width="1132" height="12.5" fill={color.hex} opacity="0.88" />
                {Array.from({ length: triangleColumns }).map((_, triIdx) => {
                  const tx = triIdx * 82 + (bandIdx % 2 === 0 ? 0 : 41);
                  return (
                    <polygon
                      key={`tri-${bandIdx}-${triIdx}`}
                      points={`${tx},${bandY + 12} ${tx + 20},${bandY + 1} ${tx + 40},${bandY + 12}`}
                      fill={color.trimHex}
                      opacity="0.72"
                    />
                  );
                })}
              </g>
            );
          })}

          {/* Cross-hall vertical rainbow triangle runner connecting North Doors to Foreground */}
          <rect x="520" y="470" width="140" height="430" fill="#18181b" stroke="#d4af37" strokeWidth="3" />
          {RAINBOW_TRIANGLE_PATH_COLORS.map((color, bandIdx) => {
            const bandX = 524 + bandIdx * 19;
            return (
              <g key={`vert-${color.name}`}>
                <rect x={bandX} y="472" width="18" height="426" fill={color.hex} opacity="0.85" />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((step) => {
                  const ty = 480 + step * 42;
                  return (
                    <polygon
                      key={`vtri-${bandIdx}-${step}`}
                      points={`${bandX + 2},${ty + 20} ${bandX + 9},${ty + 2} ${bandX + 16},${ty + 20}`}
                      fill={color.trimHex}
                      opacity="0.7"
                    />
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* 6. GRAND PALACE STAIRWAY LEADING TO UPSTAIRS TATAMI ROOM */}
        <g>
          {/* Staircase stone substructure */}
          <polygon
            points="1095,785 1230,256 1440,256 1440,785"
            fill="#27272a"
            stroke="#d4af37"
            strokeWidth="3.5"
          />
          {/* 16 Ascending Stair Treads with Rainbow Accent Carpet Strip */}
          {Array.from({ length: 16 }).map((_, stepIdx) => {
            const progress = stepIdx / 15;
            const y = 768 - progress * 504;
            const x = 1105 + progress * 126;
            const width = 328 - progress * 126;
            const rainbowBand = RAINBOW_TRIANGLE_PATH_COLORS[stepIdx % 7];
            return (
              <g key={`step-${stepIdx}`}>
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height="28"
                  fill={stepIdx % 2 === 0 ? "#e4e4e7" : "#27272a"}
                  stroke="#a16207"
                  strokeWidth="1.2"
                />
                {/* Rainbow runner strip up center of steps */}
                <rect
                  x={x + width * 0.25}
                  y={y + 4}
                  width={width * 0.45}
                  height="16"
                  fill={rainbowBand.hex}
                  opacity="0.82"
                />
              </g>
            );
          })}
          {/* Gilded Stair Balustrade Rail */}
          <line x1="1095" y1="742" x2="1225" y2="220" stroke="#fbbf24" strokeWidth="5.5" strokeLinecap="round" />
        </g>

        {/* 7. ALL 24 UNIQUE BIPEDAL JILL OPOSSUMS IN LARGE GOWNS & APRONS */}
        <g id="Palace_24_Jill_Opossums">
          {PALACE_JILL_OPOSSUMS.map((jill) => (
            <JillOpossumFigure key={jill.id} jill={jill} />
          ))}
        </g>

        {/* 8. ALL 16 UNIQUE BIPEDAL EMPEROR JACK OPOSSUMS CARRYING QUILTS UP THE STAIRWAY */}
        <g id="Palace_16_Emperor_Jack_Opossums">
          {PALACE_JACK_EMPEROR_OPOSSUMS.map((jack) => (
            <JackEmperorOpossumFigure key={jack.id} jack={jack} />
          ))}
        </g>
      </svg>

      {/* Measured contrast scrim so foreground scientific acoustics table maintains >= 4.5:1 legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/65 via-zinc-950/72 to-zinc-950/90" />
    </div>
  );
};

export default PalaceBackdrop;
