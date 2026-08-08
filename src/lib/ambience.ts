/**
 * Procedural ambience with the Web Audio API — no audio files, no music.
 * Muted by default; every sound is created on user opt-in.
 */

export type Cue = "typing" | "heartbeat" | "rain" | "wind" | "chime" | "piano" | "paper";

type Loop = { stop: () => void };

export class Ambience {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private loops = new Map<string, Loop>();
  private bgmAudio: HTMLAudioElement | null = null;
  enabled = true;

  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) return null; // Don't create until unlocked
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  private ensureBgm(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.bgmAudio) {
      this.bgmAudio = new Audio("/sound/bgm.mp3");
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = 0.55;
      this.bgmAudio.play().catch(() => {});
    }
    return this.bgmAudio;
  }

  /** Must be called once from a user gesture (click, keydown, etc.) */
  unlock() {
    if (typeof window === "undefined") return;
    const bgm = this.ensureBgm();
    if (bgm && (this.enabled || bgm.paused)) {
      bgm.play().catch(() => {});
    }

    if (this.ctx) return;
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    this.ctx = new Ctor();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(this.ctx.destination);
    void this.ctx.resume();
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    const bgm = this.ensureBgm();
    if (bgm) {
      if (on) {
        bgm.play().catch(() => {});
      } else {
        bgm.pause();
      }
    }

    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    this.master.gain.cancelScheduledValues(ctx.currentTime);
    this.master.gain.linearRampToValueAtTime(on ? 0.5 : 0.0001, ctx.currentTime + 0.8);
    if (!on) this.stopAll();
  }

  private noiseBuffer(ctx: AudioContext) {
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  /** Continuous beds: rain / wind / piano. Idempotent per key. */
  startLoop(cue: Extract<Cue, "rain" | "wind" | "piano" | "heartbeat">) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master || this.loops.has(cue)) return;

    if (cue === "rain" || cue === "wind") {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer(ctx);
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = cue === "rain" ? "bandpass" : "lowpass";
      filter.frequency.value = cue === "rain" ? 1400 : 380;
      filter.Q.value = cue === "rain" ? 0.7 : 0.4;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      gain.gain.linearRampToValueAtTime(cue === "rain" ? 0.28 : 0.16, ctx.currentTime + 2.5);
      src.connect(filter).connect(gain).connect(this.master);
      src.start();
      this.loops.set(cue, {
        stop: () => {
          gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.6);
          setTimeout(() => src.stop(), 1800);
        },
      });
      return;
    }

    if (cue === "heartbeat") {
      const timer = window.setInterval(() => this.thump(), 1900);
      this.thump();
      this.loops.set(cue, { stop: () => window.clearInterval(timer) });
      return;
    }

    // soft piano bed: slow arpeggio of sine partials
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33];
    let i = 0;
    const timer = window.setInterval(() => {
      this.tone(notes[i % notes.length]!, 3.4, 0.06, "sine");
      i++;
    }, 2600);
    this.loops.set(cue, { stop: () => window.clearInterval(timer) });
  }

  stopLoop(cue: string) {
    const loop = this.loops.get(cue);
    if (loop) {
      loop.stop();
      this.loops.delete(cue);
    }
  }

  stopAll() {
    for (const key of [...this.loops.keys()]) this.stopLoop(key);
  }

  private tone(freq: number, dur: number, peak: number, type: OscillatorType = "sine") {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(peak, ctx.currentTime + Math.min(0.3, dur * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(gain).connect(this.master);
    osc.start();
    osc.stop(ctx.currentTime + dur + 0.05);
  }

  private thump() {
    this.tone(54, 0.32, 0.5, "sine");
    window.setTimeout(() => this.tone(46, 0.28, 0.34, "sine"), 260);
  }

  /** One-shots. */
  play(cue: Extract<Cue, "typing" | "chime" | "paper" | "heartbeat">) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    if (cue === "typing") {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 2600;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.09, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
      src.connect(filter).connect(gain).connect(this.master);
      src.start();
      src.stop(ctx.currentTime + 0.08);
      return;
    }
    if (cue === "chime") {
      [1046.5, 1318.5, 1568, 2093].forEach((f, i) =>
        window.setTimeout(() => this.tone(f, 1.6, 0.12, "triangle"), i * 90),
      );
      return;
    }
    if (cue === "paper") {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 900;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      src.connect(filter).connect(gain).connect(this.master);
      src.start();
      src.stop(ctx.currentTime + 0.4);
      return;
    }
    this.thump();
  }
}

export const ambience = new Ambience();
