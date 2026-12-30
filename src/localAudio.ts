// 自前の Web Audio 管理（BGM・効果音ファイル再生、ミュート保存）。音源が無い場合は無音で続行する。
export class LocalAudioManager {
  context: AudioContext | null = null;
  sfxGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private bgmSource: AudioBufferSourceNode | null = null;
  private muted: boolean;
  private readonly bgmVolume: number;
  private readonly sfxVolume: number;
  private readonly muteKey: string;
  private lastPlayAt = new Map<string, number>();
  private readonly minGapMs: number;

  constructor(opts: { bgmVolume: number; sfxVolume: number; muteStorageKey: string; defaultSfxMinGapMs?: number }) {
    this.bgmVolume = opts.bgmVolume;
    this.sfxVolume = opts.sfxVolume;
    this.muteKey = opts.muteStorageKey;
    this.minGapMs = opts.defaultSfxMinGapMs ?? 40;
    try { this.muted = localStorage.getItem(this.muteKey) === '1'; } catch { this.muted = false; }
  }
  private ensureContext(): AudioContext | null {
    if (this.context) return this.context;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.context = new AC();
      this.sfxGain = this.context.createGain();
      this.sfxGain.gain.value = this.muted ? 0 : this.sfxVolume;
      this.sfxGain.connect(this.context.destination);
      this.bgmGain = this.context.createGain();
      this.bgmGain.gain.value = 0;
      this.bgmGain.connect(this.context.destination);
    } catch { this.context = null; }
    return this.context;
  }
  async unlock(): Promise<void> {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') { try { await ctx.resume(); } catch { /* ignore */ } }
  }
  async load(sources: Record<string, string>): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;
    await Promise.all(Object.entries(sources).map(async ([id, url]) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return;
        this.buffers.set(id, await ctx.decodeAudioData(await res.arrayBuffer()));
      } catch { /* 音源が無ければ無音 */ }
    }));
  }
  playBgm(id: string, opts: { loop: boolean; volume: number; fadeMs: number }): void {
    const ctx = this.ensureContext();
    const buf = this.buffers.get(id);
    if (!ctx || !buf || !this.bgmGain || this.bgmSource) return;
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = opts.loop;
    src.connect(this.bgmGain);
    const target = this.muted ? 0 : Math.min(opts.volume, this.bgmVolume + 0.2);
    this.bgmGain.gain.cancelScheduledValues(ctx.currentTime);
    this.bgmGain.gain.setValueAtTime(0, ctx.currentTime);
    this.bgmGain.gain.linearRampToValueAtTime(target, ctx.currentTime + opts.fadeMs / 1000);
    src.start();
    this.bgmSource = src;
  }
  playSfx(id: string, opts?: { jitter?: number }): void {
    const ctx = this.ensureContext();
    const buf = this.buffers.get(id);
    if (!ctx || !buf || !this.sfxGain || this.muted) return;
    const now = performance.now();
    if (now - (this.lastPlayAt.get(id) ?? 0) < this.minGapMs) return;
    this.lastPlayAt.set(id, now);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    if (opts?.jitter) src.playbackRate.value = 1 + (Math.random() * 2 - 1) * opts.jitter;
    src.connect(this.sfxGain);
    src.start();
  }
  toggleMute(): void {
    this.muted = !this.muted;
    try { localStorage.setItem(this.muteKey, this.muted ? '1' : '0'); } catch { /* ignore */ }
    if (this.context && this.sfxGain) this.sfxGain.gain.value = this.muted ? 0 : this.sfxVolume;
    if (this.context && this.bgmGain) this.bgmGain.gain.value = this.muted ? 0 : this.bgmVolume;
  }
  isMuted(): boolean { return this.muted; }
}
export function createAudio(opts: { bgmVolume: number; sfxVolume: number; muteStorageKey: string; defaultSfxMinGapMs?: number }): LocalAudioManager {
  return new LocalAudioManager(opts);
}
