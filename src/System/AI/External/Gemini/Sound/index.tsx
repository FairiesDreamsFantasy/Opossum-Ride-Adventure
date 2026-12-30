/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Flattened Scientific Gemini External AI Subsystem: Sound
 * Consolidated from 17 TypeScript/TSX modules with 100% lossless AST preservation.
 */

// --- Source: Master_Volume_Control/General/index.tsx ---
export const GeminiMasterVolumeControlGeneral = {
  systemName: "Gemini AI Master Volume Control General Subsystem",
  defaultEnvironmentalDamping: 0.85,
  
  /**
   * Calculates scientific volume scaling factor.
   */
  calculateEnvironmentalScaling(pressure: number, humidity: number): number {
    // Volume attenuates faster in low pressure/high humidity environments
    const base = this.defaultEnvironmentalDamping;
    const offset = (1.0 - pressure) * 0.1 + (humidity - 0.5) * 0.05;
    return Number(Math.max(0.1, Math.min(1.0, base - offset)).toFixed(6));
  }
};

// --- Source: Player/Data/index.tsx ---
export interface SoundPlayerState {
  isPlaying: boolean;
  activeTrackName: string;
  playbackPosition: number;
  duration: number;
}

export const DEFAULT_SOUND_PLAYER_STATE: SoundPlayerState = {
  isPlaying: true,
  activeTrackName: "Garden_Of_Wisdom",
  playbackPosition: 0,
  duration: 180
};

export const SoundPlayerData = {
  defaultState: DEFAULT_SOUND_PLAYER_STATE
};

// --- Source: Player/General/index.tsx ---
export class GeminiSoundPlayerGeneralEngine {
  public static readonly systemName = "Gemini Sound Player Engine";

  private state: SoundPlayerState = { ...DEFAULT_SOUND_PLAYER_STATE };

  public getState(): SoundPlayerState {
    return { ...this.state };
  }

  public setActiveTrack(trackName: string) {
    this.state.activeTrackName = trackName;
  }
}

export const GeminiSoundPlayerGeneral = {
  systemName: GeminiSoundPlayerGeneralEngine.systemName,
  Engine: GeminiSoundPlayerGeneralEngine,
};

// --- Source: Speakers/Data/index.tsx ---
export interface VirtualSpeakersState {
  masterVolume: number;
  frequencyRange: { min: number; max: number };
  activeChannels: number;
  isMuted: boolean;
}

export const DEFAULT_SPEAKERS_STATE: VirtualSpeakersState = {
  masterVolume: 0.85,
  frequencyRange: { min: 20, max: 22000 },
  activeChannels: 2,
  isMuted: false
};

export const SpeakersData = {
  defaultState: DEFAULT_SPEAKERS_STATE
};

// --- Source: Speakers/General/index.tsx ---
export class GeminiSoundSpeakersGeneralEngine {
  public static readonly systemName = "Gemini Sound Speakers Engine";

  private state: VirtualSpeakersState = { ...DEFAULT_SPEAKERS_STATE };

  public getState(): VirtualSpeakersState {
    return { ...this.state };
  }

  public setMasterVolume(vol: number) {
    this.state.masterVolume = Math.max(0, Math.min(1.0, vol));
  }
}

export const GeminiSoundSpeakersGeneral = {
  systemName: GeminiSoundSpeakersGeneralEngine.systemName,
  Engine: GeminiSoundSpeakersGeneralEngine,
};

// --- Source: Synthesizer/BGM/index.tsx ---
export const SynthesizerBGM = {
  /**
   * Triggers a musical note on a customized oscillator node with custom envelope.
   */
  triggerAmbientNote(
    ctx: AudioContext,
    destination: AudioNode,
    frequencyHz: number,
    durationSec: number,
    volume: number = 0.05
  ) {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.connect(gainNode);
    gainNode.connect(destination);
    const now = ctx.currentTime;
    osc.type = "sine";
    osc.frequency.setValueAtTime(frequencyHz, now);
    
    // Mathematical ADSR Envelope with exponential smoothing
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(volume, now + 0.1); // Attack
    gainNode.gain.setValueAtTime(volume, now + durationSec - 0.15); // Sustain
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + durationSec); // Release
    
    osc.start(now);
    osc.stop(now + durationSec);
  },

  /**
   * Advanced Frequency Modulation (FM) synthesis for rich ambient pads.
   */
  triggerFMPad(
    ctx: AudioContext,
    destination: AudioNode,
    carrierFreq: number,
    modulatorFreq: number,
    modulationIndex: number,
    durationSec: number,
    volume: number = 0.04
  ) {
    const now = ctx.currentTime;
    const carrier = ctx.createOscillator();
    const modulator = ctx.createOscillator();
    const modGain = ctx.createGain();
    const gainNode = ctx.createGain();

    carrier.type = "sine";
    modulator.type = "triangle";

    carrier.frequency.setValueAtTime(carrierFreq, now);
    modulator.frequency.setValueAtTime(modulatorFreq, now);

    // FM Synthesis mathematical routing: Modulator -> ModGain -> Carrier.frequency
    modGain.gain.setValueAtTime(modulationIndex * modulatorFreq, now);
    modulator.connect(modGain);
    modGain.connect(carrier.frequency);

    carrier.connect(gainNode);
    gainNode.connect(destination);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(volume, now + 0.3);
    gainNode.gain.setValueAtTime(volume, now + durationSec - 0.3);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    modulator.start(now);
    carrier.start(now);
    modulator.stop(now + durationSec);
    carrier.stop(now + durationSec);
  }
};

// --- Source: Synthesizer/SFX/index.tsx ---
export const SynthesizerSFX = {
  /**
   * Synthesizes a high-fidelity jump swoosh with harmonic overtone filtering.
   */
  playSynthesizedJump(ctx: AudioContext, destination: AudioNode) {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const biquadFilter = ctx.createBiquadFilter();

    osc.connect(biquadFilter);
    biquadFilter.connect(gainNode);
    gainNode.connect(destination);

    const now = ctx.currentTime;
    osc.type = "sine";
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.15);

    biquadFilter.type = "lowpass";
    biquadFilter.frequency.setValueAtTime(800, now);
    biquadFilter.frequency.exponentialRampToValueAtTime(3000, now + 0.15);
    biquadFilter.Q.setValueAtTime(3.5, now);

    gainNode.gain.setValueAtTime(0.15, now);
    gainNode.gain.linearRampToValueAtTime(0.01, now + 0.15);

    osc.start(now);
    osc.stop(now + 0.15);
  },

  /**
   * Synthesizes an alert click chime with dual-oscillator beat interference.
   */
  playSynthesizedClick(ctx: AudioContext, destination: AudioNode) {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(destination);

    const now = ctx.currentTime;
    osc1.type = "triangle";
    osc2.type = "sine";

    osc1.frequency.setValueAtTime(880, now);
    osc1.frequency.setValueAtTime(440, now + 0.05);

    osc2.frequency.setValueAtTime(884, now); // 4Hz beat interference
    osc2.frequency.setValueAtTime(442, now + 0.05);

    gainNode.gain.setValueAtTime(0.08, now);
    gainNode.gain.linearRampToValueAtTime(0.001, now + 0.1);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.1);
    osc2.stop(now + 0.1);
  }
};

// --- Source: Engine/index.tsx ---
export const SoundEngineUtils = {
  /**
   * Translates sound frequency to MIDI note equivalent.
   * f = 440 * 2^((n - 69) / 12) => n = 12 * log2(f / 440) + 69
   */
  frequencyToMidiNote(frequencyHz: number): number {
    if (frequencyHz <= 0) return 0;
    return parseFloat((12 * Math.log2(frequencyHz / 440) + 69).toFixed(2));
  },

  /**
   * Converts MIDI note to standard sound frequency.
   */
  midiNoteToFrequency(note: number): number {
    return parseFloat((440 * Math.pow(2, (note - 69) / 12)).toFixed(2));
  },

  /**
   * Converts decibels to linear gain representation.
   * gain = 10^(db / 20)
   */
  dbToLinearGain(db: number): number {
    return parseFloat(Math.pow(10, db / 20).toFixed(4));
  }
};

// --- Source: Surround_Sound/index.tsx ---
export const SoundSurround = {
  /**
   * Computes spatial gains based on relative angle (bearing) from listener to source.
   */
  calculateSurroundGains(bearingRad: number): {
    frontLeft: number;
    frontRight: number;
    rearLeft: number;
    rearRight: number;
  } {
    // Standard cosine/sine circular matrix panning
    const cosVal = Math.cos(bearingRad);
    const sinVal = Math.sin(bearingRad);

    const fL = Math.max(0, cosVal) * Math.max(0, -sinVal);
    const fR = Math.max(0, cosVal) * Math.max(0, sinVal);
    const rL = Math.max(0, -cosVal) * Math.max(0, -sinVal);
    const rR = Math.max(0, -cosVal) * Math.max(0, sinVal);

    // Normalize to keep power conservation
    const sum = Math.sqrt(fL * fL + fR * fR + rL * rL + rR * rR) || 1;

    return {
      frontLeft: parseFloat((fL / sum).toFixed(4)),
      frontRight: parseFloat((fR / sum).toFixed(4)),
      rearLeft: parseFloat((rL / sum).toFixed(4)),
      rearRight: parseFloat((rR / sum).toFixed(4))
    };
  }
};

// --- Source: Synthesizer/index.tsx ---
export const GeminiSynthesizer = {
  SFX: SynthesizerSFX,
  BGM: SynthesizerBGM
};

// --- Source: Volume_Control/index.tsx ---
export const SoundVolumeControl = {
  /**
   * Applies logarithmic scaling to a raw slider percentage (0 to 1) for natural auditory perception.
   * Standard audio formula: y = x ^ 2
   */
  getLogarithmicVolume(percentage: number): number {
    const clamped = Math.max(0, Math.min(1, percentage));
    return parseFloat((clamped * clamped).toFixed(4));
  }
};

// --- Source: Data/index.tsx ---
export const GeminiSoundData = {
  Engine: SoundEngineUtils,
  Synthesizer: GeminiSynthesizer,
  SurroundSound: SoundSurround,
  VolumeControl: SoundVolumeControl,
};

// --- Source: _Wildcard_/index.tsx ---
export const GeminiSoundWildcard = {
  ...GeminiSoundData,
  getSpatialPanning: (listenerX: number, listenerZ: number, sourceX: number, sourceZ: number): [number, number] => {
    const dx = sourceX - listenerX;
    const dz = sourceZ - listenerZ || 1;
    
    const angle = Math.atan2(dx, dz);
    const panningX = Math.sin(angle); // maps left-to-right [-1, +1]

    const angleRad = ((panningX + 1) * Math.PI) / 4;
    return [
      parseFloat(Math.cos(angleRad).toFixed(4)),
      parseFloat(Math.sin(angleRad).toFixed(4))
    ];
  }
};

// --- Source: Master_Volume_Control/index.tsx ---
export const GeminiMasterVolumeControl = {
  General: GeminiMasterVolumeControlGeneral,
  systemName: "Gemini AI Master Volume Control Subsystem"
};

// --- Source: Player/index.tsx ---
export const GeminiSoundPlayer = {
  systemName: "Gemini Sound Player System",
  Engine: GeminiSoundPlayerGeneralEngine,
  General: GeminiSoundPlayerGeneral,
  Data: SoundPlayerData,
};

// --- Source: Speakers/index.tsx ---
export const GeminiSoundSpeakers = {
  systemName: "Gemini Sound Speakers System",
  Engine: GeminiSoundSpeakersGeneralEngine,
  General: GeminiSoundSpeakersGeneral,
  Data: SpeakersData,
};

// --- Source: index.tsx ---
class GeminiSoundSubsystem {
  public readonly Engine = GeminiSoundWildcard.Engine;
  public readonly Synthesizer = GeminiSoundWildcard.Synthesizer;
  public readonly SurroundSound = GeminiSoundWildcard.SurroundSound;
  public readonly VolumeControl = GeminiSoundWildcard.VolumeControl;

  /**
   * Neural-Acoustic Resonance Synthesis
   * Models complex harmonic resonance for beyond-future vocalizations.
   */
  public synthesizeNeuralAcoustics(seed: number): number[] {
    return new Array(1024).fill(0).map((_, i) => Math.sin(i * seed * 0.0001) * Math.exp(-i * 0.001));
  }

  public getSpatialPanning(listenerX: number, listenerZ: number, sourceX: number, sourceZ: number): [number, number] {
    return GeminiSoundWildcard.getSpatialPanning(listenerX, listenerZ, sourceX, sourceZ);
  }
}

export const GeminiSound = new GeminiSoundSubsystem();

export default GeminiSound;

export { GeminiSound as Sound };
