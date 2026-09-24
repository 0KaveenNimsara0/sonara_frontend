// Web Audio API ambient audio synthesizer
// Generates warm, calming analog harmonic soundscapes without relying on external hotlinked audio files.
// Strictly requires explicit user interaction to start. Never autoplays.

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private gainNode: GainNode | null = null;
  private masterVolume: number = 0.6;
  private oscillators: OscillatorNode[] = [];
  private filter: BiquadFilterNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;

  public init() {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public play() {
    this.init();
    if (!this.ctx) return;

    if (this.isPlaying) return;

    // Master Gain
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.gainNode.gain.exponentialRampToValueAtTime(this.masterVolume * 0.4, this.ctx.currentTime + 1.2);
    this.gainNode.connect(this.ctx.destination);

    // Warm Low-pass acoustic filter
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(480, this.ctx.currentTime);
    this.filter.Q.setValueAtTime(1.5, this.ctx.currentTime);
    this.filter.connect(this.gainNode);

    // Subtle gentle LFO modulation for organic breath
    this.lfo = this.ctx.createOscillator();
    this.lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // 0.12 Hz slow sweep
    this.lfoGain = this.ctx.createGain();
    this.lfoGain.gain.setValueAtTime(160, this.ctx.currentTime);
    this.lfo.connect(this.lfoGain);
    this.lfoGain.connect(this.filter.frequency);
    this.lfo.start();

    // Harmonic chord cluster (D-minor 9th: D2, A2, F3, A3, E4, C5)
    // Warm pure sine and subtle triangle waves for audiophile timbre
    const freqs = [73.42, 110.00, 174.61, 220.00, 329.63, 523.25];
    const types: OscillatorType[] = ['sine', 'triangle', 'sine', 'sine', 'sine', 'sine'];
    const chordGains = [0.35, 0.25, 0.18, 0.14, 0.08, 0.05];

    this.oscillators = [];
    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.filter) return;
      const osc = this.ctx.createOscillator();
      const voiceGain = this.ctx.createGain();
      
      osc.type = types[idx];
      // Slight detune for rich dimensional presence
      osc.frequency.setValueAtTime(freq + (Math.random() * 0.4 - 0.2), this.ctx.currentTime);
      
      voiceGain.gain.setValueAtTime(chordGains[idx], this.ctx.currentTime);
      osc.connect(voiceGain);
      voiceGain.connect(this.filter);
      
      osc.start();
      this.oscillators.push(osc);
    });

    this.isPlaying = true;
  }

  public pause() {
    if (!this.isPlaying || !this.gainNode || !this.ctx) return;
    
    // Smooth fade out to avoid clicks
    this.gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.4);
    
    setTimeout(() => {
      this.oscillators.forEach(osc => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore already stopped
        }
      });
      this.oscillators = [];
      if (this.lfo) {
        try {
          this.lfo.stop();
          this.lfo.disconnect();
        } catch {
          // ignore
        }
      }
      this.isPlaying = false;
    }, 450);
  }

  public setVolume(vol: number) {
    this.masterVolume = Math.max(0, Math.min(1, vol));
    if (this.gainNode && this.ctx && this.isPlaying) {
      this.gainNode.gain.setValueAtTime(this.masterVolume * 0.4, this.ctx.currentTime);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getVolume(): number {
    return this.masterVolume;
  }
}

export const ambientAudio = new AmbientAudioEngine();
