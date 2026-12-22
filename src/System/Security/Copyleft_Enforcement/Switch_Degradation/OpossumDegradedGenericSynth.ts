/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Opossum Ride Adventure — Degraded Generic WebAudio Synthesizer
 *
 * Deliberately excludes all crafted sacred opossum SFX, Sabine RT60 acoustics,
 * and Karplus-Strong synthesis. Produces clean retro generic square/triangle/pulse
 * tones solely for the unauthorized pirated Switch DRM degraded edition.
 */

export type DegradedGenericSynthPreset =
  | "generic-square"
  | "generic-triangle"
  | "generic-pulse"
  | "generic-saw";

class OpossumDegradedGenericSynthEngine {
  private ctx: AudioContext | null = null;
  private preset: DegradedGenericSynthPreset = "generic-square";
  private muted: boolean = false;
  private volume: number = 0.22;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setPreset(preset: DegradedGenericSynthPreset): void {
    this.preset = preset;
  }

  public getPreset(): DegradedGenericSynthPreset {
    return this.preset;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getOscType(): OscillatorType {
    switch (this.preset) {
      case "generic-triangle":
        return "triangle";
      case "generic-saw":
        return "sawtooth";
      case "generic-pulse":
      case "generic-square":
      default:
        return "square";
    }
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    gainScale: number = 1.0,
    typeOverride?: OscillatorType
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = typeOverride ?? this.getOscType();
    osc.frequency.setValueAtTime(Math.max(40, freqStart), now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + durationSec);
    }

    const peak = Math.max(0.01, this.volume * gainScale);
    gain.gain.setValueAtTime(peak, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  public playStep(): void {
    this.playTone(135, 92, 0.045, 0.35, "triangle");
  }

  public playJump(): void {
    this.playTone(210, 440, 0.13, 0.65);
  }

  public playCollectTractOrTick(): void {
    this.playTone(587.33, 880, 0.09, 0.7);
  }

  public playGenericOpossumChatter(): void {
    this.playTone(480, 310, 0.06, 0.5, "square");
    setTimeout(() => this.playTone(520, 340, 0.06, 0.4, "square"), 75);
  }

  public playDoorRumble(): void {
    this.playTone(110, 58, 0.24, 0.75, "sawtooth");
  }

  public playChristianHallHymnChord(): void {
    this.playTone(261.63, 261.63, 0.22, 0.45, "triangle");
    setTimeout(() => this.playTone(329.63, 329.63, 0.22, 0.4, "triangle"), 50);
    setTimeout(() => this.playTone(392.0, 392.0, 0.26, 0.4, "triangle"), 100);
  }

  public playMooseRoar(): void {
    this.playTone(145, 82, 0.26, 0.7, "sawtooth");
  }

  public playFeralPigGrunt(): void {
    this.playTone(190, 118, 0.12, 0.55, "sawtooth");
  }

  public playDamageHit(): void {
    this.playTone(240, 72, 0.2, 0.85, "sawtooth");
  }

  public playLevelComplete(): void {
    const notes = [392, 493.88, 587.33, 783.99];
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playTone(freq, freq, 0.12, 0.55), idx * 95);
    });
  }
}

export const OpossumDegradedGenericSynth = new OpossumDegradedGenericSynthEngine();
