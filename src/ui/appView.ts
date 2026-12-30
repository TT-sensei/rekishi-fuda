import gsap from 'gsap';
import {
  areHistoricallyLinked,
  CARD_ATTRIBUTES,
  CARD_BY_ID,
  CATEGORIES,
  CURRICULUM_TIERS,
  ERAS,
} from '../data/cards';
import { CollectionStore } from '../data/collectionStore';
import {
  LONG_TERM_MISSION_BY_ID,
  LONG_TERM_MISSIONS,
  MissionStore,
} from '../data/missions';
import { FIGURE_STUDY_PROFILES, getRelatedStudyProfile } from '../data/studyData';
import {
  getCardSpecialCombos,
  getCardThemes,
  HISTORICAL_THEMES,
  SPECIAL_CONNECTION_COMBOS,
} from '../data/themes';
import { getCardAttribute } from '../data/yaku';
import { AI_DIFFICULTY_PROFILES, HistoricalCardEngine } from '../engine/gameEngine';
import { AiDifficulty, GameSnapshot, MatchOutcome } from '../types';
import { AlbumModalController, AlbumTab } from './albumModal';
import { AmbientTableCanvas } from './ambientCanvas';
import { GameAudio } from './audioManager';
import { MissionModalController, MissionModalTab } from './missionModal';
import { StudyModalController, StudyModalTab } from './studyModal';

const KANJI_NUMERALS = ['', '壱', '弐', '参', '四', '五', '六', '七', '八', '九', '拾'];

function toKanjiNum(n: number): string {
  return KANJI_NUMERALS[n] ?? String(n);
}

export class AppView {
  private root: HTMLElement;
  private modalRoot: HTMLElement;
  private engine: HistoricalCardEngine;
  private audio: GameAudio;
  private collection: CollectionStore;
  private missionStore: MissionStore;
  private studyModal: StudyModalController;
  private missionModal: MissionModalController;
  private albumModal: AlbumModalController;
  private ambient: AmbientTableCanvas | null = null;
  private discoveryPromptCardId: string | null = null;
  private missionDrawerOpen = false;
  private lastScrollSignature = '';
  private lastGameOverSignature = '';
  private activeLongPressTimer: number | null = null;
  private activeChargeTimer: number | null = null;
  private activeLongPressEl: HTMLElement | null = null;
  private suppressClickUntil = 0;

  constructor(
    root: HTMLElement,
    modalRoot: HTMLElement,
    engine: HistoricalCardEngine,
    audio: GameAudio,
    collection: CollectionStore,
    missionStore: MissionStore
  ) {
    this.root = root;
    this.modalRoot = modalRoot;
    this.engine = engine;
    this.audio = audio;
    this.collection = collection;
    this.missionStore = missionStore;
    this.studyModal = new StudyModalController(this.modalRoot, this.collection, () =>
      this.audio.playSfx('select')
    );
    this.missionModal = new MissionModalController(
      this.modalRoot,
      this.missionStore,
      () => this.audio.playSfx('select'),
      () => this.render(this.engine.getSnapshot())
    );
    this.albumModal = new AlbumModalController(
      this.modalRoot,
      this.collection,
      this.missionStore,
      this.studyModal,
      () => this.audio.playSfx('select'),
      () => this.render(this.engine.getSnapshot())
    );
  }

  public setAmbient(ambient: AmbientTableCanvas | null): void {
    this.ambient = ambient;
  }

  public isStudyModalOpen(): boolean {
    return this.studyModal.isOpen();
  }

  public isMissionModalOpen(): boolean {
    return this.missionModal.isOpen();
  }

  public isAlbumModalOpen(): boolean {
    return this.albumModal.isOpen();
  }

  public isAnyModalOpen(): boolean {
    return this.studyModal.isOpen() || this.missionModal.isOpen() || this.albumModal.isOpen();
  }

  public closeStudyModal(): void {
    this.studyModal.hide();
  }

  public closeAllModals(): void {
    if (this.studyModal.isOpen()) this.studyModal.hide();
    if (this.missionModal.isOpen()) this.missionModal.hide();
    if (this.albumModal.isOpen()) this.albumModal.hide();
  }

  public openStudyModal(tab: StudyModalTab, cardId?: string, inHandCardIds: string[] = []): void {
    if (this.missionModal.isOpen()) this.missionModal.hide();
    if (this.albumModal.isOpen()) this.albumModal.hide();
    this.studyModal.show(tab, cardId, inHandCardIds);
  }

  public openMissionModal(tab: MissionModalTab = 'match', snap?: GameSnapshot): void {
    if (this.studyModal.isOpen()) this.studyModal.hide();
    if (this.albumModal.isOpen()) this.albumModal.hide();
    this.missionModal.show(tab, snap ?? this.engine.getSnapshot());
  }

  public openAlbumModal(tab: AlbumTab = 'cards', snap?: GameSnapshot): void {
    if (this.studyModal.isOpen()) this.studyModal.hide();
    if (this.missionModal.isOpen()) this.missionModal.hide();
    this.albumModal.show(tab, snap ?? this.engine.getSnapshot());
  }

  private getDisplayHandCardIds(snap: GameSnapshot): string[] {
    if (snap.screen !== 'playing') return [];
    const displayPlayer = snap.mode === 'vs_ai' ? snap.players[0] : snap.players[snap.activePlayer];
    return displayPlayer.hand.map((h) => h.cardId);
  }

  private openCardQuickDetail(cardId: string, snap: GameSnapshot): void {
    if (!CARD_BY_ID[cardId]) return;
    this.audio.unlockAndStartBgm();
    this.audio.playSfx('select');
    if (this.missionModal.isOpen()) this.missionModal.hide();
    if (this.albumModal.isOpen()) this.albumModal.hide();
    this.studyModal.showCardDetail(cardId, this.getDisplayHandCardIds(snap));
  }

  private clearLongPressTimers(): void {
    if (this.activeLongPressTimer !== null) {
      window.clearTimeout(this.activeLongPressTimer);
      this.activeLongPressTimer = null;
    }
    if (this.activeChargeTimer !== null) {
      window.clearTimeout(this.activeChargeTimer);
      this.activeChargeTimer = null;
    }
    if (this.activeLongPressEl) {
      this.activeLongPressEl.classList.remove('is-long-pressing');
      this.activeLongPressEl = null;
    }
  }

  public checkFirstTimeDiscovery(snap: GameSnapshot): void {
    if (snap.screen !== 'playing') return;
    const active = snap.players[snap.activePlayer];
    if (active.isAi) return;

    const handIds = active.hand.map((h) => h.cardId);
    const newly = this.collection.recordObtained(handIds);

    if (snap.lastDrawnUids.length > 0) {
      const drawnItem = active.hand.find((h) => snap.lastDrawnUids.includes(h.uid) && newly.includes(h.cardId));
      if (drawnItem) {
        this.discoveryPromptCardId = drawnItem.cardId;
        return;
      }
    }
    if (newly.length > 0 && !this.discoveryPromptCardId) {
      const figFirst = newly.find((id) => CARD_BY_ID[id]?.kind === 'figure') ?? newly[0];
      this.discoveryPromptCardId = figFirst;
    }
  }

  public render(snap: GameSnapshot): void {
    this.clearLongPressTimers();
    this.checkFirstTimeDiscovery(snap);
    this.missionModal.updateSnapshot(snap);
    this.albumModal.updateSnapshot(snap);

    if (snap.screen === 'title') {
      this.discoveryPromptCardId = null;
      this.missionDrawerOpen = false;
      this.lastGameOverSignature = '';
      this.ambient?.clearScrollFx();
      this.renderTitleScreen(snap);
      return;
    }

    if (snap.screen === 'gameover') {
      this.discoveryPromptCardId = null;
      this.missionDrawerOpen = false;
      this.renderGameOverScreen(snap);
      return;
    }

    this.lastGameOverSignature = '';
    this.renderGameplayScreen(snap);
  }

  private renderTitleScreen(snap: GameSnapshot): void {
    const featuredIds = [
      'fig_himiko',
      'fig_shomu',
      'fig_murasaki',
      'fig_nobunaga',
      'fig_saigo',
    ];
    const obtained = this.collection.getCount();
    const totalCards = Object.keys(CARD_BY_ID).length;
    const figCount = Object.values(CARD_BY_ID).filter((c) => c.kind === 'figure').length;
    const relatedCount = totalCards - figCount;
    const isCpu = snap.mode === 'vs_ai';
    const diffProfile = AI_DIFFICULTY_PROFILES[snap.aiDifficulty];
    const missionUnlocked = this.missionStore.getUnlockedCount();
    const missionTotal = LONG_TERM_MISSIONS.length;
    const equippedTitle = this.missionStore.getEquippedTitleLabel();
    const stats = this.missionStore.getStats();

    const modeBadge = isCpu
      ? `AI対戦（${diffProfile.label}）・全${snap.maxRounds}回戦`
      : `ローカル${snap.playerCount}人対戦・全${snap.maxRounds}回戦`;

    const startLabel = isCpu
      ? `🎓 対局をはじめる（AI:${diffProfile.label}・${snap.maxRounds}回戦）`
      : `⚔️ ローカル${snap.playerCount}人対戦をはじめる（全${snap.maxRounds}回戦）`;

    this.root.innerHTML = `
      <div class="title-screen">
        <div class="title-top-actions">
          ${
            equippedTitle
              ? `<span class="title-equipped-pill" title="装備中の称号">🏅 ${equippedTitle}</span>`
              : ''
          }
          <button class="hud-pill-btn" data-action="toggle-mute">${this.audio.isMuted() ? '🔇 音オフ' : '🔊 音オン'}</button>
        </div>

        <div class="title-hero">
          <div class="title-emblem-tag">${modeBadge}｜${snap.missionsEnabled ? '🎯 歴史ミッションON' : '通常ルール'}｜最終戦2倍</div>
          <h1 class="title-main">時代をつなぐ歴史札</h1>
          <p class="title-sub">
            人物${figCount}人＋歴史カード${relatedCount}種！4属性「人・政・文・戦」×時代×${HISTORICAL_THEMES.length}の歴史テーマ×専用つながり${SPECIAL_CONNECTION_COMBOS.length}種。<br />
            手札8枚から最大3枚交換 → 最大5枚で役づくり！交換しなければ+8点、最終${snap.maxRounds}回戦は得点2倍！
          </p>
          <p class="tt-guide"><span class="tt-pill">小学6年生 社会・歴史</span><span class="tt-pill tt-pill-soft">TT-sensei</span><img class="tt-face" src="https://tt-sensei.github.io/navi-character-/assets/web/characters/nami/expressions/01-normal-smile.webp" alt="なみ" onerror="this.style.display='none'"><span><strong>なみ</strong>「人物とできごとのつながりを見つけると、役が強くなるよ。時代の流れを意識してみよう！」</span></p>
          <p class="tt-note">記録はこの端末の中だけに保存されます。外部へ送信しません。</p>

          <div class="title-card-fan" aria-hidden="true">
            ${featuredIds
              .map((id, i) => {
                const c = CARD_BY_ID[id];
                const era = ERAS[c.era];
                return `
                  <div class="fan-card" style="--fan-i:${i - 2};--fan-abs:${Math.abs(i - 2)};--era-color:${era.color};--era-accent:${era.accent}">
                    <div class="fan-card-top">${c.name}</div>
                    <img src="${c.imagePath}" alt="${c.name}" />
                    <div class="holo-sheen"></div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="title-config-box" role="region" aria-label="対局設定">
            <div class="config-row">
              <span class="config-label">対戦形式</span>
              <div class="config-pills">
                <button
                  type="button"
                  class="config-pill ${isCpu ? 'is-active' : ''}"
                  data-config-mode="vs_ai"
                  aria-pressed="${isCpu ? 'true' : 'false'}"
                >🎓 AI対戦（2人）</button>
                <button
                  type="button"
                  class="config-pill ${!isCpu ? 'is-active' : ''}"
                  data-config-mode="local2p"
                  aria-pressed="${!isCpu ? 'true' : 'false'}"
                >⚔️ ローカル対戦（2〜4人）</button>
              </div>
            </div>

            ${
              isCpu
                ? `
              <div class="config-row">
                <span class="config-label">AIの強さ</span>
                <div class="config-pills">
                  ${(['easy', 'normal', 'hard'] as const)
                    .map((diff) => {
                      const prof = AI_DIFFICULTY_PROFILES[diff];
                      const active = snap.aiDifficulty === diff;
                      return `
                        <button
                          type="button"
                          class="config-pill ${active ? 'is-active' : ''}"
                          data-config-difficulty="${diff}"
                          aria-pressed="${active ? 'true' : 'false'}"
                          title="${prof.shortDesc}"
                        >${prof.icon} ${prof.label}</button>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `
                : `
              <div class="config-row">
                <span class="config-label">プレイ人数</span>
                <div class="config-pills">
                  ${([2, 3, 4] as const)
                    .map((cnt) => {
                      const active = snap.playerCount === cnt;
                      return `
                        <button
                          type="button"
                          class="config-pill ${active ? 'is-active' : ''}"
                          data-config-players="${cnt}"
                          aria-pressed="${active ? 'true' : 'false'}"
                        >👥 ${cnt}人対戦</button>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `
            }

            <div class="config-row">
              <span class="config-label">回戦数</span>
              <div class="config-pills">
                ${([3, 5, 7] as const)
                  .map((rds) => {
                    const active = snap.maxRounds === rds;
                    return `
                      <button
                        type="button"
                        class="config-pill ${active ? 'is-active' : ''}"
                        data-config-rounds="${rds}"
                        aria-pressed="${active ? 'true' : 'false'}"
                      >${rds}回戦</button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <div class="config-row">
              <span class="config-label">歴史ミッション</span>
              <div class="config-pills">
                <button
                  type="button"
                  class="config-pill ${snap.missionsEnabled ? 'is-active' : ''}"
                  data-config-missions="on"
                  aria-pressed="${snap.missionsEnabled ? 'true' : 'false'}"
                >🎯 ON（特別お題あり）</button>
                <button
                  type="button"
                  class="config-pill ${!snap.missionsEnabled ? 'is-active' : ''}"
                  data-config-missions="off"
                  aria-pressed="${!snap.missionsEnabled ? 'true' : 'false'}"
                >OFF（通常）</button>
              </div>
            </div>

            <div class="title-seat-preview" aria-label="参加メンバー">
              ${snap.players
                .map(
                  (p) => `
                  <span class="seat-chip">
                    <span class="player-dot ${p.colorClass}"></span>
                    <span class="seat-icon" aria-hidden="true">${p.icon}</span>
                    <span class="seat-name">${p.name}</span>
                    ${p.aiTagline ? `<small class="seat-tag">${p.aiTagline}</small>` : ''}
                  </span>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="title-cta-stack">
            <button class="btn-primary-hero" data-action="start-match">
              ${startLabel}
            </button>
          </div>

          <div class="title-study-modes">
            <button class="mode-pill-btn is-album-mode-btn" data-open-album="cards">📔 歴史手帖（アルバム） (${obtained}/${totalCards})</button>
            <button class="mode-pill-btn is-mission-mode-btn" data-open-mission="match">🎯 歴史ミッション (${missionUnlocked}/${missionTotal})</button>
            <button class="mode-pill-btn is-record-mode-btn" data-open-mission="records">📊 記録・戦績${stats.highScore > 0 ? ` (${stats.highScore}点)` : ''}</button>
            <button class="mode-pill-btn" data-open-study="study">📖 学習モード</button>
            <button class="mode-pill-btn" data-open-study="explore">🔗 つながり発見</button>
          </div>
        </div>
      </div>
    `;

    this.root.querySelectorAll<HTMLElement>('[data-config-mode]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        const mode = el.dataset.configMode === 'local2p' ? 'local2p' : 'vs_ai';
        this.engine.setMatchConfig({
          mode,
          playerCount: mode === 'vs_ai' ? 2 : snap.playerCount,
        });
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-config-players]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        const cnt = Number(el.dataset.configPlayers);
        if (cnt === 2 || cnt === 3 || cnt === 4) {
          this.engine.setMatchConfig({ mode: 'local2p', playerCount: cnt });
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-config-difficulty]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        const diff = el.dataset.configDifficulty as AiDifficulty | undefined;
        if (diff === 'easy' || diff === 'normal' || diff === 'hard') {
          this.engine.setMatchConfig({ aiDifficulty: diff, mode: 'vs_ai', playerCount: 2 });
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-config-rounds]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        const rds = Number(el.dataset.configRounds);
        if (rds === 3 || rds === 5 || rds === 7) {
          this.engine.setMatchConfig({ maxRounds: rds });
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-config-missions]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        const enabled = el.dataset.configMissions !== 'off';
        this.engine.setMatchConfig({ missionsEnabled: enabled });
      });
    });

    this.root.querySelector('[data-action="start-match"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.startNewMatch();
    });
    this.root.querySelector('[data-action="toggle-mute"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.toggleMute();
      this.renderTitleScreen(snap);
    });
    this.root.querySelectorAll<HTMLElement>('[data-open-album]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        const raw = el.dataset.openAlbum;
        const tab: AlbumTab =
          raw === 'connections' ? 'connections' : raw === 'missions' ? 'missions' : 'cards';
        this.openAlbumModal(tab, snap);
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-open-study]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        this.openStudyModal((el.dataset.openStudy as StudyModalTab) ?? 'study');
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-open-mission]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        const raw = el.dataset.openMission;
        const tab: MissionModalTab =
          raw === 'longterm' ? 'longterm' : raw === 'records' ? 'records' : 'match';
        this.openMissionModal(tab, snap);
      });
    });
  }

  private renderGameplayScreen(snap: GameSnapshot): void {
    const active = snap.players[snap.activePlayer] ?? snap.players[0];
    const isAiTurn = active.isAi;
    const displayPlayer = snap.mode === 'vs_ai' ? snap.players[0] : active;
    const otherPlayers = snap.players.filter((p) => p.id !== displayPlayer.id);
    const selectedSet = new Set(isAiTurn ? [] : snap.selectedUids);
    const connectedSet = new Set(snap.connectedUids);
    const drawnSet = new Set(isAiTurn ? [] : snap.lastDrawnUids);

    const inspectItem =
      displayPlayer.hand.find((h) => h.uid === snap.focusedUid) ??
      displayPlayer.hand.find((h) => drawnSet.has(h.uid)) ??
      displayPlayer.hand[0];
    const inspectCard = inspectItem ? CARD_BY_ID[inspectItem.cardId] : null;

    const isExchangePhase = snap.phase === 'exchange' && !isAiTurn;
    const canConfirmExchange = isExchangePhase && snap.selectedUids.length >= 1 && snap.selectedUids.length <= 3;
    const isMakeYakuPhase = snap.phase === 'make_yaku' && !isAiTurn;
    const canPlayYaku = isMakeYakuPhase && Boolean(snap.selectedYaku);
    const activeNoChangeBonus = snap.noChangeBonusActive ? snap.noChangeBonusPoints : 0;
    const roundMult = snap.roundMultiplier;
    const calcPreviewPts = (basePts: number): number =>
      (basePts + activeNoChangeBonus) * roundMult;

    // First-time discovery prompt bar
    let discoveryHtml = '';
    if (this.discoveryPromptCardId && !snap.scrollEvent && snap.phase !== 'handoff') {
      const dc = CARD_BY_ID[this.discoveryPromptCardId];
      if (dc) {
        const q =
          dc.kind === 'figure'
            ? FIGURE_STUDY_PROFILES[dc.id]?.discoveryQuestion
            : getRelatedStudyProfile(dc.id).discoveryQuestion;
        discoveryHtml = `
          <div class="discovery-toast" role="status">
            <div class="discovery-toast-main">
              <span class="discovery-badge">✨ はじめて獲得！</span>
              <span class="discovery-question">${q}</span>
            </div>
            <div class="discovery-toast-actions">
              <button class="btn-discovery-read" data-action="read-discovery" data-card-id="${dc.id}">解説を見る</button>
              <button class="btn-discovery-close" data-action="dismiss-discovery" aria-label="閉じる">✕</button>
            </div>
          </div>
        `;
      }
    }

    // Live Yaku Preview & Step Guidance Bar HTML
    let yakuBarHtml = '';
    if (isAiTurn) {
      const aiActionText =
        snap.phase === 'exchange'
          ? '手札8枚を見て交換する札を選んでいます…'
          : snap.noChangeBonusActive
          ? '交換なしで勝負！捨てないボーナス付きで役を選んでいます…'
          : '8枚から最適な基本の役・歴史テーマの役を選んでいます…';
      yakuBarHtml = `
        <div class="yaku-builder-bar is-ai-thinking">
          <div class="ai-thinking-row">
            <span class="yaku-cat-pill">${active.icon} AI思考中</span>
            <span class="ai-thinking-text">${active.name}が${aiActionText}</span>
            ${
              snap.noChangeBonusActive
                ? `<span class="yaku-sub-pill is-nochange">✨ 捨てないボーナス +${snap.noChangeBonusPoints}点</span>`
                : ''
            }
            ${
              snap.isFinalRound
                ? '<span class="yaku-sub-pill is-final-mult">🔥 最終戦 得点×2</span>'
                : ''
            }
          </div>
        </div>
      `;
    } else if (isExchangePhase) {
      const keptCount = Math.max(0, displayPlayer.hand.length - snap.lastRefillCount);
      const refillNote =
        snap.currentRound >= 2
          ? snap.lastRefillCount > 0
            ? `残した${keptCount}枚＋${snap.lastRefillCount}枚補充して8枚！`
            : '前の回の手札8枚をそのまま持ち越し！'
          : '';
      const hintYakus =
        snap.suggestedYakus.length > 0
          ? `<div class="discard-yaku-hint">いまの手札で出せる役候補：${snap.suggestedYakus
              .slice(0, 2)
              .map((s) => `${s.primaryName} (+${s.totalPoints}点)`)
              .join(' ／ ')}（交換せず進むと <strong>+${snap.noChangeBonusPoints}点ボーナス</strong>${
              snap.isFinalRound ? '・最終戦×2！' : ''
            }）</div>`
          : `<div class="discard-yaku-hint">同じ歴史テーマ・同じ属性・同じ時代の札を残して入れ替えよう！（交換しなければ +${snap.noChangeBonusPoints}点ボーナス）</div>`;
      yakuBarHtml = `
        <div class="yaku-builder-bar is-discard-phase">
          <div class="discard-guide-row">
            <span class="yaku-cat-pill is-discard-pill">① カード交換（最大3枚）</span>
            <span class="discard-guide-text">${
              snap.selectedUids.length > 0
                ? `${snap.selectedUids.length}枚選択中：「選んで交換」で同じ枚数を山札から引きます！`
                : `${refillNote}最大3枚交換するか、「交換しない」で捨てないボーナス +${snap.noChangeBonusPoints}点を狙おう！`
            }</span>
          </div>
          ${hintYakus}
        </div>
      `;
    } else if (snap.selectedYaku) {
      const y = snap.selectedYaku;
      const isSpecialCombo = y.hasThemeYaku;
      const subtotalPts = y.totalPoints + activeNoChangeBonus;
      const finalPreviewPts = subtotalPts * roundMult;
      const breakdownPills = [
        ...y.yakus.map(
          (item) =>
            `<span class="yaku-sub-pill ${item.kind === 'theme' ? 'is-theme' : 'is-basic'}">${
              item.themeName ? `${item.name}「${item.themeName}」` : item.name
            } +${item.points}点</span>`
        ),
        ...(activeNoChangeBonus > 0
          ? [
              `<span class="yaku-sub-pill is-nochange">✨ 捨てないボーナス +${activeNoChangeBonus}点</span>`,
            ]
          : []),
        ...(roundMult > 1
          ? [
              `<span class="yaku-sub-pill is-final-mult">🔥 最終戦 得点×${roundMult}</span>`,
            ]
          : []),
      ].join('');
      const formulaHint =
        roundMult > 1
          ? `<small class="yaku-preview-formula">(${subtotalPts}点×2)</small>`
          : '';
      yakuBarHtml = `
        <div class="yaku-builder-bar is-valid ${isSpecialCombo ? 'is-special-combo' : ''} ${
          snap.isFinalRound ? 'is-final-preview' : ''
        }">
          <div class="yaku-preview-head">
            <span class="yaku-cat-pill ${isSpecialCombo ? 'is-special-pill' : ''}">${y.categoryLabel}</span>
            <strong class="yaku-preview-name">${y.primaryName}</strong>
            <span class="yaku-preview-pts">合計 +${finalPreviewPts}点 ${formulaHint}</span>
          </div>
          <div class="yaku-breakdown-row">${breakdownPills}</div>
        </div>
      `;
    } else {
      const invalidMsg =
        snap.selectedUids.length >= 1
          ? `<div class="yaku-invalid-msg">選んだ${snap.selectedUids.length}枚ではまだ役になりません。同じ歴史テーマ2〜5枚、同じ属性3〜4枚、同時代3枚、連続する3時代、4属性そろいを目指そう！</div>`
          : '';
      const activeBonusStrip =
        activeNoChangeBonus > 0 || snap.isFinalRound
          ? `<div class="active-bonus-strip">
              ${
                activeNoChangeBonus > 0
                  ? `<span class="yaku-sub-pill is-nochange">✨ 捨てないボーナス発動中 (+${activeNoChangeBonus}点)</span>`
                  : ''
              }
              ${
                snap.isFinalRound
                  ? '<span class="yaku-sub-pill is-final-mult">🔥 最終戦！合計得点×2</span>'
                  : ''
              }
            </div>`
          : '';
      const chipsHtml =
        snap.suggestedYakus.length > 0
          ? snap.suggestedYakus
              .map((sug, idx) => {
                const effPts = calcPreviewPts(sug.totalPoints);
                return `
              <button
                class="yaku-chip ${sug.hasThemeYaku ? 'is-hist' : 'is-attr'}"
                data-suggest-idx="${idx}"
              >
                <span class="yaku-chip-tag">${sug.categoryLabel}</span>
                <span class="yaku-chip-name">${sug.primaryName}</span>
                <strong class="yaku-chip-pts">+${effPts}点${roundMult > 1 ? ' (×2)' : ''}</strong>
              </button>
            `;
              })
              .join('')
          : '<span class="meld-hint">手札8枚から最大5枚選んで役をつくろう！</span>';

      yakuBarHtml = `
        <div class="yaku-builder-bar ${activeNoChangeBonus > 0 || snap.isFinalRound ? 'has-active-bonus' : ''}">
          ${activeBonusStrip}
          ${invalidMsg}
          <div class="yaku-suggest-row">
            <span class="yaku-suggest-label">出せる役（タップで選択）</span>
            <div class="yaku-chip-list">${chipsHtml}</div>
          </div>
        </div>
      `;
    }

    const hasOverlay = Boolean(snap.scrollEvent) || snap.phase === 'handoff';
    const selectedFinalPts = snap.selectedYaku ? calcPreviewPts(snap.selectedYaku.totalPoints) : 0;

    // Mission HUD badge & collapsible drawer (non-intrusive)
    const missionsActive = snap.missionsEnabled && snap.matchMissions.length > 0;
    const completedSet = new Set(displayPlayer.completedMissionIds);
    const completedMissionCount = missionsActive
      ? snap.matchMissions.filter((m) => completedSet.has(m.id)).length
      : 0;
    const missionDrawerHtml =
      missionsActive && this.missionDrawerOpen
        ? `
          <div class="mission-inline-drawer" role="region" aria-label="対局内ミッション">
            <div class="mission-drawer-head">
              <strong>🎯 対局内ミッション（${displayPlayer.name}：${completedMissionCount}/${snap.matchMissions.length}達成・計+${displayPlayer.missionBonusTotal}点）</strong>
              <div class="mission-drawer-actions">
                <button type="button" class="btn-drawer-link" data-open-mission="match">詳細・実績 →</button>
                <button type="button" class="btn-drawer-close" data-action="toggle-mission-drawer" aria-label="折りたたむ">▲</button>
              </div>
            </div>
            <div class="mission-drawer-grid">
              ${snap.matchMissions
                .map((m) => {
                  const prog = Math.min(m.targetCount, displayPlayer.missionProgress[m.id] ?? 0);
                  const done = completedSet.has(m.id);
                  return `
                    <div class="mission-mini-item ${done ? 'is-done' : ''}">
                      <div class="mission-mini-top">
                        <span class="mission-mini-title">${m.icon} ${m.title}</span>
                        <span class="mission-mini-pts">${done ? '達成 ✓' : `+${m.bonusPoints}点`}</span>
                      </div>
                      <div class="mission-mini-desc">${m.description}</div>
                      <div class="mission-mini-prog">${prog}/${m.targetCount}</div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
        : '';

    this.root.innerHTML = `
      <div class="game-shell ${hasOverlay ? 'has-overlay' : ''} ${snap.isFinalRound ? 'is-final-round-shell' : ''}">
        <!-- Top HUD Bar -->
        <header class="game-hud ${snap.isFinalRound ? 'is-final-round' : ''}">
          <div class="hud-meta-row">
            <div class="round-pill ${snap.isFinalRound ? 'is-final-round' : ''}">
              ${
                snap.isFinalRound
                  ? `🔥 最終戦！第${snap.currentRound}回戦・得点2倍`
                  : `第${snap.currentRound}回戦 / 全${snap.maxRounds}回戦`
              }
            </div>
            <div class="hud-tools">
              ${
                missionsActive
                  ? `<button class="hud-pill-btn is-mission-pill ${
                      completedMissionCount === snap.matchMissions.length ? 'is-all-done' : ''
                    } ${this.missionDrawerOpen ? 'is-open' : ''}" data-action="toggle-mission-drawer" aria-expanded="${
                      this.missionDrawerOpen ? 'true' : 'false'
                    }">🎯 お題 ${completedMissionCount}/${snap.matchMissions.length}</button>`
                  : ''
              }
              <button class="hud-pill-btn is-album-hud-btn" data-open-album="cards">📔 歴史手帖</button>
              <button class="hud-pill-btn" data-open-study="study">📖 図鑑</button>
              <button class="hud-pill-btn" data-open-study="explore">🔗 つながり</button>
              <button class="hud-pill-btn" data-action="toggle-mute">${this.audio.isMuted() ? '🔇' : '🔊'}</button>
            </div>
          </div>
          <div class="hud-players players-count-${snap.players.length}">
            ${snap.players
              .map(
                (p) => `
              <div class="player-plate ${snap.activePlayer === p.id ? 'is-turn' : ''}">
                <div class="player-plate-id">
                  <span class="player-dot ${p.colorClass}"></span>
                  <span class="player-icon" aria-hidden="true">${p.icon}</span>
                  <span class="player-name">${p.name}</span>
                </div>
                <div class="player-plate-stats">
                  <strong class="player-score">${p.score}点</strong>
                  <span class="player-yaku-badge">${p.roundsCompleted}/${snap.maxRounds}回</span>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </header>

        ${missionDrawerHtml}
        ${discoveryHtml}

        <!-- Center Tabletop Area -->
        <main class="table-center">
          <section class="deck-zone">
            <div class="turn-status-banner ${snap.isFinalRound ? 'is-final-round' : ''}">
              <span class="turn-who">${active.icon} ${active.name}の番（第${snap.currentRound}回戦）</span>
              ${
                snap.isFinalRound
                  ? '<span class="status-bonus-badge is-final-badge">🔥 ラスト2倍（全得点×2）</span>'
                  : ''
              }
              ${
                snap.noChangeBonusActive && snap.phase === 'make_yaku'
                  ? `<span class="status-bonus-badge is-nochange-badge">✨ 捨てないボーナス +${snap.noChangeBonusPoints}点</span>`
                  : ''
              }
              <span class="turn-step">${
                active.isAi
                  ? snap.phase === 'exchange'
                    ? `${active.name}がカード交換を考えています…`
                    : `${active.name}が役をつくっています…`
                  : isExchangePhase
                  ? snap.currentRound >= 2 && snap.lastRefillCount > 0
                    ? `① 手札を8枚に補充（+${snap.lastRefillCount}枚）→ 最大3枚交換`
                    : '① 手札8枚から最大3枚交換（交換しなければ+8点ボーナス）'
                  : '② 8枚から最大5枚選んで「役を確定」（残った札は次の回へ持ち越し）'
              }</span>
            </div>

            <div class="deck-and-discards">
              <div class="deck-pile-static">
                <div class="deck-stack">
                  <img src="assets/card_back.webp" alt="山札" />
                </div>
                <div class="deck-label">
                  <strong>山札</strong>
                  <span>残り ${snap.deckRemaining}枚</span>
                  ${
                    snap.reshuffleCount > 0
                      ? `<small class="deck-reshuffle-note">再補充 ${snap.reshuffleCount}回</small>`
                      : ''
                  }
                </div>
              </div>

              <div class="discard-showcase">
                <div class="discard-header">
                  <span>対戦ログ・役の得点表</span>
                  <small>${
                    snap.mode === 'vs_ai'
                      ? `AI対戦(${AI_DIFFICULTY_PROFILES[snap.aiDifficulty].label})`
                      : `ローカル${snap.playerCount}人`
                  }・全${snap.maxRounds}回戦</small>
                </div>
                <div class="yaku-quick-legend">
                  <span>トリオ5</span>
                  <span>時代そろい6</span>
                  <span>時代の流れ8</span>
                  <span>カルテット9</span>
                  <span>オール属性10</span>
                  <span>フルハウス12</span>
                  <span class="is-theme-legend">つながり2〜5: 12/24/40/60点</span>
                  <span class="is-theme-legend is-direct-legend">直接リンク: +8点/組</span>
                  <span class="is-theme-legend is-combo-legend">専用コンボ: +14〜18点</span>
                  <span class="is-bonus-legend">捨てないボーナス +${snap.noChangeBonusPoints}点</span>
                  <span class="is-final-legend">最終${snap.maxRounds}回戦 得点×2</span>
                </div>
                <div class="yaku-history-list">
                  ${
                    snap.recentYakus.length === 0
                      ? `<div class="discard-empty">まだ役は出ていません。${
                          missionsActive ? '上の「🎯 お題」や' : ''
                        }捨てないボーナス(+8点)・最終${snap.maxRounds}回戦の2倍で大逆転を狙おう！</div>`
                      : snap.recentYakus
                          .slice()
                          .reverse()
                          .map(
                            (rec) => `
                          <div class="yaku-history-row">
                            <span class="yh-who p${(rec.playerId % 4) + 1}">${rec.playerIcon ?? ''}${rec.playerName} (${rec.round}回)</span>
                            <span class="yh-name">${rec.name}${
                              (rec.noChangeBonus ?? 0) > 0
                                ? '<span class="yh-tag is-nc-tag">ノーチェンジ</span>'
                                : ''
                            }${
                              (rec.roundMultiplier ?? 1) > 1
                                ? '<span class="yh-tag is-x2-tag">×2</span>'
                                : ''
                            }${
                              (rec.missionBonus ?? 0) > 0
                                ? `<span class="yh-tag is-mission-tag">🎯お題+${rec.missionBonus}</span>`
                                : ''
                            }</span>
                            <strong class="yh-pts">+${rec.points}点</strong>
                          </div>
                        `
                          )
                          .join('')
                  }
                </div>
              </div>
            </div>

            <!-- Live Yaku Preview & Quick-Select Suggestions -->
            ${yakuBarHtml}
          </section>

          <!-- Right: Compact Card Study Inspector -->
          <aside class="inspector-panel">
            ${
              inspectCard
                ? this.renderCompactInspector(inspectCard)
                : '<div class="inspector-empty">手札をタップすると属性・時代・歴史テーマ・学習解説が表示されます。</div>'
            }
          </aside>
        </main>

        <!-- Bottom Action Bar & Square Sticker Hand (8 cards) -->
        <section class="hand-dock ${isAiTurn ? 'is-ai-turn' : ''}">
          <div class="action-bar">
            <button class="btn-action btn-sort" data-action="sort-hand" ${isAiTurn ? 'disabled' : ''} title="手札は自動で時代順に整列されます">📅 時代順（自動）</button>
            ${
              snap.selectedUids.length > 0 && !isAiTurn
                ? `<button class="btn-action btn-clear" data-action="clear-selection">選択解除 (${snap.selectedUids.length})</button>`
                : ''
            }
            ${
              isExchangePhase
                ? `
                  <button class="btn-action btn-discard ${canConfirmExchange ? 'is-ready' : ''}" data-action="exchange-cards" ${canConfirmExchange ? '' : 'disabled'}>
                    🔄 選んで交換 (${snap.selectedUids.length}/3枚)
                  </button>
                  <button class="btn-action btn-skip-discard is-bonus-btn" data-action="skip-exchange">
                    ✨ 交換しない (+${snap.noChangeBonusPoints}点ボーナス) →
                  </button>
                `
                : isMakeYakuPhase
                ? `
                  <button class="btn-action btn-pass" data-action="pass-turn">
                    役なしで終了 (0点)
                  </button>
                  <button class="btn-action btn-agari ${canPlayYaku ? 'is-ready' : ''} ${
                    canPlayYaku && snap.selectedYaku?.hasThemeYaku ? 'is-connection-ready' : ''
                  }" data-action="play-yaku" ${canPlayYaku ? '' : 'disabled'}>
                    ${
                      canPlayYaku && snap.selectedYaku?.hasThemeYaku
                        ? `✨ つながり役を確定 (+${selectedFinalPts}点${roundMult > 1 ? ' 🔥×2' : ''})`
                        : `🏆 役を確定する${
                            canPlayYaku && snap.selectedYaku
                              ? ` (+${selectedFinalPts}点${roundMult > 1 ? ' 🔥×2' : ''})`
                              : ''
                          }`
                    }
                  </button>
                `
                : `
                  <button class="btn-action btn-agari" data-action="play-yaku" disabled>
                    🏆 役を確定する
                  </button>
                `
            }
          </div>

          <div class="hand-tray" role="list" aria-label="${displayPlayer.name}の手札">
            ${displayPlayer.hand
              .map((item) => {
                const c = CARD_BY_ID[item.cardId];
                if (!c) return '';
                const era = ERAS[c.era];
                const cat = c.category ? CATEGORIES[c.category] : null;
                const attrId = getCardAttribute(c);
                const attr = CARD_ATTRIBUTES[attrId];
                const isSelected = selectedSet.has(item.uid);
                const isDiscardSelected = isExchangePhase && isSelected;
                const isYakuReady = isMakeYakuPhase && isSelected && Boolean(snap.selectedYaku);
                const isDrawn = drawnSet.has(item.uid);
                const isLinked = connectedSet.has(item.uid);
                return `
                  <div
                    class="sticker-card ${c.kind === 'figure' ? 'is-figure' : 'is-related'} ${isDiscardSelected ? 'is-discard-selected' : isSelected ? 'is-selected' : ''} ${isYakuReady ? 'is-yaku-ready' : ''} ${isDrawn ? 'is-drawn' : ''} ${isLinked ? 'is-linked' : ''} ${isAiTurn ? 'is-disabled' : ''}"
                    style="--era-color:${era.color};--era-accent:${era.accent}"
                    data-card-uid="${item.uid}"
                    data-card-id="${c.id}"
                    role="button"
                    tabindex="${isAiTurn ? -1 : 0}"
                    aria-disabled="${isAiTurn ? 'true' : 'false'}"
                    aria-label="${c.name}（${era.shortName}・属性${attr.shortLabel}）長押しで解説とつながりを表示"
                  >
                    <div class="sticker-top-bar">
                      <span class="sticker-title">${c.name}</span>
                    </div>
                    <div class="sticker-art-box">
                      <img src="${c.imagePath}" alt="${c.name}" draggable="false" />
                      <div class="${c.kind === 'figure' ? 'holo-sheen' : 'subtle-sheen'}"></div>
                      ${isLinked ? '<span class="bond-badge">縁</span>' : ''}
                      <button
                        type="button"
                        class="card-info-btn"
                        data-card-info="${c.id}"
                        aria-label="${c.name}の解説・つながりを見る"
                        title="解説・つながりを見る（長押しでも表示）"
                      >ⓘ</button>
                      <span class="attr-badge attr-${attr.id}" title="属性：${attr.shortLabel}（${attr.detail}）">${attr.shortLabel}</span>
                      ${
                        isDiscardSelected
                          ? '<span class="discard-check-badge">交換</span>'
                          : isSelected
                          ? '<span class="select-check-badge">✓</span>'
                          : isDrawn
                          ? '<span class="new-badge">新札</span>'
                          : ''
                      }
                    </div>
                    <div class="sticker-bottom-bar">
                      <span>${era.shortName}</span>
                      <span>${c.kind === 'figure' ? '人物' : cat?.name ?? ''}</span>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
          <div class="opponent-mini-footer">
            <span>対戦相手：${otherPlayers
              .map((p) => `${p.icon}${p.name} ${p.score}点`)
              .join(' ／ ')}</span>
            <span>札を長押し / ⓘ で解説・つながり表示｜時代順に自動整列</span>
          </div>
        </section>

        <!-- Turn Handoff Privacy Curtain (Local 2P) -->
        ${
          snap.phase === 'handoff'
            ? `
          <div class="handoff-overlay">
            <div class="handoff-card ${snap.isFinalRound ? 'is-final-handoff' : ''}">
              <div class="handoff-tag">ローカル${snap.playerCount}人対戦・交代</div>
              ${
                snap.isFinalRound
                  ? `<div class="handoff-final-banner">🔥 最終第${snap.maxRounds}回戦・得点2倍（ラスト2倍）！ 🔥</div>`
                  : ''
              }
              <h2>次は ${active.name} の番（第${snap.currentRound}回戦）</h2>
              <p>${
                snap.currentRound >= 2
                  ? snap.lastRefillCount > 0
                    ? `残した手札に${snap.lastRefillCount}枚補充して8枚にしました。端末を渡したら下のボタンを押してください。`
                    : '前の回の手札8枚をそのまま持ち越しました。端末を渡したら下のボタンを押してください。'
                  : '手札が見えないように端末を渡したら、下のボタンを押してください。'
              }</p>
              <button class="btn-primary-hero" data-action="confirm-handoff">準備OK・手札を見る</button>
            </div>
          </div>
        `
            : ''
        }

        <!-- Retro Parchment Scroll Unfurl Overlay -->
        ${snap.scrollEvent ? this.renderScrollOverlay(snap) : ''}
      </div>
    `;

    this.bindGameplayEvents(snap);

    if (snap.scrollEvent) {
      const ev = snap.scrollEvent;
      const isConnection = Boolean(ev.hasThemeYaku) || (ev.connectionTier && ev.connectionTier !== 'none');
      const isRoundOrMatch = ev.kind === 'round_summary' || ev.kind === 'match_complete';
      if (isConnection || isRoundOrMatch) {
        const backLayer = this.root.querySelector<HTMLElement>('.scroll-fx-layer');
        const fgLayer = this.root.querySelector<HTMLElement>('.scroll-fx-foreground');
        const isGrandFx =
          ev.connectionTier === 'grand' ||
          ev.kind === 'match_complete' ||
          Boolean(ev.roundSummary?.isNextFinalRound);
        this.ambient?.mountScrollFx(backLayer, fgLayer, isGrandFx);
      } else {
        this.ambient?.clearScrollFx();
      }
      const sig = `${ev.kind}_${ev.title}_${ev.roundSummary?.completedRound ?? ''}_${snap.turnCount}`;
      if (sig !== this.lastScrollSignature) {
        this.lastScrollSignature = sig;
        this.animateParchmentScroll();
      }
    } else {
      this.lastScrollSignature = '';
      this.ambient?.clearScrollFx();
    }
  }

  private renderCompactInspector(card: (typeof CARD_BY_ID)[string]): string {
    const era = ERAS[card.era];
    const cat = card.category ? CATEGORIES[card.category] : null;
    const attrId = getCardAttribute(card);
    const attr = CARD_ATTRIBUTES[attrId];
    const tier = card.curriculumTier ? CURRICULUM_TIERS[card.curriculumTier] : null;
    const isFig = card.kind === 'figure';
    const profile = isFig ? FIGURE_STUDY_PROFILES[card.id] : null;
    const relProfile = !isFig ? getRelatedStudyProfile(card.id) : null;
    const themes = getCardThemes(card.id);
    const combos = getCardSpecialCombos(card.id);

    return `
      <div class="inspector-card">
        <div class="inspector-head">
          <img class="inspector-thumb" src="${card.imagePath}" alt="${card.name}" />
          <div class="inspector-meta">
            <div class="inspector-badges">
              <span class="mini-era-badge" style="background:${era.badgeBg}">${era.shortName}</span>
              <span class="mini-attr-badge attr-${attr.id}">属性:${attr.shortLabel}</span>
              ${
                tier
                  ? `<span class="mini-tier-badge" style="background:${tier.bg};color:${tier.color}">${tier.shortLabel}</span>`
                  : `<span class="mini-kind-badge">${cat?.icon ?? ''} ${cat?.name ?? ''}</span>`
              }
            </div>
            <h3>${card.name}</h3>
            <small>${card.reading}</small>
          </div>
        </div>
        <p class="inspector-desc">${isFig && profile ? profile.whoIsIt : card.description}</p>
        ${
          themes.length > 0
            ? `<div class="inspector-themes">
                <strong>歴史テーマ：</strong>
                <div class="inspector-theme-chips">
                  ${themes.map((t) => `<span class="theme-mini-chip">${t.name}</span>`).join('')}
                </div>
              </div>`
            : ''
        }
        ${
          combos.length > 0
            ? `<div class="inspector-themes inspector-combos">
                <strong>専用コンボ：</strong>
                <div class="inspector-theme-chips">
                  ${combos.map((cb) => `<span class="combo-mini-chip">✨ ${cb.name}</span>`).join('')}
                </div>
              </div>`
            : ''
        }
        <div class="inspector-remember">
          <span>覚えよう</span>${isFig && profile ? profile.rememberLine : relProfile?.rememberLine ?? ''}
        </div>
        <button class="btn-inspector-full" data-action="open-full-detail" data-card-id="${card.id}">
          詳しい解説・つながりを見る →
        </button>
      </div>
    `;
  }

  private renderScrollOverlay(snap: GameSnapshot): string {
    const ev = snap.scrollEvent!;

    // Dedicated Traditional Japanese Round-End Summary Scroll (各回戦 終局・途中集計)
    if (ev.kind === 'round_summary' && ev.roundSummary) {
      return this.renderRoundSummaryScroll(ev.roundSummary, ev.description);
    }

    const matchedYakus = ev.matchedYakus ?? [];
    const connectionTier = ev.connectionTier ?? (ev.hasThemeYaku ? 'theme' : 'none');
    const missionAwards = ev.missionAwards ?? [];
    const missionBonusPoints = ev.missionBonusPoints ?? 0;
    const hasMissionClear = missionAwards.length > 0;
    const isConnectionScroll =
      Boolean(ev.hasThemeYaku) || connectionTier !== 'none' || hasMissionClear;
    const isGrandConnection = connectionTier === 'grand' || hasMissionClear;
    const isMatchComplete = ev.kind === 'match_complete';
    const noChangeBonus = ev.noChangeBonus ?? 0;
    const roundMult = ev.roundMultiplier ?? 1;
    const isFinalScroll = Boolean(ev.isFinalRound) || roundMult > 1 || isMatchComplete;
    const basePoints =
      ev.basePoints ?? matchedYakus.reduce((sum, y) => sum + y.points, 0);
    const subtotalPoints = basePoints + noChangeBonus;

    const hasDedicatedDirectItem = matchedYakus.some((y) => y.id.startsWith('direct_link_'));

    const bonusRowsHtml = [
      ...(noChangeBonus > 0
        ? [
            `
              <div class="scroll-yaku-item is-bonus-item">
                <div class="scroll-yaku-item-head">
                  <span class="yaku-fam is-bonus-fam">ボーナス</span>
                  <strong>✨ 捨てないボーナス（ノーチェンジ）</strong>
                  <span class="yaku-pts">+${noChangeBonus}点</span>
                </div>
                <div class="scroll-yaku-reason">手札を1枚も交換せずに役を成立させた特別ボーナス！</div>
              </div>
            `,
          ]
        : []),
      ...(roundMult > 1 && matchedYakus.length > 0
        ? [
            `
              <div class="scroll-yaku-item is-final-item">
                <div class="scroll-yaku-item-head">
                  <span class="yaku-fam is-final-fam">最終戦倍率</span>
                  <strong>🔥 最終第${snap.maxRounds}回戦 得点2倍（ラスト2倍）</strong>
                  <span class="yaku-pts">×${roundMult}（小計 ${subtotalPoints * roundMult}点）</span>
                </div>
                <div class="scroll-yaku-reason">最終戦の逆転ルール！役と捨てないボーナスの小計 ${subtotalPoints}点 が2倍に！</div>
              </div>
            `,
          ]
        : []),
      ...missionAwards.map(
        (award) => `
          <div class="scroll-yaku-item is-mission-item">
            <div class="scroll-yaku-item-head">
              <span class="yaku-fam is-mission-fam">🎯 歴史ミッション達成</span>
              <strong>${award.icon} ${award.title}</strong>
              <span class="yaku-pts">+${award.bonusPoints}点</span>
            </div>
            <div class="scroll-yaku-reason">${award.description}</div>
          </div>
        `
      ),
    ].join('');

    const yakuHtml =
      matchedYakus.length > 0
        ? `
          <div class="scroll-yaku-list">
            ${matchedYakus
              .map(
                (y) => `
              <div class="scroll-yaku-item ${y.kind === 'theme' ? 'is-theme-item' : ''} ${
                  y.isSpecialCombo ? 'is-combo-item' : ''
                } ${y.id.startsWith('direct_link_') ? 'is-direct-item' : ''}">
                <div class="scroll-yaku-item-head">
                  <span class="yaku-fam ${y.kind === 'theme' ? 'is-theme-fam' : ''} ${
                    y.isSpecialCombo ? 'is-combo-fam' : ''
                  } ${y.id.startsWith('direct_link_') ? 'is-direct-fam' : ''}">${y.kindLabel}</span>
                  <strong>${y.themeName ? `${y.name}「${y.themeName}」` : y.name}</strong>
                  <span class="yaku-pts">+${y.points}点</span>
                </div>
                <div class="scroll-yaku-reason">${y.reason}</div>
                ${
                  y.kind === 'theme'
                    ? `
                  <div class="scroll-theme-learn">
                    ${
                      y.themeDescription
                        ? `<div class="stl-theme-desc">📖 <strong>${
                            y.isSpecialCombo ? '【専用つながり解説】' : '【共通テーマ】'
                          }</strong>${y.themeDescription}</div>`
                        : ''
                    }
                    ${
                      y.directLinkNote && (y.id.startsWith('direct_link_') || !hasDedicatedDirectItem)
                        ? `<div class="stl-direct">🔗 <strong>【直接の関係】</strong>${y.directLinkNote}</div>`
                        : ''
                    }
                    ${
                      y.causalityNote && !y.id.startsWith('direct_link_')
                        ? `<div class="stl-note">💡 <strong>【つながりの見方】</strong>${y.causalityNote}</div>`
                        : ''
                    }
                  </div>
                `
                    : ''
                }
              </div>
            `
              )
              .join('')}
            ${bonusRowsHtml}
          </div>
        `
        : '';

    // Order cards so directly linked pairs sit adjacent for the golden thread connectors
    const rawCardIds = (ev.cardIds ?? []).slice(0, 5);
    const orderedCardIds = isConnectionScroll
      ? this.orderCardsForConnectionDisplay(rawCardIds)
      : rawCardIds;
    const directCardSet = new Set<string>();
    for (let i = 0; i < orderedCardIds.length; i++) {
      for (let j = i + 1; j < orderedCardIds.length; j++) {
        if (areHistoricallyLinked(orderedCardIds[i], orderedCardIds[j])) {
          directCardSet.add(orderedCardIds[i]);
          directCardSet.add(orderedCardIds[j]);
        }
      }
    }

    const cardsHtml =
      orderedCardIds.length > 0
        ? `
          <div class="scroll-card-strip ${isConnectionScroll ? 'is-connected-strip' : ''}">
            ${orderedCardIds
              .map((cid, idx) => {
                const c = CARD_BY_ID[cid];
                if (!c) return '';
                const attr = CARD_ATTRIBUTES[getCardAttribute(c)];
                const isDirectCard = directCardSet.has(cid);
                const nextCid = orderedCardIds[idx + 1];
                const isNextDirect = nextCid ? areHistoricallyLinked(cid, nextCid) : false;
                const connectorHtml =
                  isConnectionScroll && nextCid
                    ? `
                      <div class="scroll-thread-connector ${isNextDirect ? 'is-direct' : 'is-theme'}" aria-hidden="true">
                        <span class="thread-line"></span>
                        <span class="thread-knot">${isNextDirect ? '縁' : '✦'}</span>
                        <span class="thread-line"></span>
                      </div>
                    `
                    : '';
                return `
                  <div class="scroll-mini-card ${isConnectionScroll ? 'is-connected-card' : ''} ${
                    isDirectCard ? 'is-direct-card' : ''
                  }" data-scroll-card-id="${c.id}" role="button" tabindex="0" title="${c.name}の解説・つながりを見る">
                    <div class="scroll-mini-art">
                      <img src="${c.imagePath}" alt="${c.name}" draggable="false" />
                      ${isDirectCard ? '<span class="scroll-mini-link-tag">縁</span>' : ''}
                      <span class="scroll-mini-info-dot" aria-hidden="true">ⓘ</span>
                    </div>
                    <span>[${attr.shortLabel}] ${c.name}</span>
                  </div>
                  ${connectorHtml}
                `;
              })
              .join('')}
          </div>
        `
        : '';

    const ctaLabel =
      ev.kind === 'yaku' ? '次の番へ進む' : '最終結果を見る →';

    const specialBannerHtml = ev.specialBadge
      ? isConnectionScroll
        ? `
          <div class="scroll-connection-rays" aria-hidden="true">
            <span class="scroll-ray-line is-left"></span>
            <div class="scroll-special-banner ${isGrandConnection ? 'is-grand-banner' : ''} ${
              hasMissionClear ? 'is-mission-clear-banner' : ''
            }">${ev.specialBadge}</div>
            <span class="scroll-ray-line is-right"></span>
          </div>
        `
        : `<div class="scroll-special-banner">${ev.specialBadge}</div>`
      : '';

    const ruleBadgesHtml =
      noChangeBonus > 0 || isFinalScroll || missionBonusPoints > 0
        ? `
          <div class="scroll-rule-badges">
            ${
              missionBonusPoints > 0
                ? `<span class="scroll-rule-badge is-mission-scroll">🎯 歴史ミッション達成 +${missionBonusPoints}点</span>`
                : ''
            }
            ${
              noChangeBonus > 0
                ? `<span class="scroll-rule-badge is-nochange-scroll">✨ 捨てないボーナス +${noChangeBonus}点</span>`
                : ''
            }
            ${
              isFinalScroll
                ? `<span class="scroll-rule-badge is-final-scroll">🔥 最終戦・得点${roundMult}倍！</span>`
                : ''
            }
          </div>
        `
        : '';

    const baseExpr =
      roundMult > 1
        ? noChangeBonus > 0
          ? `(${basePoints}+${noChangeBonus})×${roundMult}`
          : `${basePoints}×${roundMult}`
        : noChangeBonus > 0
        ? `${basePoints}+${noChangeBonus}`
        : `${basePoints}`;
    const pointsFormulaHtml =
      matchedYakus.length > 0 && (roundMult > 1 || noChangeBonus > 0 || missionBonusPoints > 0)
        ? `<span class="scroll-pts-formula">${baseExpr}${
            missionBonusPoints > 0 ? `+お題${missionBonusPoints}` : ''
          }</span>`
        : '';

    const showWafuuFx = isConnectionScroll || isMatchComplete;
    // Pure-DOM celebratory gold-leaf & sakura hosts populated by AmbientTableCanvas (pointer-events: none, Safari-safe)
    const fxLayerHtml = showWafuuFx
      ? '<div class="scroll-fx-layer" aria-hidden="true"></div>'
      : '';
    const fgGoldLayerHtml = showWafuuFx
      ? '<div class="scroll-fx-foreground" aria-hidden="true"></div>'
      : '';

    const hankoHtml = isMatchComplete
      ? '<span class="wafuu-hanko-stamp is-scroll-stamp" aria-hidden="true">決着</span>'
      : hasMissionClear
      ? '<span class="wafuu-hanko-stamp is-scroll-stamp is-mission-stamp" aria-hidden="true">達成</span>'
      : '';

    return `
      <div class="scroll-overlay ${isConnectionScroll || isMatchComplete ? 'is-connection-overlay' : ''} ${
        isGrandConnection || isMatchComplete ? 'is-grand-overlay' : ''
      }">
        ${fxLayerHtml}
        <div class="parchment-stage ${isConnectionScroll ? 'is-special-combo is-connection-burst' : ''} ${
          isGrandConnection ? 'is-grand-connection' : ''
        } ${isFinalScroll ? 'is-final-scroll-stage' : ''} ${isMatchComplete ? 'is-match-complete-stage' : ''}">
          <img class="parchment-bg" src="assets/parchment_scroll.webp" alt="" aria-hidden="true" />
          ${
            showWafuuFx
              ? `
                <div class="washi-fiber-overlay" aria-hidden="true"></div>
                <div class="parchment-gold-shimmer" aria-hidden="true"></div>
                <div class="parchment-sheen-sweep" aria-hidden="true"></div>
                <span class="parchment-corner tl" aria-hidden="true"></span>
                <span class="parchment-corner tr" aria-hidden="true"></span>
                <span class="parchment-corner bl" aria-hidden="true"></span>
                <span class="parchment-corner br" aria-hidden="true"></span>
              `
              : ''
          }
          <div class="parchment-content">
            ${specialBannerHtml}
            ${ruleBadgesHtml}
            <div class="scroll-kicker">${ev.subtitle}</div>
            <div class="wafuu-title-lockup">
              <h2 class="scroll-title">${ev.title}</h2>
              ${hankoHtml}
            </div>
            <div class="scroll-points-row ${isConnectionScroll ? 'is-connection-pts' : ''} ${
              isFinalScroll ? 'is-final-pts' : ''
            }">
              <span class="scroll-player">${ev.playerName}</span>
              <strong class="scroll-pts">+${ev.pointsGained}点</strong>
              ${pointsFormulaHtml}
            </div>
            ${cardsHtml}
            ${matchedYakus.length === 0 ? `<p class="scroll-desc">${ev.description}</p>` : ''}
            ${yakuHtml}
            <button class="btn-scroll-continue ${isConnectionScroll || isMatchComplete ? 'is-connection-cta' : ''}" data-action="close-scroll">${ctaLabel}</button>
          </div>
        </div>
        ${fgGoldLayerHtml}
      </div>
    `;
  }

  private renderRoundSummaryScroll(
    rs: NonNullable<NonNullable<GameSnapshot['scrollEvent']>['roundSummary']>,
    description: string
  ): string {
    const completedKanji = toKanjiNum(rs.completedRound);
    const nextKanji = toKanjiNum(rs.nextRound);
    const stampText = rs.isNextFinalRound ? '最終戦' : '終局';
    const ctaLabel = rs.isNextFinalRound
      ? `🔥 最終第${rs.nextRound}回戦へ進む（得点2倍）`
      : `第${rs.nextRound}回戦へ進む →`;

    const rowsHtml = rs.rankings
      .map((row) => {
        const rankKanji = `${toKanjiNum(row.rank)}位`;
        const roundMissionTag =
          (row.roundMissionBonus ?? 0) > 0
            ? `<span class="rs-mission-pill">🎯 お題+${row.roundMissionBonus}点</span>`
            : '';
        const roundGainHtml =
          row.roundPoints > 0
            ? `<span class="rs-round-gain is-scored">+${row.roundPoints}点<small>（${row.roundYakuName}）</small></span>${roundMissionTag}`
            : `<span class="rs-round-gain is-zero">役なし（+0点）</span>`;
        return `
          <div class="rs-row ${row.isLeader ? 'is-leader' : ''} ${row.isHuman ? 'is-human' : ''}">
            <div class="rs-row-left">
              <span class="rs-rank-crest rank-${Math.min(4, row.rank)}">${rankKanji}</span>
              <span class="player-dot ${row.colorClass}"></span>
              <span class="rs-player-icon" aria-hidden="true">${row.icon}</span>
              <div class="rs-player-meta">
                <div class="rs-player-name-row">
                  <strong class="rs-player-name">${row.name}</strong>
                  ${row.isLeader ? '<span class="wafuu-mini-hanko">首位</span>' : ''}
                  ${
                    (row.missionBonusTotal ?? 0) > 0
                      ? `<span class="rs-mission-total-chip">お題計+${row.missionBonusTotal}</span>`
                      : ''
                  }
                </div>
                <div class="rs-round-detail">第${rs.completedRound}回戦：${roundGainHtml}</div>
              </div>
            </div>
            <div class="rs-row-right">
              <strong class="rs-total-score">${row.score}<span>点</span></strong>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="scroll-overlay is-round-summary-overlay ${rs.isNextFinalRound ? 'is-grand-overlay is-final-next-overlay' : 'is-connection-overlay'}">
        <div class="scroll-fx-layer" aria-hidden="true"></div>
        <div class="parchment-stage is-round-summary-stage ${rs.isNextFinalRound ? 'is-final-scroll-stage is-grand-connection' : 'is-connection-burst'}">
          <img class="parchment-bg" src="assets/parchment_scroll.webp" alt="" aria-hidden="true" />
          <div class="washi-fiber-overlay" aria-hidden="true"></div>
          <div class="parchment-gold-shimmer" aria-hidden="true"></div>
          <div class="parchment-sheen-sweep" aria-hidden="true"></div>
          <span class="parchment-corner tl" aria-hidden="true"></span>
          <span class="parchment-corner tr" aria-hidden="true"></span>
          <span class="parchment-corner bl" aria-hidden="true"></span>
          <span class="parchment-corner br" aria-hidden="true"></span>

          <div class="parchment-content rs-content">
            <div class="rs-kicker-row">
              <span class="rs-kicker-pill">全${rs.maxRounds}回戦・第${rs.completedRound}回戦 結果発表</span>
            </div>

            <div class="wafuu-title-lockup is-round-lockup">
              <h2 class="wafuu-brush-title">第${completedKanji}回戦 終局</h2>
              <span class="wafuu-hanko-stamp ${rs.isNextFinalRound ? 'is-final-stamp' : ''}" aria-hidden="true">${stampText}</span>
            </div>

            <div class="wafuu-mizuhiki-divider" aria-hidden="true">
              <span class="mizuhiki-line"></span>
              <span class="mizuhiki-knot">❖</span>
              <span class="mizuhiki-line"></span>
            </div>

            ${
              rs.isNextFinalRound
                ? `<div class="rs-next-final-banner">🔥 次は最終 第${nextKanji}回戦！すべての得点が2倍の大勝負 🔥</div>`
                : `<p class="rs-lead-desc">${description}</p>`
            }

            <div class="round-summary-standings" role="list" aria-label="途中順位">
              ${rowsHtml}
            </div>

            <button class="btn-scroll-continue is-connection-cta ${rs.isNextFinalRound ? 'is-final-cta' : ''}" data-action="close-scroll">
              ${ctaLabel}
            </button>
          </div>
        </div>
        <div class="scroll-fx-foreground" aria-hidden="true"></div>
      </div>
    `;
  }

  private renderSensuSvg(outcome: MatchOutcome): string {
    const isDefeat = outcome === 'defeat';
    const fanFill = isDefeat ? 'url(#sensuIndigo)' : 'url(#sensuGold)';
    const ribColor = isDefeat ? '#d6c6a5' : '#8a2b14';
    const accentColor = isDefeat ? '#e2d4b7' : '#c43c29';
    return `
      <svg class="wafuu-sensu-svg" viewBox="0 0 240 120" width="240" height="120" aria-hidden="true">
        <defs>
          <linearGradient id="sensuGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fff8d6" />
            <stop offset="45%" stop-color="#f4c451" />
            <stop offset="100%" stop-color="#c97b18" />
          </linearGradient>
          <linearGradient id="sensuIndigo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#5a6c8e" />
            <stop offset="50%" stop-color="#354664" />
            <stop offset="100%" stop-color="#1e2a40" />
          </linearGradient>
        </defs>
        <path d="M120 112 L16 54 A118 118 0 0 1 224 54 Z" fill="${fanFill}" stroke="#ffd97d" stroke-width="2.5" />
        <path d="M120 112 L38 66 A92 92 0 0 1 202 66 Z" fill="none" stroke="${accentColor}" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7" />
        <circle cx="120" cy="46" r="17" fill="${accentColor}" opacity="0.9" />
        <g stroke="${ribColor}" stroke-width="1.35" opacity="0.78">
          <line x1="120" y1="112" x2="46" y2="34" />
          <line x1="120" y1="112" x2="72" y2="20" />
          <line x1="120" y1="112" x2="96" y2="12" />
          <line x1="120" y1="112" x2="120" y2="10" />
          <line x1="120" y1="112" x2="144" y2="12" />
          <line x1="120" y1="112" x2="168" y2="20" />
          <line x1="120" y1="112" x2="194" y2="34" />
        </g>
        <circle cx="120" cy="110" r="5" fill="#7c2d12" stroke="#ffd97d" stroke-width="1.5" />
      </svg>
    `;
  }

  private orderCardsForConnectionDisplay(cardIds: string[]): string[] {
    if (cardIds.length <= 2) return cardIds;
    const remaining = [...cardIds];
    const ordered: string[] = [];

    // Start with a card that has a direct link if possible
    const startIdx = remaining.findIndex((id) =>
      remaining.some((other) => other !== id && areHistoricallyLinked(id, other))
    );
    ordered.push(remaining.splice(startIdx >= 0 ? startIdx : 0, 1)[0]);

    while (remaining.length > 0) {
      const last = ordered[ordered.length - 1];
      const linkedIdx = remaining.findIndex((id) => areHistoricallyLinked(last, id));
      if (linkedIdx >= 0) {
        ordered.push(remaining.splice(linkedIdx, 1)[0]);
      } else {
        ordered.push(remaining.shift()!);
      }
    }
    return ordered;
  }

  private animateParchmentScroll(): void {
    const stage = this.root.querySelector('.parchment-stage');
    const content = this.root.querySelector('.parchment-content');
    if (!stage) return;

    const isConnection = stage.classList.contains('is-connection-burst');
    const isRoundSummary = stage.classList.contains('is-round-summary-stage');

    gsap.fromTo(
      stage,
      { scaleX: 0.24, scaleY: 0.92, opacity: 0.7 },
      {
        scaleX: 1,
        scaleY: 1,
        opacity: 1,
        duration: isConnection || isRoundSummary ? 0.34 : 0.28,
        ease: isConnection || isRoundSummary ? 'back.out(1.25)' : 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
    if (content) {
      gsap.fromTo(
        content,
        { opacity: 0.15, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          delay: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    const hanko = this.root.querySelector('.wafuu-hanko-stamp');
    if (hanko) {
      gsap.fromTo(
        hanko,
        { scale: 1.65, rotation: -18, opacity: 0 },
        {
          scale: 1,
          rotation: -6,
          opacity: 1,
          duration: 0.26,
          delay: 0.15,
          ease: 'back.out(1.7)',
          clearProps: 'opacity',
        }
      );
    }

    if (isRoundSummary) {
      const rows = this.root.querySelectorAll('.rs-row');
      if (rows.length > 0) {
        gsap.fromTo(
          rows,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.22,
            delay: 0.12,
            stagger: 0.055,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }

    if (isConnection) {
      const rays = this.root.querySelectorAll('.scroll-ray-line');
      if (rays.length > 0) {
        gsap.fromTo(
          rays,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.32,
            delay: 0.14,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const connectors = this.root.querySelectorAll('.scroll-thread-connector');
      if (connectors.length > 0) {
        gsap.fromTo(
          connectors,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.28,
            delay: 0.2,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const cards = this.root.querySelectorAll('.scroll-mini-card.is-connected-card');
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 10, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.24,
            delay: 0.15,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }
  }

  private animateGameOverReveal(): void {
    const card = this.root.querySelector('.gameover-card');
    if (card) {
      gsap.fromTo(
        card,
        { scale: 0.93, y: 16, opacity: 0.2 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.36,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    const sensu = this.root.querySelector('.wafuu-sensu-wrap');
    if (sensu) {
      gsap.fromTo(
        sensu,
        { scale: 0.62, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.38,
          delay: 0.06,
          ease: 'back.out(1.4)',
          clearProps: 'transform,opacity',
        }
      );
    }

    const stamp = this.root.querySelector('.wafuu-hanko-stamp.is-result-stamp');
    if (stamp) {
      gsap.fromTo(
        stamp,
        { scale: 1.75, rotation: -20, opacity: 0 },
        {
          scale: 1,
          rotation: -7,
          opacity: 1,
          duration: 0.28,
          delay: 0.18,
          ease: 'back.out(1.8)',
          clearProps: 'opacity',
        }
      );
    }

    const rows = this.root.querySelectorAll('.standing-row');
    if (rows.length > 0) {
      gsap.fromTo(
        rows,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.24,
          delay: 0.12,
          stagger: 0.055,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }

  private renderGameOverScreen(snap: GameSnapshot): void {
    const ranked = [...snap.players].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.yakuCount !== a.yakuCount) return b.yakuCount - a.yakuCount;
      return a.id - b.id;
    });

    const winnerSet = new Set(snap.winnerIndices);
    const isDraw = snap.winnerIndices.length > 1;
    const isVsAi = snap.mode === 'vs_ai';
    const outcome: MatchOutcome = isDraw
      ? 'draw'
      : isVsAi
      ? snap.winnerIndices.includes(0)
        ? 'victory'
        : 'defeat'
      : 'victory';

    const winner = snap.winnerIndex >= 0 ? snap.players[snap.winnerIndex] : null;

    const stampLabel =
      outcome === 'victory' ? '優勝' : outcome === 'draw' ? '引分' : '惜敗';

    const headline =
      outcome === 'draw'
        ? '🤝 同点首位！白熱の引き分け'
        : outcome === 'defeat' && winner
        ? `惜敗… ${winner.icon} ${winner.name} の優勝`
        : winner
        ? `🏆 ${winner.icon} ${winner.name} の優勝！`
        : '🤝 引き分け！名勝負でした！';

    const outcomeSub =
      outcome === 'victory'
        ? '歴史の縁を鮮やかに結び、見事頂点に輝きました！'
        : outcome === 'draw'
        ? '互角の知略がぶつかり合った、見事な名勝負でした！'
        : 'あと一歩！歴史のつながりを活かして次の対局で雪辱を果たそう！';

    const modeSummary =
      snap.mode === 'vs_ai'
        ? `AI対戦（${AI_DIFFICULTY_PROFILES[snap.aiDifficulty].label}）・全${snap.maxRounds}回戦`
        : `ローカル${snap.playerCount}人対戦・全${snap.maxRounds}回戦`;

    const humanBestScore =
      snap.mode === 'vs_ai'
        ? snap.players[0]?.score ?? 0
        : Math.max(...snap.players.map((p) => p.score));

    const newRecordBannerHtml = snap.isNewHighScore
      ? `
        <div class="new-record-banner" role="status">
          <span class="nr-spark" aria-hidden="true">🎊</span>
          <strong>NEW RECORD！ 最高スコア新記録（${humanBestScore}点）</strong>
          ${
            snap.previousHighScore > 0
              ? `<small>前回記録 ${snap.previousHighScore}点 を更新！</small>`
              : '<small>初の最高スコアを記録しました！</small>'
          }
        </div>
      `
      : '';

    const newlyUnlockedHtml =
      snap.newlyUnlockedLongTermIds.length > 0
        ? `
          <div class="gameover-unlock-box">
            <div class="gameover-unlock-head">🏅 新しい長期ミッション・称号を獲得！</div>
            <div class="gameover-unlock-list">
              ${snap.newlyUnlockedLongTermIds
                .map((id) => {
                  const def = LONG_TERM_MISSION_BY_ID[id];
                  if (!def) return '';
                  return `<span class="gameover-unlock-pill">${def.icon} ${def.title}（称号「${def.rewardTitle}」）</span>`;
                })
                .join('')}
            </div>
          </div>
        `
        : '';

    let lastScore: number | null = null;
    let currentRank = 1;
    const standingsHtml = ranked
      .map((p, idx) => {
        if (lastScore !== null && p.score < lastScore) {
          currentRank = idx + 1;
        }
        lastScore = p.score;
        const rankMedal =
          currentRank === 1
            ? '🥇'
            : currentRank === 2
            ? '🥈'
            : currentRank === 3
            ? '🥉'
            : '◇';
        const rankLabel = `${rankMedal} ${toKanjiNum(currentRank)}位`;
        const isWinner = winnerSet.has(p.id);
        const yakusHtml =
          p.scoredYakus.length > 0
            ? p.scoredYakus
                .map(
                  (rec) =>
                    `<span class="standing-yaku-pill">${rec.round}回: ${rec.name} (+${rec.points}点${
                      (rec.roundMultiplier ?? 1) > 1 ? ' ×2' : ''
                    }${(rec.missionBonus ?? 0) > 0 ? ` 🎯+${rec.missionBonus}` : ''})</span>`
                )
                .join('')
            : '<span class="standing-yaku-pill is-empty">獲得役なし</span>';

        const missionSummaryHtml =
          p.missionBonusTotal > 0
            ? `<div class="standing-mission-line">🎯 歴史ミッション達成：${p.completedMissionIds.length}件（ボーナス計 +${p.missionBonusTotal}点）</div>`
            : '';

        return `
          <div class="standing-row ${isWinner ? 'is-winner' : ''} ${!p.isAi ? 'is-human-standing' : ''}">
            <div class="standing-main">
              <div class="standing-left">
                <span class="standing-rank rank-${Math.min(4, currentRank)}">${rankLabel}</span>
                <span class="player-dot ${p.colorClass}"></span>
                <span class="player-icon" aria-hidden="true">${p.icon}</span>
                <span class="standing-name">${p.name}</span>
                ${isWinner ? '<span class="wafuu-mini-hanko is-champion-mini">優勝</span>' : ''}
              </div>
              <div class="standing-right">
                <strong class="standing-score">${p.score}点</strong>
                <small class="standing-yaku-cnt">${p.yakuCount}役 成立</small>
              </div>
            </div>
            ${missionSummaryHtml}
            <div class="standing-yakus">${yakusHtml}</div>
          </div>
        `;
      })
      .join('');

    this.root.innerHTML = `
      <div class="gameover-screen is-wafuu-gameover is-outcome-${outcome}">
        <div class="gameover-byobu-backdrop" aria-hidden="true"></div>
        <div class="scroll-fx-layer" aria-hidden="true"></div>

        <div class="gameover-card is-multiplayer is-wafuu-result is-outcome-${outcome}">
          <div class="washi-fiber-overlay" aria-hidden="true"></div>
          <div class="parchment-gold-shimmer" aria-hidden="true"></div>
          ${outcome === 'victory' ? '<div class="parchment-sheen-sweep" aria-hidden="true"></div>' : ''}
          <span class="parchment-corner tl" aria-hidden="true"></span>
          <span class="parchment-corner tr" aria-hidden="true"></span>
          <span class="parchment-corner bl" aria-hidden="true"></span>
          <span class="parchment-corner br" aria-hidden="true"></span>

          <div class="gameover-card-inner">
            <div class="wafuu-sensu-wrap" aria-hidden="true">
              ${this.renderSensuSvg(outcome)}
            </div>
            <div class="gameover-kicker is-outcome-${outcome}">対局決着（${modeSummary}）</div>
            <div class="wafuu-title-lockup is-gameover-lockup">
              <h1 class="gameover-title wafuu-brush-title">${headline}</h1>
              <span class="wafuu-hanko-stamp is-result-stamp is-stamp-${outcome}" aria-hidden="true">${stampLabel}</span>
            </div>
            ${newRecordBannerHtml}
            <p class="gameover-outcome-sub">${outcomeSub}</p>

            <div class="wafuu-mizuhiki-divider" aria-hidden="true">
              <span class="mizuhiki-line"></span>
              <span class="mizuhiki-knot">❖</span>
              <span class="mizuhiki-line"></span>
            </div>

            ${newlyUnlockedHtml}

            <div class="gameover-standings">
              ${standingsHtml}
            </div>
            <p class="gameover-collection">コレクション図鑑：${this.collection.getCount()} / ${Object.keys(CARD_BY_ID).length}枚 獲得済み ｜ 最高スコア：${this.missionStore.getStats().highScore}点</p>
            <div class="gameover-actions">
              <button class="btn-primary-hero" data-action="rematch">もう一戦あそぶ（${modeSummary}）</button>
              <button class="btn-secondary-hero is-album-gameover-btn" data-open-album="cards">📔 歴史手帖（アルバム）を見る</button>
              <button class="btn-secondary-sm" data-open-mission="records">📊 記録・ミッション</button>
              <button class="btn-secondary-sm" data-action="to-title">タイトルにもどる（設定変更）</button>
            </div>
          </div>
        </div>

        <div class="scroll-fx-foreground" aria-hidden="true"></div>
      </div>
    `;

    const backLayer = this.root.querySelector<HTMLElement>('.scroll-fx-layer');
    const fgLayer = this.root.querySelector<HTMLElement>('.scroll-fx-foreground');
    this.ambient?.mountGameOverFx(backLayer, fgLayer, outcome);

    const goSig = `${outcome}_${snap.turnCount}_${snap.players.map((p) => p.score).join('_')}`;
    if (goSig !== this.lastGameOverSignature) {
      this.lastGameOverSignature = goSig;
      this.animateGameOverReveal();
    }

    this.root.querySelector('[data-action="rematch"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.startNewMatch();
    });
    this.root.querySelector('[data-action="to-title"]')?.addEventListener('click', () => {
      this.audio.playSfx('select');
      this.engine.returnToTitle();
    });
    this.root.querySelectorAll<HTMLElement>('[data-open-album]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.playSfx('select');
        const raw = el.dataset.openAlbum;
        const tab: AlbumTab =
          raw === 'connections' ? 'connections' : raw === 'missions' ? 'missions' : 'cards';
        this.openAlbumModal(tab, snap);
      });
    });
    this.root.querySelector('[data-open-study]')?.addEventListener('click', () => {
      this.audio.playSfx('select');
      this.openStudyModal('collection');
    });
    this.root.querySelector('[data-open-mission]')?.addEventListener('click', () => {
      this.audio.playSfx('select');
      this.openMissionModal('records', snap);
    });
  }

  private bindGameplayEvents(snap: GameSnapshot): void {
    this.root.querySelectorAll<HTMLElement>('[data-open-album]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        const raw = el.dataset.openAlbum;
        const tab: AlbumTab =
          raw === 'connections' ? 'connections' : raw === 'missions' ? 'missions' : 'cards';
        this.openAlbumModal(tab, snap);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-action="toggle-mission-drawer"]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        this.missionDrawerOpen = !this.missionDrawerOpen;
        this.render(snap);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-open-mission]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        const raw = el.dataset.openMission;
        const tab: MissionModalTab =
          raw === 'longterm' ? 'longterm' : raw === 'records' ? 'records' : 'match';
        this.openMissionModal(tab, snap);
      });
    });

    this.root.querySelector('[data-action="exchange-cards"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.exchangeCards();
    });

    this.root.querySelector('[data-action="skip-exchange"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.skipExchange();
    });

    this.root.querySelector('[data-action="play-yaku"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.playYaku();
    });

    this.root.querySelector('[data-action="pass-turn"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.passTurn();
    });

    this.root.querySelector('[data-action="clear-selection"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.clearSelection();
    });

    this.root.querySelector('[data-action="sort-hand"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.sortActivePlayerHand();
    });

    this.root.querySelector('[data-action="confirm-handoff"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.confirmHandoff();
    });

    this.root.querySelector('[data-action="close-scroll"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.engine.closeScrollEvent();
    });

    this.root.querySelector('[data-action="toggle-mute"]')?.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.toggleMute();
      this.render(snap);
    });

    this.root.querySelectorAll<HTMLElement>('[data-suggest-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.suggestIdx);
        const target = snap.suggestedYakus[idx];
        if (target) {
          this.audio.unlockAndStartBgm();
          this.engine.selectCardUids(target.uids);
        }
      });
    });

    const isAiTurn = snap.players[snap.activePlayer].isAi;

    // Dedicated ⓘ info button on each hand card (instant open, never triggers card selection)
    this.root.querySelectorAll<HTMLElement>('[data-card-info]').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
      });
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const cardId = btn.dataset.cardInfo;
        if (cardId) {
          this.openCardQuickDetail(cardId, snap);
        }
      });
    });

    // Hand cards: quick tap selects/deselects immediately; long-press (~420ms) or right-click opens detail modal
    this.root.querySelectorAll<HTMLElement>('[data-card-uid]').forEach((el) => {
      const uid = el.dataset.cardUid;
      const cardId = el.dataset.cardId;
      if (!uid || !cardId) return;
      this.attachCardLongPress(
        el,
        cardId,
        isAiTurn
          ? null
          : () => {
              this.audio.unlockAndStartBgm();
              this.engine.toggleSelectCard(uid);
            },
        snap
      );
    });

    // Result / Parchment scroll mini-cards: tap, long-press, or right-click opens detail modal
    this.root.querySelectorAll<HTMLElement>('[data-scroll-card-id]').forEach((el) => {
      const cardId = el.dataset.scrollCardId;
      if (!cardId) return;
      this.attachCardLongPress(
        el,
        cardId,
        () => {
          this.openCardQuickDetail(cardId, snap);
        },
        snap
      );
    });

    this.root.querySelectorAll<HTMLElement>('[data-open-study]').forEach((el) => {
      el.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx('select');
        this.openStudyModal(
          (el.dataset.openStudy as StudyModalTab) ?? 'study',
          undefined,
          this.getDisplayHandCardIds(snap)
        );
      });
    });

    this.root.querySelector('[data-action="open-full-detail"]')?.addEventListener('click', (e) => {
      const cardId = (e.currentTarget as HTMLElement).dataset.cardId;
      if (cardId) {
        this.openCardQuickDetail(cardId, snap);
      }
    });

    this.root.querySelector('[data-action="read-discovery"]')?.addEventListener('click', (e) => {
      const cardId = (e.currentTarget as HTMLElement).dataset.cardId;
      this.discoveryPromptCardId = null;
      if (cardId) {
        this.openCardQuickDetail(cardId, snap);
      }
      this.render(snap);
    });

    this.root.querySelector('[data-action="dismiss-discovery"]')?.addEventListener('click', () => {
      this.discoveryPromptCardId = null;
      this.render(snap);
    });
  }

  private attachCardLongPress(
    el: HTMLElement,
    cardId: string,
    onQuickTap: (() => void) | null,
    snap: GameSnapshot
  ): void {
    const LONG_PRESS_MS = 420;
    const CHARGE_DELAY_MS = 110;
    const MOVE_CANCEL_PX = 12;

    let startX = 0;
    let startY = 0;
    let longPressFired = false;

    const cancelPress = (): void => {
      if (this.activeLongPressEl === el) {
        this.clearLongPressTimers();
      } else {
        el.classList.remove('is-long-pressing');
      }
    };

    el.addEventListener('pointerdown', (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('.card-info-btn')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      this.clearLongPressTimers();
      longPressFired = false;
      startX = e.clientX;
      startY = e.clientY;
      this.activeLongPressEl = el;

      this.activeChargeTimer = window.setTimeout(() => {
        if (this.activeLongPressEl === el) {
          el.classList.add('is-long-pressing');
        }
      }, CHARGE_DELAY_MS);

      this.activeLongPressTimer = window.setTimeout(() => {
        longPressFired = true;
        this.suppressClickUntil = performance.now() + 700;
        this.clearLongPressTimers();
        try {
          navigator.vibrate?.(15);
        } catch {
          // Ignore unsupported vibrate
        }
        this.openCardQuickDetail(cardId, snap);
      }, LONG_PRESS_MS);
    });

    el.addEventListener('pointermove', (e: PointerEvent) => {
      if (this.activeLongPressEl !== el) return;
      const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
      if (dist > MOVE_CANCEL_PX) {
        cancelPress();
      }
    });

    el.addEventListener('pointerup', cancelPress);
    el.addEventListener('pointercancel', cancelPress);
    el.addEventListener('pointerleave', cancelPress);

    el.addEventListener('click', (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('.card-info-btn')) return;

      if (longPressFired || performance.now() < this.suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
        longPressFired = false;
        return;
      }
      onQuickTap?.();
    });

    el.addEventListener('contextmenu', (e: MouseEvent) => {
      e.preventDefault();
      cancelPress();
      if (!longPressFired && performance.now() >= this.suppressClickUntil) {
        this.openCardQuickDetail(cardId, snap);
      }
    });

    el.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onQuickTap?.();
      } else if (e.key === 'i' || e.key === 'I') {
        e.preventDefault();
        this.openCardQuickDetail(cardId, snap);
      }
    });
  }
}
