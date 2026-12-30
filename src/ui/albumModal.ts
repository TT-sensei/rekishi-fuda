import {
  CARD_ATTRIBUTES,
  CARD_BY_ID,
  CARD_MASTER,
  CATEGORIES,
  CURRICULUM_TIERS,
  ERAS,
} from '../data/cards';
import { CollectionStore } from '../data/collectionStore';
import {
  getLongTermProgressValue,
  LONG_TERM_MISSIONS,
  MATCH_MISSION_TEMPLATES,
  MissionStore,
} from '../data/missions';
import { HISTORICAL_THEMES, SPECIAL_CONNECTION_COMBOS } from '../data/themes';
import { getCardAttribute } from '../data/yaku';
import { EraId, GameSnapshot, RelatedCategory } from '../types';
import { StudyModalController } from './studyModal';

export type AlbumTab = 'cards' | 'connections' | 'missions';
type CardKindFilter = 'all' | 'elementary' | 'extension' | 'related';
type CardStatusFilter = 'all' | 'unlocked' | 'locked';
type ConnectionSectionFilter = 'all' | 'combos' | 'themes' | 'direct';
type ConnectionStatusFilter = 'all' | 'achieved';

const ERA_ORDER: EraId[] = [
  'ancient',
  'nara_heian',
  'kamakura_muromachi',
  'sengoku_edo',
  'meiji',
];

export class AlbumModalController {
  private root: HTMLElement;
  private collection: CollectionStore;
  private missionStore: MissionStore;
  private studyModal: StudyModalController;
  private onSelectSfx: () => void;
  private onTitleChange?: () => void;

  private open = false;
  private activeTab: AlbumTab = 'cards';
  private latestSnap: GameSnapshot | null = null;

  // Tab 1: 集めた札 filters & detail state
  private eraFilter: EraId | 'all' = 'all';
  private kindFilter: CardKindFilter = 'all';
  private categoryFilter: RelatedCategory | 'all' = 'all';
  private cardStatusFilter: CardStatusFilter = 'all';
  private focusedCardId: string | null = null;
  private detailHistory: string[] = [];

  // Tab 2: 歴史のつながり filters
  private connSectionFilter: ConnectionSectionFilter = 'all';
  private connStatusFilter: ConnectionStatusFilter = 'all';

  constructor(
    container: HTMLElement,
    collection: CollectionStore,
    missionStore: MissionStore,
    studyModal: StudyModalController,
    onSelectSfx: () => void,
    onTitleChange?: () => void
  ) {
    this.root = container;
    this.collection = collection;
    this.missionStore = missionStore;
    this.studyModal = studyModal;
    this.onSelectSfx = onSelectSfx;
    this.onTitleChange = onTitleChange;
  }

  public isOpen(): boolean {
    return this.open;
  }

  public show(tab: AlbumTab = 'cards', snap?: GameSnapshot): void {
    this.open = true;
    this.activeTab = tab;
    this.focusedCardId = null;
    this.detailHistory = [];
    if (snap) {
      this.latestSnap = snap;
    }
    this.render();
  }

  public updateSnapshot(snap: GameSnapshot): void {
    this.latestSnap = snap;
    if (this.open && !this.focusedCardId) {
      this.render();
    }
  }

  public hide(): void {
    this.open = false;
    this.focusedCardId = null;
    this.detailHistory = [];
    this.root.innerHTML = '';
    this.root.classList.remove('is-open');
  }

  public render(): void {
    if (!this.open) return;
    this.root.classList.add('is-open');

    const totalCards = CARD_MASTER.length;
    const obtainedCards = this.collection.getCount();
    const stats = this.missionStore.getStats();

    const achievedCombos = SPECIAL_CONNECTION_COMBOS.filter(
      (cb) => (stats.specialComboCounts[cb.id] ?? 0) > 0
    ).length;
    const achievedThemes = HISTORICAL_THEMES.filter(
      (t) => (stats.themeIdCounts[t.id] ?? 0) > 0
    ).length;
    const totalConnectionsUnlocked = achievedCombos + achievedThemes;
    const totalConnectionsCatalog = SPECIAL_CONNECTION_COMBOS.length + HISTORICAL_THEMES.length;

    const unlockedLongTerm = this.missionStore.getUnlockedCount();
    const totalLongTerm = LONG_TERM_MISSIONS.length;

    let bodyHtml = '';
    if (this.focusedCardId && CARD_BY_ID[this.focusedCardId]) {
      bodyHtml = this.renderCardDetailOverlay(this.focusedCardId);
    } else if (this.activeTab === 'cards') {
      bodyHtml = this.renderCardsTab();
    } else if (this.activeTab === 'connections') {
      bodyHtml = this.renderConnectionsTab();
    } else {
      bodyHtml = this.renderMissionsTab();
    }

    this.root.innerHTML = `
      <div class="modal-backdrop" data-album-action="close"></div>
      <div class="study-modal-panel is-album-modal" role="dialog" aria-modal="true" aria-label="歴史手帖（アルバム）">
        <div class="album-top-banner">
          <div class="album-title-group">
            <span class="album-seal" aria-hidden="true">帖</span>
            <div>
              <h2 class="album-heading">歴史手帖（アルバム）</h2>
              <p class="album-subtitle">集めた歴史札・達成した歴史のつながり・ミッションの記録をいつでも見返せます</p>
            </div>
          </div>
          <button type="button" class="btn-icon-close" data-album-action="close" aria-label="閉じる">✕</button>
        </div>

        <div class="study-modal-header is-album-header">
          <div class="study-modal-tabs album-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === 'cards' ? 'true' : 'false'}"
              class="study-tab-btn ${this.activeTab === 'cards' ? 'is-active' : ''}"
              data-album-tab="cards"
            >🎴 集めた札 (${obtainedCards}/${totalCards})</button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === 'connections' ? 'true' : 'false'}"
              class="study-tab-btn ${this.activeTab === 'connections' ? 'is-active' : ''}"
              data-album-tab="connections"
            >🔗 歴史のつながり (${totalConnectionsUnlocked}/${totalConnectionsCatalog})</button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === 'missions' ? 'true' : 'false'}"
              class="study-tab-btn ${this.activeTab === 'missions' ? 'is-active' : ''}"
              data-album-tab="missions"
            >🎯 ミッション記録 (${unlockedLongTerm}/${totalLongTerm})</button>
          </div>
        </div>

        <div class="study-modal-body album-modal-body">
          ${bodyHtml}
        </div>
      </div>
    `;

    this.bindEvents();
  }

  private renderCardDetailOverlay(cardId: string): string {
    const canGoPrev = this.detailHistory.length > 1;
    const detailHtml = this.studyModal.renderDetailView(cardId, false, false);
    return `
      <div class="album-detail-wrap">
        <div class="detail-nav-bar album-detail-nav">
          <button type="button" class="btn-secondary-sm" data-album-action="back-to-list">← 歴史手帖にもどる</button>
          ${
            canGoPrev
              ? '<button type="button" class="btn-secondary-sm" data-album-action="detail-prev">← 前の札へ</button>'
              : ''
          }
        </div>
        ${detailHtml}
      </div>
    `;
  }

  private renderCardsTab(): string {
    const total = CARD_MASTER.length;
    const obtained = this.collection.getCount();
    const pct = total > 0 ? Math.round((obtained / total) * 100) : 0;

    const figureCards = CARD_MASTER.filter((c) => c.kind === 'figure');
    const relatedCards = CARD_MASTER.filter((c) => c.kind === 'related');
    const obtainedFigures = figureCards.filter((c) => this.collection.isDiscovered(c.id)).length;
    const obtainedRelated = relatedCards.filter((c) => this.collection.isDiscovered(c.id)).length;

    const eraBtns: Array<{ id: EraId | 'all'; label: string }> = [
      { id: 'all', label: '全時代' },
      { id: 'ancient', label: '古代' },
      { id: 'nara_heian', label: '奈良・平安' },
      { id: 'kamakura_muromachi', label: '鎌倉・室町' },
      { id: 'sengoku_edo', label: '戦国・江戸' },
      { id: 'meiji', label: '開国・明治' },
    ];

    const filtered = CARD_MASTER.filter((c) => {
      if (this.eraFilter !== 'all' && c.era !== this.eraFilter) return false;
      if (
        this.kindFilter === 'elementary' &&
        (c.kind !== 'figure' || c.curriculumTier !== 'elementary')
      ) {
        return false;
      }
      if (
        this.kindFilter === 'extension' &&
        (c.kind !== 'figure' || c.curriculumTier !== 'extension')
      ) {
        return false;
      }
      if (this.kindFilter === 'related') {
        if (c.kind !== 'related') return false;
        if (this.categoryFilter !== 'all' && c.category !== this.categoryFilter) return false;
      }
      const isDisc = this.collection.isDiscovered(c.id);
      if (this.cardStatusFilter === 'unlocked' && !isDisc) return false;
      if (this.cardStatusFilter === 'locked' && isDisc) return false;
      return true;
    });

    const filteredUnlocked = filtered.filter((c) => this.collection.isDiscovered(c.id)).length;

    const elemCount = figureCards.filter((c) => c.curriculumTier === 'elementary').length;
    const extCount = figureCards.filter((c) => c.curriculumTier === 'extension').length;
    const relCount = relatedCards.length;

    const catBtnsHtml =
      this.kindFilter === 'related'
        ? `
          <div class="filter-row">
            <button type="button" class="filter-chip ${this.categoryFilter === 'all' ? 'is-active' : ''}" data-album-cat="all">全7分類 (${relCount})</button>
            ${Object.values(CATEGORIES)
              .map(
                (cat) =>
                  `<button type="button" class="filter-chip ${this.categoryFilter === cat.id ? 'is-active' : ''}" data-album-cat="${cat.id}">${cat.icon} ${cat.name}</button>`
              )
              .join('')}
          </div>
        `
        : '';

    const cardsHtml =
      filtered.length === 0
        ? `
          <div class="album-empty-state">
            <p>この条件に当てはまる札はまだありません。</p>
            <small>対局で札を引いたり役をつくったりすると、自動で歴史手帖に登録されます！</small>
          </div>
        `
        : `
          <div class="codex-grid album-codex-grid">
            ${filtered
              .map((c) => {
                const discovered = this.collection.isDiscovered(c.id);
                const era = ERAS[c.era];
                const cat = c.category ? CATEGORIES[c.category] : null;
                const attr = CARD_ATTRIBUTES[getCardAttribute(c)];
                const tier = c.curriculumTier ? CURRICULUM_TIERS[c.curriculumTier] : null;
                if (!discovered) {
                  return `
                    <div class="codex-tile is-silhouette album-locked-tile" title="対局で手に入れると解放されます">
                      <div class="codex-art-wrap">
                        <img src="${c.imagePath}" alt="未獲得の札" loading="lazy" />
                        <span class="silhouette-q">？</span>
                      </div>
                      <div class="codex-tile-name">？？？</div>
                      <div class="codex-tile-meta">${era.shortName}・【${attr.shortLabel}】${tier ? tier.shortLabel : cat?.name ?? '歴史'}</div>
                    </div>
                  `;
                }
                return `
                  <button type="button" class="codex-tile ${c.kind === 'figure' ? 'is-figure' : 'is-related'}" data-album-open-card="${c.id}">
                    <div class="codex-art-wrap">
                      <img src="${c.imagePath}" alt="${c.name}" loading="lazy" />
                      <span class="codex-era-pill" style="background:${era.badgeBg}">${era.shortName}</span>
                      <span class="codex-attr-pill attr-${attr.id}">${attr.shortLabel}</span>
                    </div>
                    <div class="codex-tile-name">${c.name}</div>
                    <div class="codex-tile-meta">${
                      c.kind === 'figure'
                        ? tier
                          ? `★ ${tier.shortLabel}`
                          : '★ 人物札'
                        : `${cat?.icon ?? ''} ${cat?.name ?? ''}`
                    }</div>
                  </button>
                `;
              })
              .join('')}
          </div>
        `;

    return `
      <div class="collection-progress-bar album-progress-card">
        <div class="collection-progress-text">
          <span>🎴 歴史札コレクション達成度</span>
          <strong>${obtained} / ${total}枚（${pct}%）</strong>
        </div>
        <div class="collection-track">
          <div class="collection-fill" style="width:${pct}%"></div>
        </div>
        <div class="album-breakdown-row">
          <span class="album-stat-pill">★ 人物札：<strong>${obtainedFigures}</strong> / ${figureCards.length}枚</span>
          <span class="album-stat-pill">📜 関連札：<strong>${obtainedRelated}</strong> / ${relatedCards.length}枚</span>
          <span class="album-stat-pill is-hint">集めた札をタップすると詳しい解説・つながりが見られます</span>
        </div>
      </div>

      <div class="study-filters album-filters">
        <div class="filter-row">
          ${eraBtns
            .map(
              (b) =>
                `<button type="button" class="filter-chip ${this.eraFilter === b.id ? 'is-active' : ''}" data-album-era="${b.id}">${b.label}</button>`
            )
            .join('')}
        </div>
        <div class="filter-row">
          <button type="button" class="filter-chip ${this.kindFilter === 'all' ? 'is-active' : ''}" data-album-kind="all">すべて (${total})</button>
          <button type="button" class="filter-chip ${this.kindFilter === 'elementary' ? 'is-active' : ''}" data-album-kind="elementary">小学校必須 (${elemCount})</button>
          <button type="button" class="filter-chip ${this.kindFilter === 'extension' ? 'is-active' : ''}" data-album-kind="extension">発展・教科書 (${extCount})</button>
          <button type="button" class="filter-chip ${this.kindFilter === 'related' ? 'is-active' : ''}" data-album-kind="related">関連札 (${relCount})</button>
        </div>
        ${catBtnsHtml}
        <div class="filter-row album-status-filter-row">
          <span class="album-filter-label">表示：</span>
          <button type="button" class="filter-chip ${this.cardStatusFilter === 'all' ? 'is-active' : ''}" data-album-card-status="all">すべて表示 (${filtered.length})</button>
          <button type="button" class="filter-chip ${this.cardStatusFilter === 'unlocked' ? 'is-active' : ''}" data-album-card-status="unlocked">集めた札のみ (${filteredUnlocked})</button>
          <button type="button" class="filter-chip ${this.cardStatusFilter === 'locked' ? 'is-active' : ''}" data-album-card-status="locked">未獲得のみ (${filtered.length - filteredUnlocked})</button>
        </div>
      </div>

      ${cardsHtml}
    `;
  }

  private renderConnectionsTab(): string {
    const stats = this.missionStore.getStats();

    const comboTotal = SPECIAL_CONNECTION_COMBOS.length;
    const comboAchieved = SPECIAL_CONNECTION_COMBOS.filter(
      (cb) => (stats.specialComboCounts[cb.id] ?? 0) > 0
    ).length;

    const themeTotal = HISTORICAL_THEMES.length;
    const themeAchieved = HISTORICAL_THEMES.filter(
      (t) => (stats.themeIdCounts[t.id] ?? 0) > 0
    ).length;

    const directPairsEntries = Object.entries(stats.directLinkPairCounts)
      .filter(([key, cnt]) => cnt > 0 && key.includes('|'))
      .sort((a, b) => b[1] - a[1]);

    const comboPct = comboTotal > 0 ? Math.round((comboAchieved / comboTotal) * 100) : 0;
    const themePct = themeTotal > 0 ? Math.round((themeAchieved / themeTotal) * 100) : 0;

    // Section 1: 専用つながりコンボ（全12種）
    const filteredCombos = SPECIAL_CONNECTION_COMBOS.filter((cb) => {
      if (this.connStatusFilter === 'achieved') {
        return (stats.specialComboCounts[cb.id] ?? 0) > 0;
      }
      return true;
    });

    const combosHtml =
      this.connSectionFilter === 'all' || this.connSectionFilter === 'combos'
        ? `
          <section class="album-section">
            <div class="album-section-head">
              <h3>✨ 専用つながりコンボ（全${comboTotal}種）</h3>
              <span class="mission-summary-badge">達成 ${comboAchieved} / ${comboTotal}種（${comboPct}%）</span>
            </div>
            <p class="album-section-desc">時代や分野をこえて結びつく特別な歴史コンボです。両グループから1枚ずつそろえて役を出すと記録されます。</p>
            ${
              filteredCombos.length === 0
                ? '<div class="album-empty-state is-compact"><p>まだ達成した専用コンボがありません。</p><small>対局で関連する2つのグループの札を組み合わせてみよう！</small></div>'
                : `
                  <div class="album-combo-grid">
                    ${filteredCombos
                      .map((cb) => {
                        const count = stats.specialComboCounts[cb.id] ?? 0;
                        const achieved = count > 0;
                        const renderGroupChips = (ids: string[]): string =>
                          ids
                            .slice(0, 4)
                            .map((id) => {
                              const card = CARD_BY_ID[id];
                              if (!card) return '';
                              const disc = this.collection.isDiscovered(id);
                              if (disc) {
                                return `<button type="button" class="album-mini-card-chip is-unlocked" data-album-open-card="${id}">${card.name}</button>`;
                              }
                              return `<span class="album-mini-card-chip is-locked">${card.name}</span>`;
                            })
                            .join('');
                        return `
                          <article class="album-conn-card ${achieved ? 'is-achieved' : 'is-unachieved'}">
                            <div class="album-conn-top">
                              <div class="album-conn-title-wrap">
                                <span class="album-era-tag">${cb.eraHint}</span>
                                <strong class="album-conn-title">${cb.name}</strong>
                              </div>
                              <div class="album-conn-badges">
                                <span class="detail-combo-pts">+${cb.points}点〜</span>
                                ${
                                  achieved
                                    ? `<span class="album-achieved-pill">達成 ${count}回</span>`
                                    : '<span class="album-locked-pill">未達成</span>'
                                }
                              </div>
                            </div>
                            <div class="album-combo-formula">
                              <div><strong>【${cb.groupALabel}】</strong>${renderGroupChips(cb.groupAIds)}</div>
                              <div><strong>【${cb.groupBLabel}】</strong>${renderGroupChips(cb.groupBIds)}</div>
                            </div>
                            <p class="album-conn-desc">${cb.description}</p>
                            <p class="album-conn-note">💡 ${cb.causalityNote}</p>
                            ${achieved ? '<span class="wafuu-mini-hanko album-hanko">達成</span>' : ''}
                          </article>
                        `;
                      })
                      .join('')}
                  </div>
                `
            }
          </section>
        `
        : '';

    // Section 2: 歴史テーマのつながり役（全32種）
    const filteredThemes = HISTORICAL_THEMES.filter((t) => {
      if (this.connStatusFilter === 'achieved') {
        return (stats.themeIdCounts[t.id] ?? 0) > 0;
      }
      return true;
    });

    const themesHtml =
      this.connSectionFilter === 'all' || this.connSectionFilter === 'themes'
        ? `
          <section class="album-section">
            <div class="album-section-head">
              <h3>📜 歴史テーマのつながり役（全${themeTotal}種）</h3>
              <span class="mission-summary-badge">達成 ${themeAchieved} / ${themeTotal}種（${themePct}%）</span>
            </div>
            <p class="album-section-desc">同じ歴史テーマに属する札を2〜5枚そろえて「歴史のつながり」役を出すと達成記録が残ります。</p>
            ${
              filteredThemes.length === 0
                ? '<div class="album-empty-state is-compact"><p>まだ達成した歴史テーマがありません。</p><small>同じテーマの札を2枚以上そろえて役を出してみよう！</small></div>'
                : `
                  <div class="album-theme-grid">
                    ${filteredThemes
                      .map((t) => {
                        const count = stats.themeIdCounts[t.id] ?? 0;
                        const achieved = count > 0;
                        const sampleChips = t.cardIds
                          .slice(0, 5)
                          .map((id) => {
                            const c = CARD_BY_ID[id];
                            if (!c) return '';
                            const disc = this.collection.isDiscovered(id);
                            return disc
                              ? `<button type="button" class="album-mini-card-chip is-unlocked" data-album-open-card="${id}">${c.name}</button>`
                              : `<span class="album-mini-card-chip is-locked">${c.name}</span>`;
                          })
                          .join('');
                        const extraCount = Math.max(0, t.cardIds.length - 5);
                        return `
                          <article class="album-theme-card ${achieved ? 'is-achieved' : 'is-unachieved'}">
                            <div class="album-conn-top">
                              <div class="album-conn-title-wrap">
                                <span class="album-era-tag">${t.eraHint}</span>
                                <strong class="album-conn-title">${t.name}</strong>
                              </div>
                              ${
                                achieved
                                  ? `<span class="album-achieved-pill">達成 ${count}回</span>`
                                  : '<span class="album-locked-pill">未達成</span>'
                              }
                            </div>
                            <p class="album-conn-desc">${t.description}</p>
                            <div class="album-theme-chips">
                              ${sampleChips}
                              ${extraCount > 0 ? `<span class="album-extra-chip">ほか${extraCount}枚</span>` : ''}
                            </div>
                          </article>
                        `;
                      })
                      .join('')}
                  </div>
                `
            }
          </section>
        `
        : '';

    // Section 3: 史実の直接リンク（直接かかわりのある組み合わせ）
    const directHtml =
      this.connSectionFilter === 'all' || this.connSectionFilter === 'direct'
        ? `
          <section class="album-section">
            <div class="album-section-head">
              <h3>🔗 史実の直接リンク記録</h3>
              <span class="mission-summary-badge">発見 ${directPairsEntries.length}組 ｜ 累計発動 ${stats.directLinkYakuCount}回</span>
            </div>
            <p class="album-section-desc">人物とゆかりの出来事・建造物・作品など、歴史上で直接むすびついた札どうしをそろえると「史実の直接リンク」が記録されます。</p>
            ${
              directPairsEntries.length === 0
                ? `
                  <div class="album-empty-state is-compact">
                    <p>まだ史実の直接リンクが記録されていません。</p>
                    <small>例：「織田信長 ↔ 安土城」「紫式部 ↔ 源氏物語」「坂本龍馬 ↔ 薩長同盟」などを一緒に役にしてみよう！</small>
                  </div>
                `
                : `
                  <div class="album-direct-grid">
                    ${directPairsEntries
                      .map(([pairKey, count]) => {
                        const [idA, idB] = pairKey.split('|');
                        const cardA = CARD_BY_ID[idA];
                        const cardB = CARD_BY_ID[idB];
                        if (!cardA || !cardB) return '';
                        return `
                          <div class="album-direct-card">
                            <button type="button" class="album-direct-node" data-album-open-card="${cardA.id}">
                              <img src="${cardA.imagePath}" alt="${cardA.name}" loading="lazy" />
                              <span>${cardA.name}</span>
                            </button>
                            <div class="album-direct-bridge">
                              <span class="album-direct-arrow">↔</span>
                              <small>${count}回</small>
                            </div>
                            <button type="button" class="album-direct-node" data-album-open-card="${cardB.id}">
                              <img src="${cardB.imagePath}" alt="${cardB.name}" loading="lazy" />
                              <span>${cardB.name}</span>
                            </button>
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                `
            }
          </section>
        `
        : '';

    return `
      <div class="album-conn-summary-grid">
        <div class="album-summary-tile">
          <span>✨ 専用コンボ</span>
          <strong>${comboAchieved} / ${comboTotal}種</strong>
          <div class="collection-track is-mini"><div class="collection-fill" style="width:${comboPct}%"></div></div>
        </div>
        <div class="album-summary-tile">
          <span>📜 歴史テーマ役</span>
          <strong>${themeAchieved} / ${themeTotal}種</strong>
          <div class="collection-track is-mini"><div class="collection-fill" style="width:${themePct}%"></div></div>
        </div>
        <div class="album-summary-tile">
          <span>🔗 史実リンク発見</span>
          <strong>${directPairsEntries.length}組</strong>
          <small>累計発動 ${stats.directLinkYakuCount}回</small>
        </div>
        <div class="album-summary-tile">
          <span>🌟 つながり役累計</span>
          <strong>${stats.themeYakuCount}回</strong>
          <small>3枚以上大連係 ${stats.theme3PlusCount}回</small>
        </div>
      </div>

      <div class="study-filters album-filters">
        <div class="filter-row">
          <button type="button" class="filter-chip ${this.connSectionFilter === 'all' ? 'is-active' : ''}" data-album-conn-sec="all">すべて</button>
          <button type="button" class="filter-chip ${this.connSectionFilter === 'combos' ? 'is-active' : ''}" data-album-conn-sec="combos">✨ 専用コンボ (${comboTotal})</button>
          <button type="button" class="filter-chip ${this.connSectionFilter === 'themes' ? 'is-active' : ''}" data-album-conn-sec="themes">📜 歴史テーマ (${themeTotal})</button>
          <button type="button" class="filter-chip ${this.connSectionFilter === 'direct' ? 'is-active' : ''}" data-album-conn-sec="direct">🔗 史実リンク (${directPairsEntries.length})</button>
        </div>
        <div class="filter-row">
          <button type="button" class="filter-chip ${this.connStatusFilter === 'all' ? 'is-active' : ''}" data-album-conn-status="all">すべて表示</button>
          <button type="button" class="filter-chip ${this.connStatusFilter === 'achieved' ? 'is-active' : ''}" data-album-conn-status="achieved">達成済みのみ</button>
        </div>
      </div>

      ${combosHtml}
      ${themesHtml}
      ${directHtml}
    `;
  }

  private renderMissionsTab(): string {
    const stats = this.missionStore.getStats();
    const equippedId = this.missionStore.getEquippedTitleId();
    const equippedLabel = this.missionStore.getEquippedTitleLabel();
    const unlockedCount = this.missionStore.getUnlockedCount();
    const totalLongTerm = LONG_TERM_MISSIONS.length;
    const ltPct = totalLongTerm > 0 ? Math.round((unlockedCount / totalLongTerm) * 100) : 0;

    const matchMissionAchievedCount = MATCH_MISSION_TEMPLATES.filter(
      (m) => (stats.completedMatchMissionCounts[m.id] ?? 0) > 0
    ).length;

    const winRate =
      stats.matchesPlayed > 0
        ? Math.round((stats.matchesWon / stats.matchesPlayed) * 100)
        : 0;

    // Current match active missions (if opened during a match)
    let currentMatchHtml = '';
    const snap = this.latestSnap;
    if (
      snap &&
      (snap.screen === 'playing' || snap.screen === 'gameover') &&
      snap.missionsEnabled &&
      snap.matchMissions.length > 0
    ) {
      const targetPlayer =
        snap.mode === 'vs_ai'
          ? snap.players[0]
          : snap.players[snap.activePlayer] ?? snap.players[0];
      const doneSet = new Set(targetPlayer.completedMissionIds);
      currentMatchHtml = `
        <section class="album-section album-current-match-box">
          <div class="album-section-head">
            <h3>🔥 現在の対局内ミッション（${targetPlayer.icon} ${targetPlayer.name}）</h3>
            <span class="mission-summary-badge">ボーナス計 +${targetPlayer.missionBonusTotal}点</span>
          </div>
          <div class="album-active-match-grid">
            ${snap.matchMissions
              .map((m) => {
                const prog = Math.min(m.targetCount, targetPlayer.missionProgress[m.id] ?? 0);
                const done = doneSet.has(m.id);
                return `
                  <div class="album-active-mission-pill ${done ? 'is-done' : ''}">
                    <div class="album-am-top">
                      <strong>${m.icon} ${m.title}</strong>
                      <span>${done ? '達成 ✓' : `+${m.bonusPoints}点 (${prog}/${m.targetCount})`}</span>
                    </div>
                    <small>${m.description}</small>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>
      `;
    }

    const eraChipsHtml = ERA_ORDER.map((eraId) => {
      const era = ERAS[eraId];
      const cleared = stats.playedFigureEras.includes(eraId);
      return `<span class="era-check-chip ${cleared ? 'is-cleared' : ''}" style="--era-color:${era.color}">${
        cleared ? '✓ ' : ''
      }${era.shortName}</span>`;
    }).join('');

    const longTermListHtml = LONG_TERM_MISSIONS.map((def) => {
      const rawVal = getLongTermProgressValue(def.id, stats);
      const val = Math.min(def.target, rawVal);
      const pct = Math.round((val / Math.max(1, def.target)) * 100);
      const unlocked = this.missionStore.isUnlocked(def.id);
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
                    data-album-equip-title="${def.id}"
                  >${isEquipped ? '装備中 ✓' : '称号を飾る'}</button>
                `
                : '<span class="mission-locked-tag">挑戦中</span>'
            }
          </div>
        </div>
      `;
    }).join('');

    const matchCatalogHtml = MATCH_MISSION_TEMPLATES.map((m) => {
      const cnt = stats.completedMatchMissionCounts[m.id] ?? 0;
      const done = cnt > 0;
      return `
        <div class="album-match-mission-item ${done ? 'is-achieved' : 'is-unachieved'}">
          <div class="album-mm-head">
            <span class="mission-cat-tag cat-${m.category}">${m.categoryLabel}</span>
            <strong>${m.icon} ${m.title}</strong>
            ${
              done
                ? `<span class="album-achieved-pill">達成 ${cnt}回</span>`
                : '<span class="album-locked-pill">未達成</span>'
            }
          </div>
          <p class="album-mm-desc">${m.description}（+${m.bonusPoints}点）</p>
        </div>
      `;
    }).join('');

    return `
      ${currentMatchHtml}

      <div class="records-hero-grid album-records-hero">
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

      <div class="records-panel album-stats-panel">
        <div class="mission-stats-grid">
          <div class="mstat-box"><span>通算対戦数</span><strong>${stats.matchesPlayed}戦</strong></div>
          <div class="mstat-box"><span>勝利 / 勝率</span><strong>${stats.matchesWon}勝 (${winRate}%)</strong></div>
          <div class="mstat-box"><span>お題達成累計</span><strong>${stats.matchMissionsCompleted}回</strong></div>
          <div class="mstat-box"><span>ノーチェンジ</span><strong>${stats.noChangeBonusCount}回</strong></div>
        </div>
        <div class="records-diff-row">
          <span class="records-diff-label">AI強さ別 勝利数：</span>
          <span class="records-diff-pill">🌱 よわい ${stats.winsByDifficulty.easy}勝</span>
          <span class="records-diff-pill">🎓 普通 ${stats.winsByDifficulty.normal}勝</span>
          <span class="records-diff-pill">⚔️ 強い ${stats.winsByDifficulty.hard}勝</span>
        </div>
      </div>

      <section class="album-section">
        <div class="album-section-head">
          <h3>🏅 長期ミッション・実績（全${totalLongTerm}種）</h3>
          <span class="mission-summary-badge">達成 ${unlockedCount} / ${totalLongTerm}（${ltPct}%）</span>
        </div>
        <div class="mission-equipped-banner">
          <span>現在の称号：</span>
          <strong>${equippedLabel ? `【${equippedLabel}】` : '未獲得（実績を達成して称号を解放しよう！）'}</strong>
        </div>
        <div class="mission-card-list">
          ${longTermListHtml}
        </div>
      </section>

      <section class="album-section">
        <div class="album-section-head">
          <h3>🎯 対局内ミッション達成カタログ（全${MATCH_MISSION_TEMPLATES.length}種）</h3>
          <span class="mission-summary-badge">達成済み ${matchMissionAchievedCount} / ${MATCH_MISSION_TEMPLATES.length}種</span>
        </div>
        <p class="album-section-desc">毎試合ランダムに出題される特別お題の達成記録です。全制覇を目指そう！</p>
        <div class="album-match-mission-grid">
          ${matchCatalogHtml}
        </div>
      </section>
    `;
  }

  private bindEvents(): void {
    this.root.querySelectorAll<HTMLElement>('[data-album-action="close"]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.hide();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-album-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        const next = el.dataset.albumTab as AlbumTab | undefined;
        if (!next) return;
        if (next !== this.activeTab || this.focusedCardId !== null) {
          this.onSelectSfx();
          this.activeTab = next;
          this.focusedCardId = null;
          this.detailHistory = [];
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-album-era]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.eraFilter = (el.dataset.albumEra as EraId | 'all') ?? 'all';
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-album-kind]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.kindFilter = (el.dataset.albumKind as CardKindFilter) ?? 'all';
        if (this.kindFilter !== 'related') {
          this.categoryFilter = 'all';
        }
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-album-cat]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.categoryFilter = (el.dataset.albumCat as RelatedCategory | 'all') ?? 'all';
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-album-card-status]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.cardStatusFilter = (el.dataset.albumCardStatus as CardStatusFilter) ?? 'all';
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-album-conn-sec]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.connSectionFilter = (el.dataset.albumConnSec as ConnectionSectionFilter) ?? 'all';
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-album-conn-status]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.connStatusFilter = (el.dataset.albumConnStatus as ConnectionStatusFilter) ?? 'all';
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-album-open-card]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.albumOpenCard;
        if (!id || !CARD_BY_ID[id]) return;
        this.onSelectSfx();
        this.focusedCardId = id;
        this.detailHistory = [id];
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-jump-card]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.jumpCard;
        if (!id || !CARD_BY_ID[id]) return;
        this.onSelectSfx();
        if (this.focusedCardId !== id) {
          this.detailHistory = [...this.detailHistory.slice(-9), id];
          this.focusedCardId = id;
        }
        this.render();
      });
    });

    this.root.querySelector('[data-album-action="back-to-list"]')?.addEventListener('click', () => {
      this.onSelectSfx();
      this.focusedCardId = null;
      this.detailHistory = [];
      this.render();
    });

    this.root.querySelector('[data-album-action="detail-prev"]')?.addEventListener('click', () => {
      if (this.detailHistory.length > 1) {
        this.onSelectSfx();
        this.detailHistory.pop();
        this.focusedCardId = this.detailHistory[this.detailHistory.length - 1] ?? null;
        this.render();
      }
    });

    this.root.querySelectorAll<HTMLElement>('[data-album-equip-title]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.albumEquipTitle;
        if (!id) return;
        this.onSelectSfx();
        this.missionStore.equipTitle(id);
        this.render();
        this.onTitleChange?.();
      });
    });
  }
}
