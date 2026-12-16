// Procedural WebAudio sound: a warm ambient pad under soft pentatonic
// chimes. No audio files, everything synthesised, started on first gesture.

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.master = null;
    this.padNodes = null;
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.enabled ? 0.9 : 0;
    const comp = this.ctx.createDynamicsCompressor();
    this.master.connect(comp);
    comp.connect(this.ctx.destination);
    this.startPad();
    return true;
  }

  setEnabled(on) {
    this.enabled = on;
    if (this.master) {
      this.master.gain.linearRampToValueAtTime(on ? 0.9 : 0, this.ctx.currentTime + 0.15);
    }
  }

  startPad() {
    const ctx = this.ctx;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 720;
    const gain = ctx.createGain();
    gain.gain.value = 0.045;
    filter.connect(gain);
    gain.connect(this.master);
    // A warm A-major-ish bed: A2 E3 C#4, slow breathing via LFO on the filter.
    for (const [freq, type] of [[110, 'triangle'], [164.8, 'sine'], [277.2, 'sine']]) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = (Math.random() - 0.5) * 7;
      osc.connect(filter);
      osc.start();
    }
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    this.padNodes = { filter, gain };
  }

  tone(freq, { at = 0, dur = 0.5, type = 'sine', vol = 0.16, glide = null } = {}) {
    if (!this.ensure()) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (glide) osc.frequency.exponentialRampToValueAtTime(glide, t0 + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  // Pentatonic chime that climbs with each difference found.
  found(step = 0) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
    const base = scale[Math.min(step, scale.length - 1)];
    this.tone(base, { dur: 0.7, vol: 0.18 });
    this.tone(base * 2, { at: 0.06, dur: 0.55, vol: 0.07 });
    this.tone(base * 1.5, { at: 0.12, dur: 0.6, vol: 0.09 });
  }

  miss() {
    this.tone(196, { dur: 0.28, type: 'triangle', vol: 0.12, glide: 147 });
  }

  hint() {
    this.tone(1318.5, { dur: 0.4, vol: 0.08 });
    this.tone(1760, { at: 0.14, dur: 0.5, vol: 0.07 });
  }

  click() {
    this.tone(880, { dur: 0.09, type: 'triangle', vol: 0.06 });
  }

  complete() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      this.tone(f, { at: i * 0.13, dur: 0.9, vol: 0.15 });
      this.tone(f / 2, { at: i * 0.13, dur: 0.9, type: 'triangle', vol: 0.06 });
    });
    this.tone(1568, { at: 0.72, dur: 1.3, vol: 0.1 });
  }
}
