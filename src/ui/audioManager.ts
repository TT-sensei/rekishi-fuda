import { createAudio } from '../localAudio';
import {
  playWafuuConnectionFanfare,
  playWafuuDefeatFinale,
  playWafuuDrawFinale,
  playWafuuMissionClearSfx,
  playWafuuRoundResultSfx,
  playWafuuVictoryFanfare,
} from './wafuuSynth';

type AudioMgr = ReturnType<typeof createAudio>;

export type SfxName =
  | 'draw'
  | 'discard'
  | 'select'
  | 'paper'
  | 'yaku'
  | 'connection'
  | 'grand_connection'
  | 'mission_clear'
  | 'round_result'
  | 'round_result_final'
  | 'victory_fanfare'
  | 'defeat_finale'
  | 'draw_finale'
  | 'catalyst'
  | 'turn';

export class GameAudio {
  private readonly audio: AudioMgr | null;
  private loaded = false;
  private unlocked = false;
  private lastSynthFanfareAt = 0;

  constructor() {
    let instance: AudioMgr | null = null;
    try {
      instance = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: 'rekishi_fuda_muted',
        defaultSfxMinGapMs: 40,
      });
    } catch {
      instance = null;
    }
    this.audio = instance;
  }

  public async init(): Promise<void> {
    if (this.loaded || !this.audio) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_history.mp3',
      draw: 'assets/audio/card_draw.wav',
      discard: 'assets/audio/card_discard.wav',
      select: 'assets/audio/card_select.wav',
      paper: 'assets/audio/paper_rustle.wav',
      yaku: 'assets/audio/yaku_fanfare.wav',
      connection: 'assets/audio/connection_fanfare.wav',
      catalyst: 'assets/audio/catalyst_chime.wav',
      turn: 'assets/audio/turn_chime.wav',
    });
  }

  public unlockAndStartBgm(): void {
    if (!this.audio) return;
    if (!this.unlocked) {
      this.unlocked = true;
      try {
        void this.audio.unlock();
        this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
      } catch {
        // Ignore audio unlock failures on restricted browsers
      }
    } else if (this.audio.context?.state === 'suspended') {
      try {
        void this.audio.context.resume();
      } catch {
        // Ignore resume errors
      }
    }
  }

  public playSfx(name: SfxName): void {
    if (!this.unlocked || !this.audio) return;

    const isSynthName =
      name === 'connection' ||
      name === 'grand_connection' ||
      name === 'mission_clear' ||
      name === 'round_result' ||
      name === 'round_result_final' ||
      name === 'victory_fanfare' ||
      name === 'defeat_finale' ||
      name === 'draw_finale';

    if (isSynthName) {
      if (this.isMuted()) return;
      const now = performance.now();
      if (name !== 'mission_clear' && now - this.lastSynthFanfareAt < 140) return;
      this.lastSynthFanfareAt = now;
      try {
        const ctx = this.audio.context;
        const sfxGain = this.audio.sfxGain;
        if (ctx && sfxGain) {
          if (ctx.state === 'suspended') {
            void ctx.resume().catch(() => {});
          }
          if (name === 'connection' || name === 'grand_connection') {
            playWafuuConnectionFanfare(ctx, sfxGain, name);
          } else if (name === 'mission_clear') {
            playWafuuMissionClearSfx(ctx, sfxGain);
          } else if (name === 'round_result' || name === 'round_result_final') {
            playWafuuRoundResultSfx(ctx, sfxGain, name === 'round_result_final');
          } else if (name === 'victory_fanfare') {
            playWafuuVictoryFanfare(ctx, sfxGain);
          } else if (name === 'defeat_finale') {
            playWafuuDefeatFinale(ctx, sfxGain);
          } else if (name === 'draw_finale') {
            playWafuuDrawFinale(ctx, sfxGain);
          }
        }
      } catch {
        // Ignore transient Web Audio synthesis errors
      }
      return;
    }

    const rateJitter = name === 'select' || name === 'draw' ? 0.06 : 0.02;
    try {
      this.audio.playSfx(name, { jitter: rateJitter });
    } catch {
      // Ignore transient SFX errors
    }
  }

  public toggleMute(): boolean {
    if (!this.audio) return true;
    try {
      this.audio.toggleMute();
      return this.audio.isMuted();
    } catch {
      return false;
    }
  }

  public isMuted(): boolean {
    if (!this.audio) return true;
    try {
      return this.audio.isMuted();
    } catch {
      return false;
    }
  }
}
