import { CARD_BY_ID, ERAS } from '../data/cards';
import {
  getLongTermProgressValue,
  LONG_TERM_MISSIONS,
  MATCH_MISSION_TEMPLATES,
  MissionStore,
} from '../data/missions';
import { EraId, GameSnapshot } from '../types';

export type MissionModalTab = 'match' | 'longterm' | 'records';

const ERA_ORDER: EraId[] = [
  'ancient',
  'nara_heian',
  'kamakura_muromachi',
  'sengoku_edo',
  'meiji',
];

export class MissionModalController {
  private root: HTMLElement;
  private store: MissionStore;
  private onSelectSfx: () => void;
  private onTitleChange?: () => void;
  private open = false;
  private activeTab: MissionModalTab = 'match';
  private latestSnap: GameSnapshot | null = null;

  constructor(
    container: HTMLElement,
    store: MissionStore,
    onSelectSfx: () => void,
    onTitleChange?: () => void
  ) {
    this.root = container;
    this.store = store;
    this.onSelectSfx = onSelectSfx;
    this.onTitleChange = onTitleChange;
  }

  public isOpen(): boolean {
    return this.open;
  }

  public show(tab: MissionModalTab = 'match', snap?: GameSnapshot): void {
    this.open = true;
    this.activeTab = tab;
    if (snap) {
      this.latestSnap = snap;
    }
    this.render();
  }

  public updateSnapshot(snap: GameSnapshot): void {
    this.latestSnap = snap;
    if (this.open) {
      this.render();
    }
  }

  public hide(): void {
    this.open = false;
    this.root.innerHTML = '';
    this.root.classList.remove('is-open');
  }

  public render(): void {
    if (!this.open) return;
    this.root.classList.add('is-open');

    const unlockedCount = this.store.getUnlockedCount();
    const totalLongTerm = LONG_TERM_MISSIONS.length;
    const bodyHtml =
      this.activeTab === 'match'
        ? this.renderMatchTab()
        : this.activeTab === 'longterm'
        ? this.renderLongTermTab()
        : this.renderRecordsTab();

    this.root.innerHTML = `
      <div class="modal-backdrop" data-mission-action="close"></div>
      <div class="study-modal-panel is-mission-modal" role="dialog" aria-modal="true" aria-label="歴史ミッション・戦績">
        <div class="study-modal-header is-mission-header">
          <div class="study-modal-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === 'match' ? 'true' : 'false'}"
              class="study-tab-btn ${this.activeTab === 'match' ? 'is-active' : ''}"
              data-mission-tab="match"
            >🎯 対局内ミッション</button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === 'longterm' ? 'true' : 'false'}"
              class="study-tab-btn ${this.activeTab === 'longterm' ? 'is-active' : ''}"
              data-mission-tab="longterm"
            >🏅 長期実績・称号 (${unlockedCount}/${totalLongTerm})</button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === 'records' ? 'true' : 'false'}"
              class="study-tab-btn ${this.activeTab === 'records' ? 'is-active' : ''}"
              data-mission-tab="records"
            >📊 記録・戦績</button>
          </div>
          <button type="button" class="btn-icon-close" data-mission-action="close" aria-label="閉じる">✕</button>
        </div>
        <div class="study-modal-body mission-modal-body">
          ${bodyHtml}
        </div>
      </div>
    `;

    this.bindEvents();
  }

  private renderMatchTab(): string {
    const snap = this.latestSnap;
    const isInMatch =
      snap && (snap.screen === 'playing' || snap.screen === 'gameover') && snap.missionsEnabled && snap.matchMissions.length > 0;

    if (isInMatch && snap) {
      const targetPlayer =
        snap.mode === 'vs_ai'
          ? snap.players[0]
          : snap.players[snap.activePlayer] ?? snap.players[0];
      const completedSet = new Set(targetPlayer.completedMissionIds);
      const completedCount = snap.matchMissions.filter((m) => completedSet.has(m.id)).length;

      const cardsHtml = snap.matchMissions
        .map((m) => {
          const prog = Math.min(m.targetCount, targetPlayer.missionProgress[m.id] ?? 0);
          const done = completedSet.has(m.id);
          const pct = Math.round((prog / Math.max(1, m.targetCount)) * 100);
          const hintCard = m.hintCardId ? CARD_BY_ID[m.hintCardId] : null;
          return `
            <div class="mission-card ${done ? 'is-completed' : ''}">
              <div class="mission-card-icon" aria-hidden="true">
                ${
                  hintCard
                    ? `<img class="mission-hint-thumb" src="${hintCard.imagePath}" alt="${hintCard.name}" />`
                    : `<span>${m.icon}</span>`
                }
              </div>
              <div class="mission-card-main">
                <div class="mission-card-top">
                  <span class="mission-cat-tag cat-${m.category}">${m.categoryLabel}</span>
                  <strong class="mission-card-title">${m.title}</strong>
                  <span class="mission-bonus-pill">+${m.bonusPoints}点</span>
                </div>
                <p class="mission-card-desc">${m.description}</p>
                <div class="mission-progress-row">
                  <div class="mission-progress-track">
                    <div class="mission-progress-fill" style="width:${pct}%"></div>
                  </div>
                  <span class="mission-progress-text">${prog} / ${m.targetCount}</span>
                </div>
              </div>
              ${done ? '<span class="wafuu-mini-hanko mission-done-stamp">達成</span>' : ''}
            </div>
          `;
        })
        .join('');

      return `
        <div class="mission-section-intro">
          <div class="mission-intro-head">
            <h3>🎯 現在の対局内ミッション（${targetPlayer.icon} ${targetPlayer.name}）</h3>
            <span class="mission-summary-badge">達成 ${completedCount}/${snap.matchMissions.length} ｜ ボーナス計 +${targetPlayer.missionBonusTotal}点</span>
          </div>
          <p>お題を達成すると、その場でボーナス得点が加算され、和風の達成演出が発生します！</p>
        </div>
        <div class="mission-card-list">
          ${cardsHtml}
        </div>
      `;
    }

    // Title screen / Overview mode: explain how match missions work + sample catalog
    const sampleEra = MATCH_MISSION_TEMPLATES.filter((m) => m.category === 'era_theme').slice(0, 4);
    const sampleStruct = MATCH_MISSION_TEMPLATES.filter((m) => m.category === 'structure').slice(0, 4);
    const sampleFig = MATCH_MISSION_TEMPLATES.filter((m) => m.category === 'figure').slice(0, 4);

    const renderSampleGroup = (label: string, items: typeof MATCH_MISSION_TEMPLATES): string => `
      <div class="mission-sample-group">
        <h4 class="mission-sample-heading">${label}</h4>
        <div class="mission-sample-grid">
          ${items
            .map(
              (m) => `
            <div class="mission-sample-card">
              <div class="mission-sample-top">
                <span>${m.icon} <strong>${m.title}</strong></span>
                <span class="mission-bonus-pill">+${m.bonusPoints}点</span>
              </div>
              <p>${m.description}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    return `
      <div class="mission-section-intro">
        <div class="mission-intro-head">
          <h3>🎯 対局内ミッション（毎試合の特別お題）</h3>
          <span class="mission-summary-badge">全${MATCH_MISSION_TEMPLATES.length}種から毎試合3つ出題</span>
        </div>
        <p>
          タイトル画面で「歴史ミッション：ON」にして対局を始めると、毎試合3つの特別お題がランダムに選ばれます。
          お題を達成すると、その場で <strong>+15〜+30点</strong> のボーナス得点が加算されます！
        </p>
      </div>
      ${renderSampleGroup('🏯 時代・歴史テーマのお題（例）', sampleEra)}
      ${renderSampleGroup('🎴 構成・戦術のお題（例）', sampleStruct)}
      ${renderSampleGroup('🔥 特定の歴史人物のお題（例）', sampleFig)}
    `;
  }

  private renderLongTermTab(): string {
    const stats = this.store.getStats();
    const equippedId = this.store.getEquippedTitleId();
    const equippedLabel = this.store.getEquippedTitleLabel();
    const unlockedCount = this.store.getUnlockedCount();

    const eraChipsHtml = ERA_ORDER.map((eraId) => {
      const era = ERAS[eraId];
      const cleared = stats.playedFigureEras.includes(eraId);
      return `<span class="era-check-chip ${cleared ? 'is-cleared' : ''}" style="--era-color:${era.color}">${
        cleared ? '✓ ' : ''
      }${era.shortName}</span>`;
    }).join('');

    const listHtml = LONG_TERM_MISSIONS.map((def) => {
      const rawVal = getLongTermProgressValue(def.id, stats);
      const val = Math.min(def.target, rawVal);
      const pct = Math.round((val / Math.max(1, def.target)) * 100);
      const unlocked = this.store.isUnlocked(def.id);
      const isEquipped = equippedId === def.id;

      return `
        <div class="mission-card is-longterm ${unlocked ? 'is-completed' : ''}">
          <div class="mission-card-icon" aria-hidden="true"><span>${def.icon}</span></div>
          <div class="mission-card-main">
            <div class="mission-card-top">
              <strong class="mission-card-title">${def.title}</strong>
              <span class="mission-title-reward">称号「${def.rewardTitle}」</span>
            </div>
            <p class="mission-card-desc">${def.description}</p>
            ${
              def.id === 'lt_all_eras'
                ? `<div class="era-check-strip">${eraChipsHtml}</div>`
                : ''
            }
            <div class="mission-progress-row">
              <div class="mission-progress-track">
                <div class="mission-progress-fill" style="width:${pct}%"></div>
              </div>
              <span class="mission-progress-text">${val} / ${def.target}${def.unit}</span>
            </div>
          </div>
          <div class="mission-card-side">
            ${
              unlocked
                ? `
                  <span class="wafuu-mini-hanko mission-done-stamp">達成</span>
                  <button
                    type="button"
                    class="btn-equip-title ${isEquipped ? 'is-equipped' : ''}"
                    data-equip-title="${def.id}"
                  >${isEquipped ? '装備中 ✓' : '称号を飾る'}</button>
                `
                : '<span class="mission-locked-tag">挑戦中</span>'
            }
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="mission-section-intro is-longterm-intro">
        <div class="mission-intro-head">
          <h3>🏅 長期ミッション・称号（累計やり込み実績）</h3>
          <span class="mission-summary-badge">達成 ${unlockedCount} / ${LONG_TERM_MISSIONS.length}</span>
        </div>
        <div class="mission-equipped-banner">
          <span>現在の称号：</span>
          <strong>${equippedLabel ? `【${equippedLabel}】` : '未獲得（実績を達成して称号を解放しよう！）'}</strong>
        </div>
        <div class="mission-stats-grid">
          <div class="mstat-box"><span>つながり役</span><strong>${stats.themeYakuCount}回</strong></div>
          <div class="mstat-box"><span>お題達成</span><strong>${stats.matchMissionsCompleted}回</strong></div>
          <div class="mstat-box"><span>ノーチェンジ</span><strong>${stats.noChangeBonusCount}回</strong></div>
          <div class="mstat-box"><span>優勝 / 対局</span><strong>${stats.matchesWon} / ${stats.matchesPlayed}</strong></div>
        </div>
      </div>
      <div class="mission-card-list">
        ${listHtml}
      </div>
    `;
  }

  private renderRecordsTab(): string {
    const stats = this.store.getStats();
    const winRate =
      stats.matchesPlayed > 0
        ? Math.round((stats.matchesWon / stats.matchesPlayed) * 100)
        : 0;

    const topThemes = Object.entries(stats.themeCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const topThemesHtml =
      topThemes.length > 0
        ? topThemes
            .map(
              ([name, count], idx) => `
            <div class="record-theme-row">
              <span class="record-theme-rank">${idx + 1}位</span>
              <span class="record-theme-name">${name}</span>
              <strong class="record-theme-count">${count}回</strong>
            </div>
          `
            )
            .join('')
        : '<div class="record-empty-note">まだ歴史テーマの役が成立していません。対局で「歴史のつながり」役をつくると記録されます！</div>';

    return `
      <div class="mission-section-intro is-records-intro">
        <div class="mission-intro-head">
          <h3>📊 やり込み記録・戦績</h3>
          <span class="mission-summary-badge">自動保存（この端末に記録）</span>
        </div>
        <p>これまでの最高スコア、通算戦績、最大単発役得点、よく成立させた歴史テーマの記録です。</p>
      </div>

      <div class="records-hero-grid">
        <div class="record-hero-card is-highscore">
          <span class="record-hero-label">🏆 最高スコア</span>
          <strong class="record-hero-val">${stats.highScore > 0 ? `${stats.highScore}点` : '---'}</strong>
          <small class="record-hero-sub">${stats.highScoreContext || '対局をプレイして記録しよう！'}</small>
        </div>
        <div class="record-hero-card is-bestyaku">
          <span class="record-hero-label">✨ 最大単発役得点</span>
          <strong class="record-hero-val">${
            stats.bestSingleYakuPoints > 0 ? `+${stats.bestSingleYakuPoints}点` : '---'
          }</strong>
          <small class="record-hero-sub">${stats.bestSingleYakuName || 'まだ記録がありません'}</small>
        </div>
      </div>

      <div class="records-panel">
        <h4 class="records-panel-title">⚔️ 通算戦績</h4>
        <div class="mission-stats-grid">
          <div class="mstat-box"><span>通算対戦数</span><strong>${stats.matchesPlayed}戦</strong></div>
          <div class="mstat-box"><span>勝利 / 勝率</span><strong>${stats.matchesWon}勝 (${winRate}%)</strong></div>
          <div class="mstat-box"><span>敗北 / 引分</span><strong>${stats.matchesLost}敗 ${stats.matchesDrawn}分</strong></div>
          <div class="mstat-box"><span>お題達成累計</span><strong>${stats.matchMissionsCompleted}回</strong></div>
        </div>
        <div class="records-diff-row">
          <span class="records-diff-label">AI強さ別 勝利数：</span>
          <span class="records-diff-pill">🌱 よわい ${stats.winsByDifficulty.easy}勝</span>
          <span class="records-diff-pill">🎓 普通 ${stats.winsByDifficulty.normal}勝</span>
          <span class="records-diff-pill">⚔️ 強い ${stats.winsByDifficulty.hard}勝</span>
        </div>
      </div>

      <div class="records-panel">
        <h4 class="records-panel-title">🔗 よく成立させた歴史テーマ（上位5件）</h4>
        <div class="record-theme-list">
          ${topThemesHtml}
        </div>
      </div>
    `;
  }

  private bindEvents(): void {
    this.root.querySelectorAll<HTMLElement>('[data-mission-action="close"]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.hide();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-mission-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        const raw = el.dataset.missionTab;
        const nextTab: MissionModalTab =
          raw === 'longterm' ? 'longterm' : raw === 'records' ? 'records' : 'match';
        if (nextTab !== this.activeTab) {
          this.onSelectSfx();
          this.activeTab = nextTab;
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-equip-title]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.equipTitle;
        if (!id) return;
        this.onSelectSfx();
        this.store.equipTitle(id);
        this.render();
        this.onTitleChange?.();
      });
    });
  }
}
