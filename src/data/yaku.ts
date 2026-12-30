import {
  CardAttribute,
  CardDef,
  EraId,
  MatchedYakuItem,
  PlayableYaku,
} from '../types';
import {
  areHistoricallyLinked,
  CARD_ATTRIBUTES,
  CARD_BY_ID,
  ERA_LIST,
  ERAS,
} from './cards';
import {
  areInSameSpecialCombo,
  CARD_THEMES_MAP,
  HISTORICAL_THEMES,
  SPECIAL_CONNECTION_COMBOS,
  THEME_BY_ID,
} from './themes';

export const THEME_YAKU_POINTS: Record<number, number> = {
  2: 12,
  3: 24,
  4: 40,
  5: 60,
};

export const DIRECT_LINK_PAIR_POINTS = 8;
export const DIRECT_LINK_STANDALONE_BASE = 10;

export function getCardAttribute(card: CardDef): CardAttribute {
  if (card.attribute) return card.attribute;
  return card.kind === 'figure' ? 'person' : 'culture';
}

/**
 * 選択された1〜5枚のカードから、基本の役と歴史テーマの役を判定する。
 * - 同じカードで同じ役を重複獲得しないように制御する。
 * - 歴史テーマの役では「テーマの共通性」と「直接的な歴史的関係」を区別して解説を生成する。
 */
export function evaluateSelectedYaku(
  items: Array<{ uid: string; cardId: string }>
): PlayableYaku | null {
  if (items.length < 1 || items.length > 5) return null;

  const cards = items
    .map((it) => CARD_BY_ID[it.cardId])
    .filter((c): c is CardDef => Boolean(c));
  if (cards.length !== items.length) return null;

  const yakus: MatchedYakuItem[] = [];

  // =========================================================
  // 1. 基本の役（属性系：トリオ / カルテット / フルハウス / オール属性）
  // =========================================================
  const byAttr = new Map<CardAttribute, CardDef[]>();
  for (const c of cards) {
    const attr = getCardAttribute(c);
    const list = byAttr.get(attr) ?? [];
    list.push(c);
    byAttr.set(attr, list);
  }

  const attrGroups = Array.from(byAttr.entries()).sort((a, b) => b[1].length - a[1].length);

  if (attrGroups.length >= 2 && attrGroups[0][1].length === 3 && attrGroups[1][1].length === 2) {
    // フルハウス：同じ属性3枚＋別属性2枚 = 12点（トリオとは重複させない）
    const [attr3, list3] = attrGroups[0];
    const [attr2, list2] = attrGroups[1];
    const a3 = CARD_ATTRIBUTES[attr3];
    const a2 = CARD_ATTRIBUTES[attr2];
    yakus.push({
      id: 'basic_full_house',
      kind: 'basic',
      kindLabel: '基本の役',
      name: 'フルハウス',
      points: 12,
      reason: `属性「${a3.shortLabel}（${a3.name}）」3枚と「${a2.shortLabel}（${a2.name}）」2枚の組み合わせ！`,
      cardIds: [...list3, ...list2].map((c) => c.id),
    });
  } else if (attrGroups.length >= 1 && attrGroups[0][1].length >= 4) {
    // カルテット：同じ属性4枚 = 9点（トリオとは重複させない）
    const [attr4, list4] = attrGroups[0];
    const a4 = CARD_ATTRIBUTES[attr4];
    yakus.push({
      id: 'basic_quartet',
      kind: 'basic',
      kindLabel: '基本の役',
      name: 'カルテット',
      points: 9,
      reason: `同じ属性「${a4.shortLabel}（${a4.name}）」が${list4.length}枚そろった！`,
      cardIds: list4.slice(0, 4).map((c) => c.id),
    });
  } else if (attrGroups.length >= 1 && attrGroups[0][1].length === 3) {
    // トリオ：同じ属性3枚 = 5点
    const [attr3, list3] = attrGroups[0];
    const a3 = CARD_ATTRIBUTES[attr3];
    yakus.push({
      id: 'basic_trio',
      kind: 'basic',
      kindLabel: '基本の役',
      name: 'トリオ',
      points: 5,
      reason: `同じ属性「${a3.shortLabel}（${a3.name}）」が3枚そろった！`,
      cardIds: list3.map((c) => c.id),
    });
  }

  // オール属性：4属性すべてを含む（人・政・文・戦）= 10点
  if (
    byAttr.has('person') &&
    byAttr.has('politics') &&
    byAttr.has('culture') &&
    byAttr.has('battle')
  ) {
    const picked = [
      byAttr.get('person')![0],
      byAttr.get('politics')![0],
      byAttr.get('culture')![0],
      byAttr.get('battle')![0],
    ];
    yakus.push({
      id: 'basic_all_attributes',
      kind: 'basic',
      kindLabel: '基本の役',
      name: 'オール属性',
      points: 10,
      reason: '4つの属性「人・政・文・戦」がすべてそろったバランスのよい組み合わせ！',
      cardIds: picked.map((c) => c.id),
    });
  }

  // =========================================================
  // 2. 基本の役（時代系：時代そろい / 時代の流れ）
  // =========================================================
  const byEra = new Map<EraId, CardDef[]>();
  for (const c of cards) {
    const list = byEra.get(c.era) ?? [];
    list.push(c);
    byEra.set(c.era, list);
  }

  const eraGroups = Array.from(byEra.entries()).sort((a, b) => b[1].length - a[1].length);
  if (eraGroups.length >= 1 && eraGroups[0][1].length >= 3) {
    const [eraId, list] = eraGroups[0];
    const eraInfo = ERAS[eraId];
    yakus.push({
      id: 'basic_same_era',
      kind: 'basic',
      kindLabel: '基本の役',
      name: '時代そろい',
      points: 6,
      reason: `同じ時代「${eraInfo.name}」の札が${list.length}枚そろった！`,
      cardIds: list.slice(0, 3).map((c) => c.id),
    });
  }

  // 時代の流れ：古い時代から順に連続する3時代がそろう = 8点
  const eraOrdersPresent = new Set(cards.map((c) => ERAS[c.era].order));
  for (let start = 0; start <= 2; start++) {
    if (
      eraOrdersPresent.has(start) &&
      eraOrdersPresent.has(start + 1) &&
      eraOrdersPresent.has(start + 2)
    ) {
      const e0 = ERA_LIST[start];
      const e1 = ERA_LIST[start + 1];
      const e2 = ERA_LIST[start + 2];
      const c0 = cards.find((c) => c.era === e0.id)!;
      const c1 = cards.find((c) => c.era === e1.id)!;
      const c2 = cards.find((c) => c.era === e2.id)!;
      yakus.push({
        id: 'basic_era_flow',
        kind: 'basic',
        kindLabel: '基本の役',
        name: '時代の流れ',
        points: 8,
        reason: `古い時代から順に「${e0.shortName} → ${e1.shortName} → ${e2.shortName}」の3時代がつながった！`,
        cardIds: [c0.id, c1.id, c2.id],
      });
      break;
    }
  }

  // =========================================================
  // 3. 歴史テーマの役（歴史のつながり2〜5）
  //    同じカードで重複獲得しないよう、枚数の多いテーマから排他的に採用する
  // =========================================================
  interface ThemeCandidate {
    themeId: string;
    matchedCards: CardDef[];
    points: number;
    themeSize: number;
  }

  const themeCandidates: ThemeCandidate[] = [];
  for (const theme of HISTORICAL_THEMES) {
    const matched = cards.filter((c) => (CARD_THEMES_MAP[c.id] ?? []).includes(theme.id));
    if (matched.length >= 2) {
      const clampedCount = Math.min(5, matched.length);
      themeCandidates.push({
        themeId: theme.id,
        matchedCards: matched,
        points: THEME_YAKU_POINTS[clampedCount] ?? 5,
        themeSize: theme.cardIds.length,
      });
    }
  }

  // 高得点・多い枚数・具体的なテーマ（カード数が少ないテーマ）を優先
  themeCandidates.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.matchedCards.length !== a.matchedCards.length) {
      return b.matchedCards.length - a.matchedCards.length;
    }
    return a.themeSize - b.themeSize;
  });

  const usedCardIdsInThemes = new Set<string>();
  for (const cand of themeCandidates) {
    // すでに別の歴史テーマ役で使われたカードとは重複させない
    const available = cand.matchedCards.filter((c) => !usedCardIdsInThemes.has(c.id));
    if (available.length < 2) continue;

    const count = Math.min(5, available.length);
    const pts = THEME_YAKU_POINTS[count] ?? 5;
    const theme = THEME_BY_ID[cand.themeId];
    for (const c of available) usedCardIdsInThemes.add(c.id);

    // テーマの共通性と「直接的な歴史的関係」を区別して解説を作成
    const directPairs: string[] = [];
    let totalPairs = 0;
    for (let i = 0; i < available.length; i++) {
      for (let j = i + 1; j < available.length; j++) {
        totalPairs++;
        if (areHistoricallyLinked(available[i].id, available[j].id)) {
          directPairs.push(`${available[i].name} ↔ ${available[j].name}`);
        }
      }
    }

    const directLinkNote =
      directPairs.length > 0
        ? `直接かかわりのある組み合わせ：${directPairs.slice(0, 3).join(' ／ ')}`
        : undefined;

    const causalityNote =
      directPairs.length === totalPairs && totalPairs > 0
        ? `共通テーマ「${theme.name}」にくわえ、歴史上でも直接かかわりの深い札どうしです。`
        : directPairs.length > 0
        ? `すべて共通テーマ「${theme.name}」の札です。直接かかわる札もふくまれますが、すべてが直接の原因と結果ではなく、同じ歴史の流れの中で生まれたつながりです。`
        : `共通テーマ「${theme.name}」にふくまれる札どうしです。直接の原因と結果ではなく、同じ時代や分野の歴史的な流れとして共通点があります。`;

    yakus.push({
      id: `theme_${theme.id}_${count}`,
      kind: 'theme',
      kindLabel: '歴史テーマの役',
      name: `歴史のつながり${count}`,
      points: pts,
      reason: `共通テーマ「${theme.name}」の札が${count}枚そろった！（${available.map((c) => c.name).join('・')}）`,
      cardIds: available.map((c) => c.id),
      themeId: theme.id,
      themeName: theme.name,
      themeDescription: theme.description,
      directLinkNote,
      causalityNote,
    });
  }

  // =========================================================
  // 4. 直接的な歴史的関係（史実の直接リンク）ボーナス
  //    人物×ゆかりの出来事・建造物・作品、または直接かかわりのある札どうし
  // =========================================================
  const directLinkPairs: Array<[string, string]> = [];
  const directPairLabels: string[] = [];
  const directLinkedIds = new Set<string>();
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      if (areHistoricallyLinked(cards[i].id, cards[j].id)) {
        directLinkPairs.push([cards[i].id, cards[j].id]);
        directPairLabels.push(`${cards[i].name} ↔ ${cards[j].name}`);
        directLinkedIds.add(cards[i].id);
        directLinkedIds.add(cards[j].id);
      }
    }
  }

  const hasThemeBeforeDirect = yakus.some((y) => y.kind === 'theme');
  if (directLinkPairs.length > 0) {
    const cappedPairs = Math.min(4, directLinkPairs.length);
    const linkPoints = hasThemeBeforeDirect
      ? cappedPairs * DIRECT_LINK_PAIR_POINTS
      : DIRECT_LINK_STANDALONE_BASE + (cappedPairs - 1) * DIRECT_LINK_PAIR_POINTS;
    yakus.push({
      id: `direct_link_${cappedPairs}`,
      kind: 'theme',
      kindLabel: '直接のつながり',
      name: cappedPairs === 1 ? '史実の直接リンク' : `史実の直接リンク×${cappedPairs}`,
      points: linkPoints,
      reason: `歴史上で直接かかわりのある組み合わせが${directLinkPairs.length}組つながった！（${directPairLabels.slice(0, 3).join(' ／ ')}）`,
      cardIds: Array.from(directLinkedIds),
      directLinkNote: directPairLabels.slice(0, 4).join(' ／ '),
      causalityNote:
        '人物とゆかりの出来事・建造物・作品など、歴史上で直接むすびついた強い縁のボーナスです！',
    });
  }

  // =========================================================
  // 5. 専用つながりコンボ（時代や分野をこえる特別な歴史コンボ）
  //    同じカードで重複獲得しないよう、参加枚数の多いコンボから排他的に採用する
  // =========================================================
  interface ComboCandidate {
    combo: (typeof SPECIAL_CONNECTION_COMBOS)[number];
    matchedA: CardDef[];
    matchedB: CardDef[];
    allMatched: CardDef[];
  }

  const comboCandidates: ComboCandidate[] = [];
  for (const combo of SPECIAL_CONNECTION_COMBOS) {
    const matchedA = cards.filter((c) => combo.groupAIds.includes(c.id));
    const matchedB = cards.filter((c) => combo.groupBIds.includes(c.id));
    if (matchedA.length >= 1 && matchedB.length >= 1) {
      const seen = new Set<string>();
      const allMatched: CardDef[] = [];
      for (const c of [...matchedA, ...matchedB]) {
        if (!seen.has(c.id)) {
          seen.add(c.id);
          allMatched.push(c);
        }
      }
      if (allMatched.length >= 2) {
        comboCandidates.push({ combo, matchedA, matchedB, allMatched });
      }
    }
  }

  comboCandidates.sort((a, b) => {
    if (b.allMatched.length !== a.allMatched.length) {
      return b.allMatched.length - a.allMatched.length;
    }
    return b.combo.points - a.combo.points;
  });

  const usedCardIdsInCombos = new Set<string>();
  for (const cand of comboCandidates) {
    const availA = cand.matchedA.filter((c) => !usedCardIdsInCombos.has(c.id));
    const availB = cand.matchedB.filter((c) => !usedCardIdsInCombos.has(c.id));
    if (availA.length < 1 || availB.length < 1) continue;

    const seen = new Set<string>();
    const availAll: CardDef[] = [];
    for (const c of [...availA, ...availB]) {
      if (!seen.has(c.id)) {
        seen.add(c.id);
        availAll.push(c);
        usedCardIdsInCombos.add(c.id);
      }
    }
    if (availAll.length < 2) continue;

    const comboPts = cand.combo.points + (availAll.length >= 3 ? 4 : 0);
    yakus.push({
      id: `combo_${cand.combo.id}`,
      kind: 'theme',
      kindLabel: '専用つながり',
      name: cand.combo.name,
      points: comboPts,
      reason: `【${cand.combo.groupALabel}】${availA.map((c) => c.name).join('・')} × 【${cand.combo.groupBLabel}】${availB.map((c) => c.name).join('・')} の専用歴史コンボが成立！`,
      cardIds: availAll.map((c) => c.id),
      themeDescription: cand.combo.description,
      causalityNote: cand.combo.causalityNote,
      isSpecialCombo: true,
    });
  }

  if (yakus.length === 0) return null;

  // 専用つながり → 歴史テーマ → 直接リンク → 基本の役 の順、続いて得点の高い順に並べる
  yakus.sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === 'theme' ? -1 : 1;
    const rank = (y: MatchedYakuItem): number =>
      y.isSpecialCombo ? 3 : y.id.startsWith('theme_') ? 2 : y.id.startsWith('direct_link_') ? 1 : 0;
    const ra = rank(a);
    const rb = rank(b);
    if (ra !== rb) return rb - ra;
    return b.points - a.points;
  });

  const totalPoints = yakus.reduce((sum, y) => sum + y.points, 0);
  const connectionYakus = yakus.filter((y) => y.kind === 'theme');
  const pureThemeYakus = yakus.filter((y) => y.id.startsWith('theme_'));
  const specialComboYakus = yakus.filter((y) => Boolean(y.isSpecialCombo));
  const maxThemeCount = pureThemeYakus.reduce((m, y) => Math.max(m, y.cardIds.length), 0);

  const primary = yakus[0];
  const primaryLabel = primary.isSpecialCombo
    ? `専用コンボ「${primary.name}」`
    : primary.themeName
    ? `${primary.name}「${primary.themeName}」`
    : primary.name;
  const primaryName =
    yakus.length === 1 ? primaryLabel : `${primaryLabel} ほか${yakus.length - 1}役`;

  const hasBasicYaku = yakus.some((y) => y.kind === 'basic');
  const categoryLabel =
    specialComboYakus.length > 0 && hasBasicYaku
      ? '専用つながり＋基本コンボ'
      : specialComboYakus.length > 0
      ? '専用つながりコンボ'
      : connectionYakus.length > 0 && hasBasicYaku
      ? 'つながり＋基本コンボ'
      : directLinkPairs.length > 0 && pureThemeYakus.length > 0
      ? '歴史のつながり＋直接リンク'
      : directLinkPairs.length > 0
      ? '直接のつながり'
      : connectionYakus.length > 0
      ? '歴史テーマの役'
      : '基本の役';

  const summaryReason = yakus.map((y) => `【${y.name} +${y.points}点】${y.reason}`).join(' ');

  return {
    cardIds: cards.map((c) => c.id),
    uids: items.map((it) => it.uid),
    yakus,
    totalPoints,
    primaryName,
    categoryLabel,
    reason: summaryReason,
    hasThemeYaku: connectionYakus.length > 0,
    maxThemeCount,
    directLinkCount: directLinkPairs.length,
    directLinkPairs,
    specialComboCount: specialComboYakus.length,
    specialComboNames: specialComboYakus.map((y) => y.name),
  };
}

/**
 * 8枚の手札から出せる2〜5枚の役の候補をすべて探索し、得点の高い順に上位maxResults件を返す。
 * CPUもプレイヤーと同じこの評価ロジックを使用する。
 */
export function findBestPlayableYakus(
  hand: Array<{ uid: string; cardId: string }>,
  maxResults = 4
): PlayableYaku[] {
  const n = hand.length;
  if (n < 2) return [];

  const all: PlayableYaku[] = [];

  const choose = (start: number, targetLen: number, current: Array<{ uid: string; cardId: string }>) => {
    if (current.length === targetLen) {
      const evaluated = evaluateSelectedYaku(current);
      if (evaluated) all.push(evaluated);
      return;
    }
    const remainingNeeded = targetLen - current.length;
    for (let i = start; i <= n - remainingNeeded; i++) {
      current.push(hand[i]);
      choose(i + 1, targetLen, current);
      current.pop();
    }
  };

  for (let len = 2; len <= Math.min(5, n); len++) {
    choose(0, len, []);
  }

  all.sort((a, b) => {
    if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
    if (b.specialComboCount !== a.specialComboCount) return b.specialComboCount - a.specialComboCount;
    if (a.hasThemeYaku !== b.hasThemeYaku) return a.hasThemeYaku ? -1 : 1;
    if (b.directLinkCount !== a.directLinkCount) return b.directLinkCount - a.directLinkCount;
    if (b.maxThemeCount !== a.maxThemeCount) return b.maxThemeCount - a.maxThemeCount;
    if (a.cardIds.length !== b.cardIds.length) return a.cardIds.length - b.cardIds.length;
    return b.yakus.length - a.yakus.length;
  });

  // 同じ役構成＋同じ点数の重複候補を間引いて見やすいリストにする
  const picked: PlayableYaku[] = [];
  const seenSig = new Set<string>();
  for (const cand of all) {
    const sig = `${cand.yakus.map((y) => y.id).sort().join('+')}_${cand.totalPoints}`;
    if (seenSig.has(sig)) continue;
    seenSig.add(sig);
    picked.push(cand);
    if (picked.length >= maxResults) break;
  }

  return picked;
}

/**
 * 手札の中で、他の手札と「同じ歴史テーマ」「専用つながりコンボ」「直接のつながり」を持つカードのUID一覧を返す。
 */
export function getConnectedUids(hand: Array<{ uid: string; cardId: string }>): string[] {
  const connected = new Set<string>();
  for (let i = 0; i < hand.length; i++) {
    const themesA = CARD_THEMES_MAP[hand[i].cardId] ?? [];
    for (let j = i + 1; j < hand.length; j++) {
      const themesB = CARD_THEMES_MAP[hand[j].cardId] ?? [];
      const sharesTheme = themesA.some((t) => themesB.includes(t));
      if (
        sharesTheme ||
        areHistoricallyLinked(hand[i].cardId, hand[j].cardId) ||
        areInSameSpecialCombo(hand[i].cardId, hand[j].cardId)
      ) {
        connected.add(hand[i].uid);
        connected.add(hand[j].uid);
      }
    }
  }
  return Array.from(connected);
}
