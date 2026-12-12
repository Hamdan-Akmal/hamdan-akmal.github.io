// Web Audio API 16-bit Ambient Chiptune Synthesizer & UI SFX Engine
// Uses warm filtered pulse, triangle bass, and soft square arpeggios for pleasant background listening.

export type ChiptuneTrack = 'overworld' | 'tavern';

interface NoteEvent {
  midi: number | null;
  durationSteps: number;
}

const MIDI_TO_FREQ = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

// Overworld Breeze: Nostalgic SNES field theme in C Major / A Minor (96 BPM, 16th-note grid)
const OVERWORLD_MELODY: NoteEvent[] = [
  { midi: 72, durationSteps: 4 }, // C5
  { midi: 76, durationSteps: 2 }, // E5
  { midi: 79, durationSteps: 2 }, // G5
  { midi: 76, durationSteps: 4 }, // E5
  { midi: 74, durationSteps: 2 }, // D5
  { midi: 72, durationSteps: 2 }, // C5
  { midi: 69, durationSteps: 4 }, // A4
  { midi: 72, durationSteps: 2 }, // C5
  { midi: 74, durationSteps: 2 }, // D5
  { midi: 76, durationSteps: 6 }, // E5
  { midi: null, durationSteps: 2 },
  { midi: 77, durationSteps: 4 }, // F5
  { midi: 76, durationSteps: 2 }, // E5
  { midi: 74, durationSteps: 2 }, // D5
  { midi: 72, durationSteps: 4 }, // C5
  { midi: 71, durationSteps: 4 }, // B4
  { midi: 69, durationSteps: 4 }, // A4
  { midi: 67, durationSteps: 4 }, // G4
  { midi: 72, durationSteps: 8 }, // C5
];

const OVERWORLD_BASS: NoteEvent[] = [
  { midi: 48, durationSteps: 4 }, // C3
  { midi: 55, durationSteps: 4 }, // G3
  { midi: 45, durationSteps: 4 }, // A2
  { midi: 52, durationSteps: 4 }, // E3
  { midi: 41, durationSteps: 4 }, // F2
  { midi: 48, durationSteps: 4 }, // C3
  { midi: 43, durationSteps: 4 }, // G2
  { midi: 55, durationSteps: 4 }, // G3
  { midi: 41, durationSteps: 4 }, // F2
  { midi: 48, durationSteps: 4 }, // C3
  { midi: 43, durationSteps: 4 }, // G2
  { midi: 47, durationSteps: 4 }, // B2
  { midi: 45, durationSteps: 4 }, // A2
  { midi: 43, durationSteps: 4 }, // G2
  { midi: 48, durationSteps: 8 }, // C3
];

// Tavern Hearth: Cozy Dorian waltz-feel arpeggio loop in D Dorian (88 BPM)
const TAVERN_MELODY: NoteEvent[] = [
  { midi: 69, durationSteps: 3 }, // A4
  { midi: 72, durationSteps: 3 }, // C5
  { midi: 74, durationSteps: 6 }, // D5
  { midi: 76, durationSteps: 3 }, // E5
  { midi: 74, durationSteps: 3 }, // D5
  { midi: 72, durationSteps: 6 }, // C5
  { midi: 69, durationSteps: 3 }, // A4
  { midi: 67, durationSteps: 3 }, // G4
  { midi: 65, durationSteps: 3 }, // F4
  { midi: 67, durationSteps: 3 }, // G4
  { midi: 69, durationSteps: 6 }, // A4
  { midi: null, durationSteps: 6 },
  { midi: 74, durationSteps: 3 }, // D5
  { midi: 72, durationSteps: 3 }, // C5
  { midi: 69, durationSteps: 6 }, // A4
  { midi: 67, durationSteps: 3 }, // G4
  { midi: 65, durationSteps: 3 }, // F4
  { midi: 64, durationSteps: 6 }, // E4
  { midi: 62, durationSteps: 12 }, // D4
];

const TAVERN_BASS: NoteEvent[] = [
  { midi: 50, durationSteps: 6 }, // D3
  { midi: 48, durationSteps: 6 }, // C3
  { midi: 45, durationSteps: 6 }, // A2
  { midi: 48, durationSteps: 6 }, // C3
  { midi: 41, durationSteps: 6 }, // F2
  { midi: 43, durationSteps: 6 }, // G2
  { midi: 45, durationSteps: 6 }, // A2
  { midi: 45, durationSteps: 6 }, // A2
  { midi: 50, durationSteps: 6 }, // D3
  { midi: 48, durationSteps: 6 }, // C3
  { midi: 43, durationSteps: 6 }, // G2
  { midi: 45, durationSteps: 6 }, // A2
  { midi: 50, durationSteps: 12 }, // D3
];

class ChiptuneSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private isPlaying = false;
  private currentTrack: ChiptuneTrack = 'overworld';
  private volume = 0.28;
  private schedulerId: number | null = null;

  private melodyIdx = 0;
  private bassIdx = 0;
  private nextMelodyTime = 0;
  private nextBassTime = 0;
  private arpStep = 0;
  private nextArpTime = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 2600;
      this.filterNode.Q.value = 0.7;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(nextVol: number): void {
    this.volume = Math.max(0, Math.min(1, nextVol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getTrack(): ChiptuneTrack {
    return this.currentTrack;
  }

  public setTrack(track: ChiptuneTrack): void {
    if (this.currentTrack === track) return;
    this.currentTrack = track;
    if (this.isPlaying) {
      this.stopMusic();
      this.startMusic();
    }
  }

  public startMusic(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;

    this.isPlaying = true;
    const now = ctx.currentTime + 0.05;
    this.melodyIdx = 0;
    this.bassIdx = 0;
    this.arpStep = 0;
    this.nextMelodyTime = now;
    this.nextBassTime = now;
    this.nextArpTime = now;

    this.schedulerId = window.setInterval(() => this.scheduleAhead(), 60);
  }

  public stopMusic(): void {
    this.isPlaying = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.isPlaying;
  }

  private getStepDuration(): number {
    const bpm = this.currentTrack === 'overworld' ? 96 : 88;
    // 16th-note step in seconds
    return 60 / bpm / 4;
  }

  private scheduleAhead(): void {
    if (!this.isPlaying || !this.ctx || !this.filterNode) return;
    const lookahead = 0.22;
    const stepSec = this.getStepDuration();
    const melodySeq = this.currentTrack === 'overworld' ? OVERWORLD_MELODY : TAVERN_MELODY;
    const bassSeq = this.currentTrack === 'overworld' ? OVERWORLD_BASS : TAVERN_BASS;

    while (this.nextMelodyTime < this.ctx.currentTime + lookahead) {
      const ev = melodySeq[this.melodyIdx % melodySeq.length];
      const dur = ev.durationSteps * stepSec;
      if (ev.midi !== null) {
        this.playVoice(MIDI_TO_FREQ(ev.midi), this.nextMelodyTime, dur * 0.88, 'square', 0.14);
      }
      this.nextMelodyTime += dur;
      this.melodyIdx = (this.melodyIdx + 1) % melodySeq.length;
    }

    while (this.nextBassTime < this.ctx.currentTime + lookahead) {
      const ev = bassSeq[this.bassIdx % bassSeq.length];
      const dur = ev.durationSteps * stepSec;
      if (ev.midi !== null) {
        this.playVoice(MIDI_TO_FREQ(ev.midi), this.nextBassTime, dur * 0.92, 'triangle', 0.24);
      }
      this.nextBassTime += dur;
      this.bassIdx = (this.bassIdx + 1) % bassSeq.length;
    }

    // Subtle soft ambient chord sparkle arpeggio every 2 steps
    const arpChords =
      this.currentTrack === 'overworld'
        ? [60, 64, 67, 72]
        : [57, 60, 64, 69];

    while (this.nextArpTime < this.ctx.currentTime + lookahead) {
      const note = arpChords[this.arpStep % arpChords.length];
      this.playVoice(MIDI_TO_FREQ(note), this.nextArpTime, stepSec * 1.6, 'sine', 0.08);
      this.nextArpTime += stepSec * 2;
      this.arpStep = (this.arpStep + 1) % arpChords.length;
    }
  }

  private playVoice(
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    peakGain: number
  ): void {
    if (!this.ctx || !this.filterNode) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.04, duration));

    osc.connect(env);
    env.connect(this.filterNode);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  // Gentle 16-bit UI SFX (only plays if audio context is active & music or sfx enabled)
  public playCursorSfx(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filterNode) return;
    const now = ctx.currentTime;
    this.playVoice(660, now, 0.045, 'square', 0.07);
  }

  public playSelectSfx(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filterNode) return;
    const now = ctx.currentTime;
    this.playVoice(523.25, now, 0.06, 'square', 0.09);
    this.playVoice(783.99, now + 0.055, 0.11, 'square', 0.09);
  }

  public playStepSfx(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filterNode) return;
    const now = ctx.currentTime;
    this.playVoice(220, now, 0.035, 'triangle', 0.08);
  }

  public playSlashHitSfx(combo: number, enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filterNode) return;
    const now = ctx.currentTime;
    const pitchBoost = Math.min(combo - 1, 5) * 65;
    this.playVoice(440 + pitchBoost, now, 0.05, 'square', 0.12);
    this.playVoice(660 + pitchBoost, now + 0.035, 0.08, 'triangle', 0.14);
  }

  public playBombHitSfx(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filterNode) return;
    const now = ctx.currentTime;
    this.playVoice(160, now, 0.09, 'sawtooth', 0.14);
    this.playVoice(110, now + 0.06, 0.14, 'triangle', 0.16);
  }

  public playVictorySfx(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filterNode) return;
    const now = ctx.currentTime;
    this.playVoice(523.25, now, 0.08, 'square', 0.11);
    this.playVoice(659.25, now + 0.08, 0.08, 'square', 0.11);
    this.playVoice(783.99, now + 0.16, 0.16, 'square', 0.12);
  }
}

export const chiptuneSynth = new ChiptuneSynthEngine();
