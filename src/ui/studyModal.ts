import {
  areHistoricallyLinked,
  CARD_ATTRIBUTES,
  CARD_BY_ID,
  CARD_MASTER,
  CATEGORIES,
  CURRICULUM_TIERS,
  ERAS,
} from '../data/cards';
import { CollectionStore } from '../data/collectionStore';
import { FIGURE_STUDY_PROFILES, getRelatedStudyProfile } from '../data/studyData';
import { getCardSpecialCombos, getCardThemes, SPECIAL_CONNECTION_COMBOS } from '../data/themes';
import { getCardAttribute } from '../data/yaku';
import { CardDef, EraId, RelatedCategory } from '../types';

export type StudyModalTab = 'study' | 'collection' | 'explore';
type KindFilter = 'all' | 'elementary' | 'extension' | 'related';

export class StudyModalController {
  private root: HTMLElement;
  private collection: CollectionStore;
  private onSelectSfx: () => void;
  private open = false;
  private quickDetailMode = false;
  private activeTab: StudyModalTab = 'study';
  private eraFilter: EraId | 'all' = 'all';
  private kindFilter: KindFilter = 'all';
  private categoryFilter: RelatedCategory | 'all' = 'all';
  private focusedCardId: string | null = null;
  private detailHistory: string[] = [];
  private inHandCardIds: Set<string> = new Set();
  private exploreTrail: string[] = ['fig_yoritomo'];

  constructor(
    container: HTMLElement,
    collection: CollectionStore,
    onSelectSfx: () => void
  ) {
    this.root = container;
    this.collection = collection;
    this.onSelectSfx = onSelectSfx;
  }

  public isOpen(): boolean {
    return this.open;
  }

  public show(tab: StudyModalTab = 'study', focusCardId?: string, inHandCardIds: string[] = []): void {
    this.open = true;
    this.quickDetailMode = false;
    this.activeTab = tab;
    this.inHandCardIds = new Set(inHandCardIds);
    this.detailHistory = focusCardId && CARD_BY_ID[focusCardId] ? [focusCardId] : [];
    if (focusCardId && CARD_BY_ID[focusCardId]) {
      this.focusedCardId = focusCardId;
      if (tab === 'explore') {
        this.exploreTrail = [focusCardId];
      }
    } else if (tab === 'explore' && this.exploreTrail.length === 0) {
      this.exploreTrail = ['fig_yoritomo'];
    }
    this.render();
  }

  /**
   * Opens a clean, focused Card Detail & Connection modal directly from a card long-press / info button,
   * highlighting any connected cards currently in the player's hand.
   */
  public showCardDetail(cardId: string, inHandCardIds: string[] = []): void {
    if (!CARD_BY_ID[cardId]) return;
    this.open = true;
    this.quickDetailMode = true;
    this.activeTab = 'study';
    this.focusedCardId = cardId;
    this.detailHistory = [cardId];
    this.inHandCardIds = new Set(inHandCardIds);
    this.render();
  }

  public hide(): void {
    this.open = false;
    this.quickDetailMode = false;
    this.detailHistory = [];
    this.root.innerHTML = '';
    this.root.classList.remove('is-open');
  }

  public render(): void {
    if (!this.open) return;
    this.root.classList.add('is-open');

    if (this.quickDetailMode && this.focusedCardId && CARD_BY_ID[this.focusedCardId]) {
      const canGoBack = this.detailHistory.length > 1;
      const bodyHtml = this.renderDetailView(this.focusedCardId, false, true);
      this.root.innerHTML = `
        <div class="modal-backdrop" data-action="close-modal"></div>
        <div class="study-modal-panel is-quick-detail" role="dialog" aria-modal="true" aria-label="歴史札の解説・つながり">
          <div class="study-modal-header is-quick-header">
            <div class="quick-header-left">
              ${
                canGoBack
                  ? '<button class="btn-secondary-sm btn-quick-back" data-action="quick-detail-back">← 前の札</button>'
                  : ''
              }
              <span class="quick-header-title">📖 歴史札の解説・つながり</span>
            </div>
            <div class="quick-header-right">
              <button class="btn-secondary-sm" data-action="switch-to-codex">📚 図鑑で探す</button>
              <button class="btn-icon-close" data-action="close-modal" aria-label="閉じる">✕</button>
            </div>
          </div>
          <div class="study-modal-body">
            ${bodyHtml}
            <div class="quick-detail-footer">
              <button class="btn-primary-hero btn-quick-close" data-action="close-modal">ゲームにもどる</button>
            </div>
          </div>
        </div>
      `;
      this.bindEvents();
      return;
    }

    const total = CARD_MASTER.length;
    const obtained = this.collection.getCount();
    const pct = Math.round((obtained / total) * 100);

    let bodyHtml = '';
    if (this.focusedCardId && this.activeTab !== 'explore') {
      bodyHtml = this.renderDetailView(this.focusedCardId, true, false);
    } else if (this.activeTab === 'study') {
      bodyHtml = this.renderGridMode(false);
    } else if (this.activeTab === 'collection') {
      bodyHtml = `
        <div class="collection-progress-bar">
          <div class="collection-progress-text">
            <span>コレクション達成度</span>
            <strong>${obtained} / ${total}枚（${pct}%）</strong>
          </div>
          <div class="collection-track">
            <div class="collection-fill" style="width:${pct}%"></div>
          </div>
          <p class="collection-hint">対局で引いた札や手札にきた札が自動で図鑑に登録されます（未獲得はシルエット表示）。</p>
        </div>
        ${this.renderGridMode(true)}
      `;
    } else {
      bodyHtml = this.renderExploreMode();
    }

    this.root.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal"></div>
      <div class="study-modal-panel" role="dialog" aria-modal="true" aria-label="歴史札 学習・収集モード">
        <div class="study-modal-header">
          <div class="study-tabs" role="tablist">
            <button class="study-tab ${this.activeTab === 'study' ? 'is-active' : ''}" data-tab="study">📖 学習モード</button>
            <button class="study-tab ${this.activeTab === 'collection' ? 'is-active' : ''}" data-tab="collection">🏆 コレクション図鑑</button>
            <button class="study-tab ${this.activeTab === 'explore' ? 'is-active' : ''}" data-tab="explore">🔗 つながり発見</button>
          </div>
          <button class="btn-icon-close" data-action="close-modal" aria-label="閉じる">✕</button>
        </div>
        <div class="study-modal-body">
          ${bodyHtml}
        </div>
      </div>
    `;

    this.bindEvents();
  }

  private renderGridMode(silhouetteUnobtained: boolean): string {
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
      if (this.kindFilter === 'elementary' && (c.kind !== 'figure' || c.curriculumTier !== 'elementary')) {
        return false;
      }
      if (this.kindFilter === 'extension' && (c.kind !== 'figure' || c.curriculumTier !== 'extension')) {
        return false;
      }
      if (this.kindFilter === 'related') {
        if (c.kind !== 'related') return false;
        if (this.categoryFilter !== 'all' && c.category !== this.categoryFilter) return false;
      }
      return true;
    });

    const cardsHtml = filtered
      .map((c) => {
        const discovered = !silhouetteUnobtained || this.collection.isDiscovered(c.id);
        const era = ERAS[c.era];
        const cat = c.category ? CATEGORIES[c.category] : null;
        const attr = CARD_ATTRIBUTES[getCardAttribute(c)];
        const tier = c.curriculumTier ? CURRICULUM_TIERS[c.curriculumTier] : null;
        if (!discovered) {
          return `
            <div class="codex-tile is-silhouette" title="未獲得の札">
              <div class="codex-art-wrap">
                <img src="${c.imagePath}" alt="未獲得" loading="lazy" />
                <span class="silhouette-q">？</span>
              </div>
              <div class="codex-tile-name">？？？</div>
              <div class="codex-tile-meta">${era.shortName}・【${attr.shortLabel}】${tier ? tier.shortLabel : cat?.name ?? '歴史'}</div>
            </div>
          `;
        }
        return `
          <button class="codex-tile ${c.kind === 'figure' ? 'is-figure' : 'is-related'}" data-open-card="${c.id}">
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
      .join('');

    const elemCount = CARD_MASTER.filter((c) => c.kind === 'figure' && c.curriculumTier === 'elementary').length;
    const extCount = CARD_MASTER.filter((c) => c.kind === 'figure' && c.curriculumTier === 'extension').length;
    const relCount = CARD_MASTER.filter((c) => c.kind === 'related').length;

    const catBtnsHtml =
      this.kindFilter === 'related'
        ? `
          <div class="filter-row">
            <button class="filter-chip ${this.categoryFilter === 'all' ? 'is-active' : ''}" data-cat="all">全7分類 (${relCount})</button>
            ${Object.values(CATEGORIES)
              .map(
                (cat) =>
                  `<button class="filter-chip ${this.categoryFilter === cat.id ? 'is-active' : ''}" data-cat="${cat.id}">${cat.icon} ${cat.name}</button>`
              )
              .join('')}
          </div>
        `
        : '';

    return `
      <div class="study-filters">
        <div class="filter-row">
          ${eraBtns
            .map(
              (b) =>
                `<button class="filter-chip ${this.eraFilter === b.id ? 'is-active' : ''}" data-era="${b.id}">${b.label}</button>`
            )
            .join('')}
        </div>
        <div class="filter-row">
          <button class="filter-chip ${this.kindFilter === 'all' ? 'is-active' : ''}" data-kind="all">すべて (${CARD_MASTER.length})</button>
          <button class="filter-chip ${this.kindFilter === 'elementary' ? 'is-active' : ''}" data-kind="elementary">小学校必須 (${elemCount})</button>
          <button class="filter-chip ${this.kindFilter === 'extension' ? 'is-active' : ''}" data-kind="extension">発展・教科書 (${extCount})</button>
          <button class="filter-chip ${this.kindFilter === 'related' ? 'is-active' : ''}" data-kind="related">関連札 (${relCount})</button>
        </div>
        ${catBtnsHtml}
      </div>
      <div class="codex-grid">${cardsHtml}</div>
    `;
  }

  /**
   * 統一カード詳細レイアウト：
   * 上部＝正方形のイラストカード、下部＝構造化された学習解説エリア
   */
  public renderDetailView(cardId: string, showBackButton: boolean, isQuickDetail = false): string {
    const card = CARD_BY_ID[cardId];
    if (!card) return '';

    const era = ERAS[card.era];
    const cat = card.category ? CATEGORIES[card.category] : null;
    const attr = CARD_ATTRIBUTES[getCardAttribute(card)];
    const themes = getCardThemes(card.id);
    const combos = getCardSpecialCombos(card.id);
    const isFig = card.kind === 'figure';
    const isThisCardInHand = this.inHandCardIds.has(card.id);

    // Collect ALL bidirectionally linked cards (figure <-> figure and figure <-> related)
    const directLinkedCards: CardDef[] = CARD_MASTER.filter(
      (c) => c.id !== card.id && areHistoricallyLinked(card.id, c.id)
    ).sort((a, b) => {
      const aIn = this.inHandCardIds.has(a.id) ? 0 : 1;
      const bIn = this.inHandCardIds.has(b.id) ? 0 : 1;
      if (aIn !== bIn) return aIn - bIn;
      const aKind = a.kind === 'figure' ? 0 : 1;
      const bKind = b.kind === 'figure' ? 0 : 1;
      if (aKind !== bKind) return aKind - bKind;
      return (ERAS[a.era]?.order ?? 9) - (ERAS[b.era]?.order ?? 9);
    });

    // Compute all cards currently in the player's hand that connect with this card
    const inHandConnections: Array<{ card: CardDef; reasons: string[] }> = [];
    if (this.inHandCardIds.size > 0) {
      const seenHandIds = new Set<string>();
      for (const hid of this.inHandCardIds) {
        if (hid === card.id || seenHandIds.has(hid)) continue;
        seenHandIds.add(hid);
        const hc = CARD_BY_ID[hid];
        if (!hc) continue;
        const reasons: string[] = [];
        if (areHistoricallyLinked(card.id, hid)) {
          reasons.push('史実リンク');
        }
        for (const cb of combos) {
          const inA = cb.groupAIds.includes(card.id) && cb.groupBIds.includes(hid);
          const inB = cb.groupBIds.includes(card.id) && cb.groupAIds.includes(hid);
          if (inA || inB) {
            reasons.push(`専用コンボ「${cb.name}」`);
          }
        }
        for (const t of themes) {
          if (t.cardIds.includes(hid)) {
            reasons.push(`テーマ「${t.name}」`);
          }
        }
        if (reasons.length > 0) {
          inHandConnections.push({ card: hc, reasons });
        }
      }
    }

    const inHandBannerHtml =
      inHandConnections.length > 0
        ? `
        <div class="detail-section in-hand-connections-box">
          <div class="detail-label in-hand-banner-title">✨ いまの手札につながる札が ${inHandConnections.length}枚 あります！</div>
          <div class="linked-chip-grid">
            ${inHandConnections
              .map(
                ({ card: hc, reasons }) => `
              <button class="linked-card-chip is-in-hand" data-jump-card="${hc.id}">
                <img src="${hc.imagePath}" alt="${hc.name}" />
                <div class="linked-chip-body">
                  <div class="linked-chip-name-row">
                    <span>${hc.name}</span>
                    <span class="in-hand-pill">手札</span>
                  </div>
                  <small class="linked-chip-reason">${reasons[0]}</small>
                </div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `
        : '';

    const formatComboGroupNames = (ids: string[]): string =>
      ids
        .map((id) => {
          const c = CARD_BY_ID[id];
          if (!c) return '';
          if (id === card.id) return `<strong class="combo-self-name">${c.name}</strong>`;
          if (this.inHandCardIds.has(id)) {
            return `<span class="combo-in-hand-name">${c.name}<em class="combo-in-hand-tag">手札</em></span>`;
          }
          return c.name;
        })
        .filter(Boolean)
        .join('・');

    const combosSectionHtml =
      combos.length > 0
        ? `
        <div class="detail-section">
          <div class="detail-label">✨ 専用つながりコンボ（両グループから1枚ずつそろえると特別ボーナス！）</div>
          <div class="detail-combo-list">
            ${combos
              .map((cb) => {
                const namesA = formatComboGroupNames(cb.groupAIds);
                const namesB = formatComboGroupNames(cb.groupBIds);
                return `
                  <div class="detail-combo-pill">
                    <div class="detail-combo-head">
                      <strong>✨ ${cb.name}</strong>
                      <span class="detail-combo-pts">+${cb.points}点〜</span>
                    </div>
                    <div class="detail-combo-pair">【${cb.groupALabel}】${namesA} × 【${cb.groupBLabel}】${namesB}</div>
                    <p class="detail-combo-desc">${cb.description}</p>
                    <p class="detail-combo-note">💡 ${cb.causalityNote}</p>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `
        : '';

    const themesSectionHtml =
      themes.length > 0
        ? `
        <div class="detail-section">
          <div class="detail-label">歴史テーマ（同じテーマの札を集めると「歴史のつながり」役！）</div>
          <div class="detail-theme-list">
            ${themes
              .map((t) => {
                const peerCards = t.cardIds
                  .filter((id) => id !== card.id)
                  .map((id) => CARD_BY_ID[id])
                  .filter((c): c is CardDef => Boolean(c))
                  .sort((a, b) => {
                    const aIn = this.inHandCardIds.has(a.id) ? 0 : 1;
                    const bIn = this.inHandCardIds.has(b.id) ? 0 : 1;
                    if (aIn !== bIn) return aIn - bIn;
                    return (ERAS[a.era]?.order ?? 9) - (ERAS[b.era]?.order ?? 9);
                  });
                const peerChipsHtml =
                  peerCards.length > 0
                    ? `
                    <div class="detail-theme-peers">
                      ${peerCards
                        .map((pc) => {
                          const inHand = this.inHandCardIds.has(pc.id);
                          return `
                            <button class="theme-peer-chip ${inHand ? 'is-in-hand' : ''}" data-jump-card="${pc.id}">
                              <span>${pc.name}</span>
                              ${inHand ? '<span class="in-hand-pill is-mini">手札</span>' : ''}
                            </button>
                          `;
                        })
                        .join('')}
                    </div>
                  `
                    : '';
                return `
                  <div class="detail-theme-pill">
                    <strong>${t.name}</strong>
                    <span>${t.description}</span>
                    ${peerChipsHtml}
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
        ${combosSectionHtml}
      `
        : combosSectionHtml;

    const renderDirectLinkChip = (lc: CardDef): string => {
      const inHand = this.inHandCardIds.has(lc.id);
      const lcEra = ERAS[lc.era];
      return `
        <button class="linked-card-chip ${lc.kind === 'figure' ? 'is-figure-chip' : ''} ${
          inHand ? 'is-in-hand' : ''
        }" data-jump-card="${lc.id}">
          <img src="${lc.imagePath}" alt="${lc.name}" />
          <div class="linked-chip-body">
            <div class="linked-chip-name-row">
              <span>${lc.name}</span>
              ${inHand ? '<span class="in-hand-pill">手札</span>' : ''}
            </div>
            <small class="linked-chip-meta">${lcEra.shortName}・${lc.kind === 'figure' ? '人物' : CATEGORIES[lc.category!]?.name ?? '関連'}</small>
          </div>
        </button>
      `;
    };

    let structuredBody = '';
    if (isFig) {
      const profile = FIGURE_STUDY_PROFILES[card.id];
      const tier = card.curriculumTier ? CURRICULUM_TIERS[card.curriculumTier] : null;
      structuredBody = `
        <div class="detail-title-row">
          <div>
            <div class="detail-reading">${card.reading}</div>
            <h2 class="detail-name">${card.name}${isThisCardInHand && isQuickDetail ? ' <span class="in-hand-pill is-title-pill">手札</span>' : ''}</h2>
          </div>
          <div class="detail-badge-group">
            <span class="detail-attr-badge attr-${attr.id}">属性：${attr.shortLabel}（${attr.name}）</span>
            ${
              tier
                ? `<span class="detail-tier-badge" style="background:${tier.bg};color:${tier.color}">${tier.label}</span>`
                : ''
            }
            <span class="detail-era-badge" style="background:${era.badgeBg}">${profile?.eraDetail ?? era.name}</span>
          </div>
        </div>

        ${inHandBannerHtml}

        <div class="detail-section">
          <div class="detail-label">活躍した時代</div>
          <p class="detail-text">${profile?.eraDetail ?? era.name}（${era.name}）</p>
        </div>

        <div class="detail-section">
          <div class="detail-label">どんな人？</div>
          <p class="detail-text">${profile ? profile.whoIsIt : card.description}</p>
        </div>

        <div class="detail-section">
          <div class="detail-label">主な功績・できごと</div>
          <ul class="detail-list">
            ${(profile?.achievements ?? [card.learningAxis]).map((a) => `<li>${a}</li>`).join('')}
          </ul>
        </div>

        ${themesSectionHtml}

        ${
          profile?.historyPoint
            ? `
        <div class="detail-section detail-point-box">
          <div class="detail-label">歴史のポイント</div>
          <p class="detail-text">${profile.historyPoint}</p>
        </div>`
            : ''
        }

        <div class="detail-section">
          <div class="detail-label">直接かかわりのある関連カード・人物（タップで詳細）</div>
          <div class="linked-chip-grid">
            ${directLinkedCards.map(renderDirectLinkChip).join('')}
          </div>
        </div>

        <div class="detail-remember-box">
          <span class="remember-tag">覚えよう！</span>
          <p>${profile ? profile.rememberLine : card.learningAxis}</p>
        </div>
      `;
    } else {
      const relProfile = getRelatedStudyProfile(card.id);
      structuredBody = `
        <div class="detail-title-row">
          <div>
            <div class="detail-reading">${card.reading}</div>
            <h2 class="detail-name">${card.name}${isThisCardInHand && isQuickDetail ? ' <span class="in-hand-pill is-title-pill">手札</span>' : ''}</h2>
          </div>
          <div class="detail-badge-group">
            <span class="detail-era-badge" style="background:${era.badgeBg}">${era.name}</span>
            <span class="detail-attr-badge attr-${attr.id}">属性：${attr.shortLabel}（${attr.name}）</span>
            ${cat ? `<span class="detail-cat-badge" style="background:${cat.color}">${cat.icon} ${cat.name}</span>` : ''}
          </div>
        </div>

        ${inHandBannerHtml}

        <div class="detail-section">
          <div class="detail-label">どんなもの？・歴史の解説</div>
          <p class="detail-text">${card.description}</p>
        </div>

        ${themesSectionHtml}

        <div class="detail-section">
          <div class="detail-label">直接かかわりのある人物・歴史カード（タップで詳細）</div>
          <div class="linked-chip-grid">
            ${directLinkedCards.map(renderDirectLinkChip).join('')}
          </div>
        </div>

        <div class="detail-remember-box">
          <span class="remember-tag">覚えよう！</span>
          <p>${relProfile.rememberLine}</p>
        </div>
      `;
    }

    return `
      <div class="unified-detail-sheet">
        ${
          showBackButton
            ? `<div class="detail-nav-bar">
                <button class="btn-secondary-sm" data-action="back-to-grid">← 一覧にもどる</button>
                <button class="btn-secondary-sm" data-action="open-in-explore" data-card-id="${card.id}">🔗 つながり発見でたどる</button>
              </div>`
            : ''
        }
        <div class="detail-top-card">
          <div class="sticker-card-large ${isFig ? 'is-figure' : 'is-related'}" style="--era-color:${era.color};--era-accent:${era.accent}">
            <div class="sticker-top-bar">
              <span class="sticker-title">${card.name}</span>
            </div>
            <div class="sticker-art-box">
              <img src="${card.imagePath}" alt="${card.name}" />
              <div class="${isFig ? 'holo-sheen' : 'subtle-sheen'}"></div>
              <span class="attr-badge attr-${attr.id}" title="属性：${attr.name}">${attr.shortLabel}</span>
            </div>
            <div class="sticker-bottom-bar">
              <span>${era.shortName}</span>
              <span>${isFig ? '★ 人物札' : `${cat?.icon ?? ''} ${cat?.name ?? ''}`}</span>
            </div>
          </div>
        </div>
        <div class="detail-study-area">
          ${structuredBody}
        </div>
      </div>
    `;
  }

  private renderExploreMode(): string {
    const currentId = this.exploreTrail[this.exploreTrail.length - 1] ?? 'fig_shomu';
    const current = CARD_BY_ID[currentId] ?? CARD_MASTER[0];

    // Collect bidirectional historical connections!
    const neighbors = CARD_MASTER.filter(
      (c) =>
        c.id !== current.id &&
        (current.linkedIds.includes(c.id) || c.linkedIds.includes(current.id))
    );

    const trailHtml = this.exploreTrail
      .map((id, idx) => {
        const c = CARD_BY_ID[id];
        if (!c) return '';
        const isLast = idx === this.exploreTrail.length - 1;
        return `
          <button class="trail-crumb ${isLast ? 'is-current' : ''}" data-trail-idx="${idx}">
            ${c.name}
          </button>
          ${isLast ? '' : '<span class="trail-arrow">→</span>'}
        `;
      })
      .join('');

    // Quick start presets for famous historical chains
    const presets = [
      { id: 'fig_yoritomo', label: '源頼朝→鎌倉幕府→北条時宗→元寇' },
      { id: 'fig_shotoku', label: '聖徳太子→遣隋使→遣唐使' },
      { id: 'fig_shomu', label: '聖武天皇→東大寺→行基・運慶' },
      { id: 'fig_murasaki', label: '紫式部→源氏物語→本居宣長' },
      { id: 'fig_nobunaga', label: '織田信長→安土城→大阪城' },
      { id: 'fig_ino', label: '伊能忠敬→測量器具→蘭学' },
      { id: 'fig_saigo', label: '西郷隆盛→薩長同盟→木戸孝允' },
      { id: 'fig_mutsu', label: '陸奥宗光→条約改正→小村寿太郎' },
      { id: 'fig_genpaku', label: '杉田玄白→解体新書→野口英世' },
    ];

    const comboCatalogHtml = `
      <div class="explore-combos-box">
        <div class="detail-label">✨ 専用つながりコンボ一覧（全${SPECIAL_CONNECTION_COMBOS.length}種・札をタップで詳しく確認）</div>
        <div class="explore-combo-grid">
          ${SPECIAL_CONNECTION_COMBOS.map((cb) => {
            const sampleA = cb.groupAIds[0];
            const sampleB = cb.groupBIds[0];
            const cardA = CARD_BY_ID[sampleA];
            const cardB = CARD_BY_ID[sampleB];
            return `
              <div class="explore-combo-card">
                <div class="explore-combo-head">
                  <strong>${cb.name}</strong>
                  <span>${cb.eraHint}・+${cb.points}点〜</span>
                </div>
                <p class="explore-combo-desc">${cb.description}</p>
                <div class="explore-combo-actions">
                  ${
                    cardA
                      ? `<button class="filter-chip" data-explore-reset="${cardA.id}">${cb.groupALabel}：${cardA.name}</button>`
                      : ''
                  }
                  ${
                    cardB
                      ? `<button class="filter-chip" data-explore-reset="${cardB.id}">${cb.groupBLabel}：${cardB.name}</button>`
                      : ''
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    return `
      <div class="explore-mode-wrap">
        <div class="explore-presets">
          <span class="explore-preset-label">おすすめルート：</span>
          ${presets
            .map(
              (p) =>
                `<button class="filter-chip" data-explore-reset="${p.id}">${p.label}</button>`
            )
            .join('')}
        </div>

        <div class="explore-trail-bar">
          <span class="trail-title">たどった歴史の道：</span>
          <div class="trail-list">${trailHtml}</div>
        </div>

        <div class="explore-neighbors-box">
          <div class="detail-label">「${current.name}」と直接つながる歴史札をタップして進もう！</div>
          <div class="explore-neighbor-grid">
            ${neighbors
              .map((n) => {
                const era = ERAS[n.era];
                const cat = n.category ? CATEGORIES[n.category] : null;
                const tier = n.curriculumTier ? CURRICULUM_TIERS[n.curriculumTier] : null;
                return `
                  <button class="explore-node ${n.kind === 'figure' ? 'is-figure' : 'is-related'}" data-explore-step="${n.id}">
                    <img src="${n.imagePath}" alt="${n.name}" />
                    <div class="explore-node-info">
                      <strong>${n.name}</strong>
                      <span>${era.shortName}・${tier ? tier.shortLabel : cat?.name ?? '関連'}</span>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        ${this.renderDetailView(current.id, false)}

        ${comboCatalogHtml}
      </div>
    `;
  }

  private bindEvents(): void {
    this.root.querySelectorAll('[data-action="close-modal"]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.hide();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-tab]').forEach((el) => {
      el.addEventListener('click', () => {
        const tab = el.dataset.tab as StudyModalTab;
        if (tab) {
          this.onSelectSfx();
          this.activeTab = tab;
          this.focusedCardId = null;
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-era]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.eraFilter = (el.dataset.era as EraId | 'all') ?? 'all';
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-kind]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.kindFilter = (el.dataset.kind as KindFilter) ?? 'all';
        if (this.kindFilter !== 'related') {
          this.categoryFilter = 'all';
        }
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-cat]').forEach((el) => {
      el.addEventListener('click', () => {
        this.onSelectSfx();
        this.categoryFilter = (el.dataset.cat as RelatedCategory | 'all') ?? 'all';
        this.render();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-open-card]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.openCard;
        if (id) {
          this.onSelectSfx();
          this.focusedCardId = id;
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-jump-card]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.jumpCard;
        if (!id) return;
        this.onSelectSfx();
        if (this.activeTab === 'explore' && !this.quickDetailMode) {
          this.exploreTrail = [...this.exploreTrail.slice(-7), id];
        } else {
          if (this.quickDetailMode && this.focusedCardId !== id) {
            this.detailHistory = [...this.detailHistory.slice(-9), id];
          }
          this.focusedCardId = id;
        }
        this.render();
        const body = this.root.querySelector<HTMLElement>('.study-modal-body');
        if (body) body.scrollTop = 0;
      });
    });

    const quickBackBtn = this.root.querySelector('[data-action="quick-detail-back"]');
    quickBackBtn?.addEventListener('click', () => {
      if (this.detailHistory.length <= 1) return;
      this.onSelectSfx();
      this.detailHistory.pop();
      this.focusedCardId = this.detailHistory[this.detailHistory.length - 1] ?? null;
      this.render();
      const body = this.root.querySelector<HTMLElement>('.study-modal-body');
      if (body) body.scrollTop = 0;
    });

    const switchCodexBtn = this.root.querySelector('[data-action="switch-to-codex"]');
    switchCodexBtn?.addEventListener('click', () => {
      this.onSelectSfx();
      this.quickDetailMode = false;
      this.activeTab = 'study';
      this.render();
    });

    const backBtn = this.root.querySelector('[data-action="back-to-grid"]');
    backBtn?.addEventListener('click', () => {
      this.onSelectSfx();
      this.focusedCardId = null;
      this.render();
    });

    const openExploreBtn = this.root.querySelector<HTMLElement>('[data-action="open-in-explore"]');
    openExploreBtn?.addEventListener('click', () => {
      const cid = openExploreBtn.dataset.cardId;
      if (cid) {
        this.onSelectSfx();
        this.quickDetailMode = false;
        this.activeTab = 'explore';
        this.focusedCardId = null;
        this.exploreTrail = [cid];
        this.render();
      }
    });

    this.root.querySelectorAll<HTMLElement>('[data-explore-step]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.exploreStep;
        if (id) {
          this.onSelectSfx();
          this.exploreTrail = [...this.exploreTrail.slice(-7), id];
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-explore-reset]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.exploreReset;
        if (id) {
          this.onSelectSfx();
          this.exploreTrail = [id];
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-trail-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.trailIdx);
        if (!Number.isNaN(idx) && idx >= 0 && idx < this.exploreTrail.length) {
          this.onSelectSfx();
          this.exploreTrail = this.exploreTrail.slice(0, idx + 1);
          this.render();
        }
      });
    });
  }
}
