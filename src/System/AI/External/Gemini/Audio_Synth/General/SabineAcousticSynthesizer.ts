/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Sabine & Helmholtz Web Audio Acoustic Synthesizer
 * Generates dynamic, high-fidelity ambient soundscapes based on Gemini geophysical parameters.
 */

export interface SyntheticAmbientOptions {
  windSpeed?: number;
  helmholtzHz?: number;
  reverbDecaySec?: number;
  absorptionAlpha?: number;
  biome?: string;
}

export class SabineAcousticSynthesizer {
  private static activeNodes: Array<{ stop: (time: number) => void; disconnect: () => void }> = [];
  private static masterGainNode: GainNode | null = null;

  public static triggerScape(
    ctx: AudioContext,
    dest: AudioNode,
    theme: string,
    options?: SyntheticAmbientOptions
  ): void {
    this.stopScape(ctx);

    const targetWind = typeof options?.windSpeed === "number" ? Math.max(0, options.windSpeed) : 3.0;
    const targetHelmholtz = typeof options?.helmholtzHz === "number" && options.helmholtzHz > 20
      ? options.helmholtzHz
      : Math.min(220, Math.max(45, 40 + theme.length * 3));
    const targetReverb = typeof options?.reverbDecaySec === "number" ? options.reverbDecaySec : 1.2;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.065, ctx.currentTime + 2.5); // Smooth scientific fade-in
    masterGain.connect(dest);
    this.masterGainNode = masterGain;

    // 1. Helmholtz Resonator Drone Oscillator
    const droneOsc = ctx.createOscillator();
    droneOsc.type = "sine";
    droneOsc.frequency.setValueAtTime(targetHelmholtz, ctx.currentTime);

    // Filter to isolate resonant acoustic chamber harmonics
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(targetHelmholtz, ctx.currentTime);
    bandpass.Q.setValueAtTime(Math.min(8.0, 1.5 + targetReverb * 1.2), ctx.currentTime);

    droneOsc.connect(bandpass);
    bandpass.connect(masterGain);
    droneOsc.start();
    this.activeNodes.push({
      stop: (t) => {
        try { droneOsc.stop(t); } catch {}
      },
      disconnect: () => {
        try { droneOsc.disconnect(); } catch {}
        try { bandpass.disconnect(); } catch {}
      }
    });

    // 2. Slow Low-Frequency Modulation (LFO) simulating atmospheric barometric drift
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    const lfoFreq = 0.08 + Math.min(0.2, targetWind * 0.02);
    lfo.frequency.setValueAtTime(lfoFreq, ctx.currentTime);
    lfoGain.gain.setValueAtTime(Math.min(15, 6 + targetWind * 2), ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(droneOsc.frequency);
    lfo.start();
    this.activeNodes.push({
      stop: (t) => {
        try { lfo.stop(t); } catch {}
      },
      disconnect: () => {
        try { lfo.disconnect(); } catch {}
        try { lfoGain.disconnect(); } catch {}
      }
    });

    // 3. Pink Noise Wind Texture (2-second loopable buffer)
    if (targetWind > 0.5) {
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        data[i] = (b0 + b1 + b2 + white * 0.5362) * 0.04;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = "lowpass";
      const cutoff = Math.min(1800, 200 + targetWind * 160);
      windFilter.frequency.setValueAtTime(cutoff, ctx.currentTime);

      const windGain = ctx.createGain();
      windGain.gain.setValueAtTime(Math.min(0.04, 0.005 + targetWind * 0.005), ctx.currentTime);

      noiseSource.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(masterGain);
      noiseSource.start();

      this.activeNodes.push({
        stop: (t) => {
          try { noiseSource.stop(t); } catch {}
        },
        disconnect: () => {
          try { noiseSource.disconnect(); } catch {}
          try { windFilter.disconnect(); } catch {}
          try { windGain.disconnect(); } catch {}
        }
      });
    }
  }

  public static stopScape(ctx?: AudioContext): void {
    const fadeDuration = 0.6;
    if (this.masterGainNode && ctx && ctx.state !== "closed") {
      try {
        const now = ctx.currentTime;
        this.masterGainNode.gain.cancelScheduledValues(now);
        this.masterGainNode.gain.setValueAtTime(this.masterGainNode.gain.value, now);
        this.masterGainNode.gain.linearRampToValueAtTime(0.0001, now + fadeDuration);
      } catch {}
    }

    const stopTime = ctx && ctx.state !== "closed" ? ctx.currentTime + fadeDuration : 0;
    for (const node of this.activeNodes) {
      try { node.stop(stopTime); } catch {}
    }

    setTimeout(() => {
      for (const node of this.activeNodes) {
        try { node.disconnect(); } catch {}
      }
      this.activeNodes = [];
      this.masterGainNode = null;
    }, (fadeDuration + 0.1) * 1000);
  }
}
