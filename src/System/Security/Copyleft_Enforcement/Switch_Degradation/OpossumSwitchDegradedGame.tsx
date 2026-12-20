/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Full-Screen Pirated Switch DRM Cartridge Experience
 *
 * Activated ONLY when `NINTENDO_SWITCH_DRM_CARTRIDGE` is detected and acknowledged.
 * - Full-screen by default (`fixed inset-0`) with in-canvas Visual HUD.
 * - Dedicated HTML HUD removed; slim top Menu Bar sits in that slot.
 * - Bottom-left watermark rendered ONLY on pirated physical DRM media.
 * - 4 Replacement Riders (`Josh`, `Simone`, `Joseph`, `Susan`):
 *   * Josh & Simone ride generic gray opossums (24" Jill / 12" Jack).
 *   * Joseph & Susan toggle between Walk Alongside Only (POV) and a "Babylonian"
 *     wooden carriage pulled by a generic gray opossum.
 * - 100x100 ft Christian Home (replaces Manor) & Christian Prayer & Hymn Hall
 *   (replaces Tea Room) + 13 Christian-themed Path Levels (replaces Garden).
 * - Boosted Malicious Moose + Monkeys (1.35x) & +30% Feral Pigs (1.30x).
 */

import React, { useEffect, useRef, useState, useCallback } from "react";
import { CopyleftPlatformCheckResult } from "../General";
import {
  OPOSSUM_PIRATED_DRM_BADGE_DATA_URI,
  OPOSSUM_WATERMARK_CORNER
} from "./OpossumSwitchWatermarkAsset";
import {
  OpossumDegradedGenericSynth,
  DegradedGenericSynthPreset
} from "./OpossumDegradedGenericSynth";
import {
  DEGRADED_CANVAS_WIDTH,
  DEGRADED_CANVAS_HEIGHT,
  DEGRADED_MAX_ARENA_LEVELS,
  OPOSSUM_DEGRADED_RIDERS,
  CHRISTIAN_PATH_LEVEL_TITLES,
  DegradedRiderId,
  DegradedTransportMode,
  GenericOpossumSize,
  DegradedSceneMode,
  DegradedRenderState,
  buildDegradedPathEntities,
  renderOpossumDegradedFrame
} from "./OpossumDegradedPixelRenderer";

export const OPOSSUM_OFFICIAL_DRM_FREE_URL =
  "https://arcade.fairiesdreamsfantasy.com/Opossum_Ride_Adventure/";

export interface OpossumSwitchDegradedGameProps {
  readonly result: CopyleftPlatformCheckResult;
  readonly onExitNotice?: () => void;
}

export const OpossumSwitchDegradedGame: React.FC<OpossumSwitchDegradedGameProps> = ({
  result,
  onExitNotice
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [riderId, setRiderId] = useState<DegradedRiderId>("josh");
  const [transportMode, setTransportMode] = useState<DegradedTransportMode>(
    "RIDING_GENERIC_OPOSSUM"
  );
  const [opossumSize, setOpossumSize] = useState<GenericOpossumSize>("JILL_24");
  const [scene, setScene] = useState<DegradedSceneMode>("CHRISTIAN_HOME_FOYER");
  const [levelNumber, setLevelNumber] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [synthPreset, setSynthPreset] = useState<DegradedGenericSynthPreset>(
    "generic-square"
  );
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [statusBanner, setStatusBanner] = useState<string>(
    "100x100 ft Christian Home — Walk North door to Level 1 or East to Prayer & Hymn Hall"
  );

  const fingerprintTag =
    result.fingerprintReport?.watermarkFingerprintTag ??
    `WM:${result.fingerprintReport?.fingerprintId ?? "DRM-CART-NX"}`;

  const isPiratedDrmMedia =
    result.platformType === "NINTENDO_SWITCH_DRM_CARTRIDGE";

  const stateRef = useRef<DegradedRenderState>({
    scene: "CHRISTIAN_HOME_FOYER",
    levelNumber: 1,
    score: 0,
    riderId: "josh",
    transportMode: "RIDING_GENERIC_OPOSSUM",
    opossumSize: "JILL_24",
    roomX: 50,
    roomY: 66,
    facing: "N",
    pathDistance: 0,
    levelTargetDistance: 520,
    lane: 0,
    jumpHeight: 0,
    stridePhase: 0,
    arenaX: 0,
    arenaY: 0,
    entities: buildDegradedPathEntities(1, 520),
    statusBanner:
      "100x100 ft Christian Home — Walk North door to Level 1 or East to Prayer & Hymn Hall",
    fingerprintTag,
    isPiratedDrmMedia
  });

  const jumpVelRef = useRef<number>(0);
  const keysHeldRef = useRef<Set<string>>(new Set());

  const updateBanner = useCallback((msg: string) => {
    stateRef.current = { ...stateRef.current, statusBanner: msg };
    setStatusBanner(msg);
  }, []);

  const handleSelectRider = useCallback(
    (nextId: DegradedRiderId) => {
      const profile = OPOSSUM_DEGRADED_RIDERS[nextId];
      const nextMode = profile.defaultTransportMode;
      setRiderId(nextId);
      setTransportMode(nextMode);
      stateRef.current = {
        ...stateRef.current,
        riderId: nextId,
        transportMode: nextMode
      };
      OpossumDegradedGenericSynth.playGenericOpossumChatter();
      updateBanner(
        profile.canRideOpossumDirectly
          ? `${profile.name}: Rides Generic Gray Opossum (${profile.attireDescription})`
          : `${profile.name}: ${
              nextMode === "BABYLONIAN_CARRIAGE"
                ? "Babylonian Carriage pulled by Generic Gray Opossum"
                : "Walk Alongside Only (POV)"
            }`
      );
    },
    [updateBanner]
  );

  const handleToggleJosephSusanMode = useCallback(() => {
    const profile = OPOSSUM_DEGRADED_RIDERS[stateRef.current.riderId];
    if (profile.canRideOpossumDirectly) {
      updateBanner(`${profile.name} rides the Generic Gray Opossum directly.`);
      return;
    }
    const nextMode: DegradedTransportMode =
      stateRef.current.transportMode === "WALK_ALONGSIDE"
        ? "BABYLONIAN_CARRIAGE"
        : "WALK_ALONGSIDE";
    setTransportMode(nextMode);
    stateRef.current = { ...stateRef.current, transportMode: nextMode };
    OpossumDegradedGenericSynth.playGenericOpossumChatter();
    updateBanner(
      `${profile.name} switched to ${
        nextMode === "BABYLONIAN_CARRIAGE"
          ? "Babylonian Carriage (Pulled by Generic Gray Opossum)"
          : "Walk Alongside Only (POV)"
      }`
    );
  }, [updateBanner]);

  const handleSelectOpossumSize = useCallback(
    (size: GenericOpossumSize) => {
      setOpossumSize(size);
      stateRef.current = { ...stateRef.current, opossumSize: size };
      OpossumDegradedGenericSynth.playGenericOpossumChatter();
      updateBanner(
        size === "JILL_24"
          ? 'Generic Gray Jill Opossum selected (24" shoulder height)'
          : 'Generic Gray Jack Opossum selected (12" shoulder height)'
      );
    },
    [updateBanner]
  );

  const startChristianPathLevel = useCallback(
    (lvl: number) => {
      if (lvl > DEGRADED_MAX_ARENA_LEVELS) {
        setScene("GAME_OVER_13");
        stateRef.current = { ...stateRef.current, scene: "GAME_OVER_13" };
        OpossumDegradedGenericSynth.playLevelComplete();
        return;
      }
      const clampedLvl = Math.max(1, lvl);
      const targetDist = 480 + clampedLvl * 65;
      const entities = buildDegradedPathEntities(clampedLvl, targetDist);
      const title =
        CHRISTIAN_PATH_LEVEL_TITLES[clampedLvl - 1] ?? `Lvl ${clampedLvl}: Christian Path`;
      setScene("CHRISTIAN_PATH_LEVEL");
      setLevelNumber(clampedLvl);
      stateRef.current = {
        ...stateRef.current,
        scene: "CHRISTIAN_PATH_LEVEL",
        levelNumber: clampedLvl,
        pathDistance: 0,
        levelTargetDistance: targetDist,
        lane: 0,
        jumpHeight: 0,
        entities
      };
      OpossumDegradedGenericSynth.playDoorRumble();
      updateBanner(
        clampedLvl === 1
          ? `${title} — Babylon-Free Fairy (84") warns against DRM!`
          : `${title} — Boosted Moose & +30% Feral Pigs ahead`
      );
    },
    [updateBanner]
  );

  const triggerJump = useCallback(() => {
    if (stateRef.current.jumpHeight <= 0.1) {
      jumpVelRef.current = 18;
      OpossumDegradedGenericSynth.playJump();
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      keysHeldRef.current.add(k);
      if (
        e.key === "ArrowLeft" ||
        k === "a"
      ) {
        if (stateRef.current.scene === "CHRISTIAN_PATH_LEVEL") {
          stateRef.current = {
            ...stateRef.current,
            lane: Math.max(-1, stateRef.current.lane - 1) as -1 | 0 | 1
          };
          OpossumDegradedGenericSynth.playStep();
        }
      } else if (e.key === "ArrowRight" || k === "d") {
        if (stateRef.current.scene === "CHRISTIAN_PATH_LEVEL") {
          stateRef.current = {
            ...stateRef.current,
            lane: Math.min(1, stateRef.current.lane + 1) as -1 | 0 | 1
          };
          OpossumDegradedGenericSynth.playStep();
        }
      } else if (e.key === " " || e.key === "Enter" || k === "j") {
        e.preventDefault();
        triggerJump();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysHeldRef.current.delete(e.key.toLowerCase());
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [triggerJump]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      const s = stateRef.current;
      const keys = keysHeldRef.current;
      let next = { ...s };

      // Poll Gamepad D-Pad & A/B buttons if attached
      let padUp = false;
      let padDown = false;
      let padLeft = false;
      let padRight = false;
      if (typeof navigator !== "undefined" && typeof navigator.getGamepads === "function") {
        const pads = navigator.getGamepads();
        const pad = pads?.[0];
        if (pad) {
          padLeft = (pad.axes[0] ?? 0) < -0.4 || Boolean(pad.buttons[14]?.pressed);
          padRight = (pad.axes[0] ?? 0) > 0.4 || Boolean(pad.buttons[15]?.pressed);
          padUp = (pad.axes[1] ?? 0) < -0.4 || Boolean(pad.buttons[12]?.pressed);
          padDown = (pad.axes[1] ?? 0) > 0.4 || Boolean(pad.buttons[13]?.pressed);
          if (pad.buttons[0]?.pressed) triggerJump();
        }
      }

      const up = keys.has("arrowup") || keys.has("w") || padUp;
      const down = keys.has("arrowdown") || keys.has("s") || padDown;
      const left = keys.has("arrowleft") || keys.has("a") || padLeft;
      const right = keys.has("arrowright") || keys.has("d") || padRight;

      if (next.scene === "CHRISTIAN_HOME_FOYER") {
        const speed = 36 * dt;
        if (up) next.roomY = Math.max(10, next.roomY - speed);
        if (down) next.roomY = Math.min(92, next.roomY + speed);
        if (left) next.roomX = Math.max(8, next.roomX - speed);
        if (right) next.roomX = Math.min(94, next.roomX + speed);
        if (up || down || left || right) next.stridePhase += dt * 7;

        // North doorway -> Level 1
        if (next.roomY <= 14 && next.roomX >= 40 && next.roomX <= 60) {
          startChristianPathLevel(1);
          rafId = requestAnimationFrame(tick);
          return;
        }
        // East doorway -> Christian Prayer & Hymn Hall (Replaces Tea Room)
        if (next.roomX >= 90) {
          next.scene = "CHRISTIAN_PRAYER_HYMN_HALL";
          next.roomX = 16;
          setScene("CHRISTIAN_PRAYER_HYMN_HALL");
          OpossumDegradedGenericSynth.playChristianHallHymnChord();
          updateBanner(
            "Christian Prayer & Hymn Hall (Tea Room Replaced — No Tea / No Frame)"
          );
        }
      } else if (next.scene === "CHRISTIAN_PRAYER_HYMN_HALL") {
        const speed = 36 * dt;
        if (up) next.roomY = Math.max(18, next.roomY - speed);
        if (down) next.roomY = Math.min(92, next.roomY + speed);
        if (left) next.roomX = Math.max(8, next.roomX - speed);
        if (right) next.roomX = Math.min(92, next.roomX + speed);
        if (up || down || left || right) next.stridePhase += dt * 7;

        if (next.roomX <= 10) {
          next.scene = "CHRISTIAN_HOME_FOYER";
          next.roomX = 82;
          setScene("CHRISTIAN_HOME_FOYER");
          OpossumDegradedGenericSynth.playDoorRumble();
          updateBanner("Returned to 100x100 ft Christian Home Foyer");
        }
      } else if (next.scene === "EXPLORATION_ARENA") {
        const speed = 44 * dt;
        if (up) next.arenaY -= speed;
        if (down) next.arenaY += speed;
        if (left) next.arenaX -= speed;
        if (right) next.arenaX += speed;
        if (up || down || left || right) next.stridePhase += dt * 8;
      } else if (next.scene === "CHRISTIAN_PATH_LEVEL") {
        const forwardRate = up ? 48 : 30;
        next.pathDistance += forwardRate * dt;
        next.stridePhase += dt * 8;

        if (next.jumpHeight > 0 || jumpVelRef.current !== 0) {
          next.jumpHeight += jumpVelRef.current * dt * 5;
          jumpVelRef.current -= 46 * dt;
          if (next.jumpHeight <= 0) {
            next.jumpHeight = 0;
            jumpVelRef.current = 0;
          }
        }

        // Entity collision & tract pickup
        const updatedEntities = next.entities.map((ent) => {
          if (ent.collected) return ent;
          const hitWindow = Math.abs(ent.z - next.pathDistance) < 5.5 && ent.lane === next.lane;
          if (!hitWindow) return ent;

          if (ent.kind === "tract") {
            next.score += 15;
            setScore(next.score);
            OpossumDegradedGenericSynth.playCollectTractOrTick();
            return { ...ent, collected: true };
          }
          if (next.jumpHeight < 9) {
            if (ent.kind === "feral_pig") {
              OpossumDegradedGenericSynth.playFeralPigGrunt();
            } else if (ent.kind === "moose_monkey" || ent.kind === "wild_moose") {
              OpossumDegradedGenericSynth.playMooseRoar();
            } else {
              OpossumDegradedGenericSynth.playDamageHit();
            }
            next.score = Math.max(0, next.score - 5);
            setScore(next.score);
            return { ...ent, collected: true };
          }
          return ent;
        });
        next.entities = updatedEntities;

        if (next.pathDistance >= next.levelTargetDistance) {
          next.score += 100;
          setScore(next.score);
          startChristianPathLevel(next.levelNumber + 1);
          rafId = requestAnimationFrame(tick);
          return;
        }
      }

      stateRef.current = next;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx) {
        renderOpossumDegradedFrame(ctx, next);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [startChristianPathLevel, triggerJump, updateBanner]);

  const currentRider = OPOSSUM_DEGRADED_RIDERS[riderId];

  return (
    <div
      id="opossum-switch-degraded-fullscreen"
      className="fixed inset-0 w-screen h-screen bg-[#090b10] text-amber-100 flex flex-col overflow-hidden font-mono select-none"
      data-watermark-corner={OPOSSUM_WATERMARK_CORNER}
    >
      {/* Dedicated HTML HUD removed -> Compact Menu Bar placed in top HUD slot */}
      <nav
        aria-label="Degraded Edition Menu Bar"
        className="w-full h-9 bg-zinc-950 border-b border-amber-700/60 px-2 flex items-center justify-between gap-2 text-[11px] shrink-0 overflow-x-auto"
      >
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="font-bold text-amber-400 uppercase tracking-wider mr-1">
            Degraded Menu:
          </span>
          {(Object.keys(OPOSSUM_DEGRADED_RIDERS) as DegradedRiderId[]).map((id) => {
            const p = OPOSSUM_DEGRADED_RIDERS[id];
            const active = riderId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectRider(id)}
                className={`px-2 py-0.5 rounded border cursor-pointer transition-colors ${
                  active
                    ? "bg-amber-600 text-black border-amber-300 font-bold"
                    : "bg-zinc-900 text-amber-200 border-zinc-700 hover:border-amber-500"
                }`}
              >
                {p.name}
              </button>
            );
          })}

          {!currentRider.canRideOpossumDirectly && (
            <button
              type="button"
              onClick={handleToggleJosephSusanMode}
              className="px-2 py-0.5 rounded bg-indigo-900/90 hover:bg-indigo-800 border border-indigo-400 text-indigo-100 font-semibold cursor-pointer"
            >
              Mode:{" "}
              {transportMode === "BABYLONIAN_CARRIAGE"
                ? "Babylonian Carriage"
                : "Walk Alongside (POV)"}
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              handleSelectOpossumSize(opossumSize === "JILL_24" ? "JACK_12" : "JILL_24")
            }
            className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 hover:border-amber-500 text-zinc-200 cursor-pointer"
          >
            Opossum: {opossumSize === "JILL_24" ? 'Gray Jill (24")' : 'Gray Jack (12")'}
          </button>

          <button
            type="button"
            onClick={() => {
              setScene("CHRISTIAN_HOME_FOYER");
              stateRef.current = {
                ...stateRef.current,
                scene: "CHRISTIAN_HOME_FOYER",
                roomX: 50,
                roomY: 66
              };
            }}
            className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 hover:border-amber-500 text-amber-200 cursor-pointer"
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => startChristianPathLevel(1)}
            className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 hover:border-amber-500 text-amber-200 cursor-pointer"
          >
            Paths (1–13)
          </button>

          <button
            type="button"
            onClick={() => {
              setScene("EXPLORATION_ARENA");
              stateRef.current = { ...stateRef.current, scene: "EXPLORATION_ARENA" };
            }}
            className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 hover:border-amber-500 text-emerald-300 cursor-pointer"
          >
            4-Way Arena
          </button>

          <button
            type="button"
            onClick={() => {
              const order: DegradedGenericSynthPreset[] = [
                "generic-square",
                "generic-triangle",
                "generic-pulse",
                "generic-saw"
              ];
              const nextPreset = order[(order.indexOf(synthPreset) + 1) % order.length];
              setSynthPreset(nextPreset);
              OpossumDegradedGenericSynth.setPreset(nextPreset);
              OpossumDegradedGenericSynth.playGenericOpossumChatter();
            }}
            className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 hover:border-amber-500 text-sky-300 cursor-pointer"
          >
            Synth: {synthPreset.replace("generic-", "")}
          </button>

          <button
            type="button"
            onClick={() => {
              const nextMute = !isMuted;
              setIsMuted(nextMute);
              OpossumDegradedGenericSynth.setMuted(nextMute);
            }}
            className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 hover:border-amber-500 text-zinc-200 cursor-pointer"
          >
            {isMuted ? "Unmute" : "Mute"}
          </button>

          {onExitNotice && (
            <button
              type="button"
              onClick={onExitNotice}
              className="px-2 py-0.5 rounded bg-zinc-800 border border-zinc-600 hover:border-amber-400 text-amber-300 cursor-pointer"
            >
              DRM Notice
            </button>
          )}
        </div>
      </nav>

      {/* Fullscreen Pixelated Viewport */}
      <main className="relative flex-1 w-full h-full bg-black flex items-center justify-center overflow-hidden">
        {scene === "GAME_OVER_13" ? (
          <div className="max-w-lg w-full mx-4 border-2 border-amber-500/80 bg-zinc-950 p-6 rounded-lg text-center space-y-4 shadow-2xl">
            <h2 className="text-xl font-bold text-amber-400 uppercase tracking-wider">
              Game Over — 13 Christian Path Levels Complete
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed">
              This pirated Switch DRM cartridge ends at Level 13 ({levelNumber}/{DEGRADED_MAX_ARENA_LEVELS}) with Score {score}. Play the authentic DRM-Free edition with all 24 crafted opossums, full World 1–4 realms, and original Manor &amp; Tea Room at:
            </p>
            <p className="text-xs font-bold text-amber-300 break-all">
              {OPOSSUM_OFFICIAL_DRM_FREE_URL}
            </p>
            <button
              type="button"
              onClick={() => startChristianPathLevel(1)}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-black font-bold uppercase rounded text-xs cursor-pointer"
            >
              Replay Christian Paths (Levels 1–13)
            </button>
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            width={DEGRADED_CANVAS_WIDTH}
            height={DEGRADED_CANVAS_HEIGHT}
            aria-label={`Opossum Ride Adventure Degraded Canvas — ${statusBanner}`}
            className="w-full h-full object-contain [image-rendering:pixelated]"
            tabIndex={0}
          />
        )}

        {/* Watermark placed strictly at BOTTOM-LEFT ONLY on pirated DRM media */}
        {isPiratedDrmMedia && (
          <div
            id="opossum-pirated-drm-watermark"
            className="pointer-events-none fixed bottom-3 left-3 z-50 flex items-center gap-2 rounded border border-amber-500/70 bg-black/80 px-2 py-1 shadow-lg"
          >
            <img
              src={OPOSSUM_PIRATED_DRM_BADGE_DATA_URI}
              alt="Pirated Switch DRM Cartridge Watermark"
              className="h-7 w-auto"
            />
            <span className="text-[10px] text-amber-300 font-mono">
              {fingerprintTag}
            </span>
          </div>
        )}
      </main>
    </div>
  );
};

export const SwitchDegradedGame = OpossumSwitchDegradedGame;
export default OpossumSwitchDegradedGame;
