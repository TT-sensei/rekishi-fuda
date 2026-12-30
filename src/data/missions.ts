import { loadState, saveState } from '../storage';
import {
  CardDef,
  EraId,
  LongTermMissionDef,
  MatchMissionInstance,
  MissionSaveData,
  MissionStats,
  PlayableYaku,
} from '../types';
import { CARD_BY_ID } from './cards';
import { HISTORICAL_THEMES } from './themes';
import { getCardAttribute } from './yaku';

const MISSION_STORAGE_KEY = 'rekishi_fuda_missions_v1';

export interface YakuPlayContext {
  yaku: PlayableYaku;
  cards: CardDef[];
  noChangeBonus: number;
  round: number;
}

export interface MatchMissionTemplate extends MatchMissionInstance {
  /** Returns progress delta (0 or 1+) for a single yaku play. */
  checkProgress: (ctx: YakuPlayContext) => number;
}

const ALL_ERAS: EraId[] = [
  'ancient',
  'nara_heian',
  'kamakura_muromachi',
  'sengoku_edo',
  'meiji',
];

function hasEraThemeConnection(ctx: YakuPlayContext, eraId: EraId): boolean {
  if (!ctx.yaku.hasThemeYaku) return false;
  return ctx.yaku.yakus.some((item) => {
    if (item.kind !== 'theme') return false;
    return item.cardIds.some((id) => CARD_BY_ID[id]?.era === eraId);
  });
}

function hasCardInPlay(ctx: YakuPlayContext, cardId: string): boolean {
  return ctx.cards.some((c) => c.id === cardId);
}

/**
 * 対局内ミッション（毎試合ランダムで3つ選出される特別お題）のテンプレート群。
 * カテゴリ別に整理し、1試合でバランスよく3カテゴリから選ばれるようにしている。
 */
export const MATCH_MISSION_TEMPLATES: MatchMissionTemplate[] = [
  // =========================================================
  // カテゴリ1: 時代・歴史テーマ系 (era_theme)
  // =========================================================
  {
    id: 'mm_era_nara_heian_conn',
    title: '奈良・平安の縁',
    description: '奈良・平安の札を含む「歴史のつながり」役を1回出す',
    category: 'era_theme',
    categoryLabel: '時代・テーマ',
    bonusPoints: 20,
    targetCount: 1,
    icon: '🏯',
    hintEraId: 'nara_heian',
    checkProgress: (ctx) => (hasEraThemeConnection(ctx, 'nara_heian') ? 1 : 0),
  },
  {
    id: 'mm_era_kamakura_conn',
    title: '武士の世の縁',
    description: '鎌倉・室町の札を含む「歴史のつながり」役を1回出す',
    category: 'era_theme',
    categoryLabel: '時代・テーマ',
    bonusPoints: 20,
    targetCount: 1,
    icon: '⚔️',
    hintEraId: 'kamakura_muromachi',
    checkProgress: (ctx) => (hasEraThemeConnection(ctx, 'kamakura_muromachi') ? 1 : 0),
  },
  {
    id: 'mm_era_sengoku_edo_conn',
    title: '戦国・江戸の縁',
    description: '戦国・江戸の札を含む「歴史のつながり」役を1回出す',
    category: 'era_theme',
    categoryLabel: '時代・テーマ',
    bonusPoints: 20,
    targetCount: 1,
    icon: '🏰',
    hintEraId: 'sengoku_edo',
    checkProgress: (ctx) => (hasEraThemeConnection(ctx, 'sengoku_edo') ? 1 : 0),
  },
  {
    id: 'mm_era_meiji_conn',
    title: '維新・近代の縁',
    description: '開国・明治の札を含む「歴史のつながり」役を1回出す',
    category: 'era_theme',
    categoryLabel: '時代・テーマ',
    bonusPoints: 20,
    targetCount: 1,
    icon: '🚢',
    hintEraId: 'meiji',
    checkProgress: (ctx) => (hasEraThemeConnection(ctx, 'meiji') ? 1 : 0),
  },
  {
    id: 'mm_era_ancient_play',
    title: '古代のロマン',
    description: '古代（弥生〜飛鳥）の札を含む役を1回出す',
    category: 'era_theme',
    categoryLabel: '時代・テーマ',
    bonusPoints: 15,
    targetCount: 1,
    icon: '🏺',
    hintEraId: 'ancient',
    checkProgress: (ctx) => (ctx.cards.some((c) => c.era === 'ancient') ? 1 : 0),
  },
  {
    id: 'mm_theme_3cards',
    title: '歴史テーマ大連係',
    description: '同じ歴史テーマで3枚以上のつながり役を完成させる',
    category: 'era_theme',
    categoryLabel: '時代・テーマ',
    bonusPoints: 25,
    targetCount: 1,
    icon: '🔗',
    checkProgress: (ctx) => (ctx.yaku.maxThemeCount >= 3 ? 1 : 0),
  },
  {
    id: 'mm_direct_link',
    title: '史実の直接リンク',
    description: '直接かかわりのある組み合わせ（史実リンク）で役を出す',
    category: 'era_theme',
    categoryLabel: '時代・テーマ',
    bonusPoints: 20,
    targetCount: 1,
    icon: '✨',
    checkProgress: (ctx) => (ctx.yaku.directLinkCount >= 1 ? 1 : 0),
  },

  // =========================================================
  // カテゴリ2: 構成・戦術系 (structure)
  // =========================================================
  {
    id: 'mm_figures_3',
    title: '英傑たちの競演',
    description: '人物カードを3枚以上含めて役を出す',
    category: 'structure',
    categoryLabel: '構成・戦術',
    bonusPoints: 20,
    targetCount: 1,
    icon: '👥',
    checkProgress: (ctx) =>
      ctx.cards.filter((c) => c.kind === 'figure').length >= 3 ? 1 : 0,
  },
  {
    id: 'mm_theme_twice',
    title: '歴史の語り部',
    description: '1試合中に「歴史のつながり」役を2回成立させる',
    category: 'structure',
    categoryLabel: '構成・戦術',
    bonusPoints: 25,
    targetCount: 2,
    icon: '📜',
    checkProgress: (ctx) => (ctx.yaku.hasThemeYaku ? 1 : 0),
  },
  {
    id: 'mm_no_change',
    title: '不動の一手',
    description: '捨てないボーナス（ノーチェンジ）で役を1回出す',
    category: 'structure',
    categoryLabel: '構成・戦術',
    bonusPoints: 15,
    targetCount: 1,
    icon: '🎴',
    checkProgress: (ctx) => (ctx.noChangeBonus > 0 ? 1 : 0),
  },
  {
    id: 'mm_all_attributes',
    title: '人・政・文・戦の調和',
    description: '4つの属性すべてをそろえて役（オール属性）を出す',
    category: 'structure',
    categoryLabel: '構成・戦術',
    bonusPoints: 25,
    targetCount: 1,
    icon: '⚖️',
    checkProgress: (ctx) => {
      const attrs = new Set(ctx.cards.map((c) => getCardAttribute(c)));
      return attrs.size >= 4 ? 1 : 0;
    },
  },
  {
    id: 'mm_era_flow',
    title: '時代をつなぐ流れ',
    description: '連続する3時代をそろえる「時代の流れ」を1回成立させる',
    category: 'structure',
    categoryLabel: '構成・戦術',
    bonusPoints: 20,
    targetCount: 1,
    icon: '⏳',
    checkProgress: (ctx) =>
      ctx.yaku.yakus.some((y) => y.id === 'basic_era_flow') ? 1 : 0,
  },
  {
    id: 'mm_five_cards',
    title: '五札一体の大役',
    description: '札を5枚すべて使って役を成立させる',
    category: 'structure',
    categoryLabel: '構成・戦術',
    bonusPoints: 20,
    targetCount: 1,
    icon: '🌟',
    checkProgress: (ctx) => (ctx.cards.length >= 5 ? 1 : 0),
  },

  // =========================================================
  // カテゴリ3: 特定人物ピックアップ系 (figure)
  // =========================================================
  {
    id: 'mm_fig_nobunaga',
    title: '天下布武の覇気',
    description: '「織田信長」を含む役を1回出す',
    category: 'figure',
    categoryLabel: '人物お題',
    bonusPoints: 25,
    targetCount: 1,
    icon: '🔥',
    hintCardId: 'fig_nobunaga',
    hintEraId: 'sengoku_edo',
    checkProgress: (ctx) => (hasCardInPlay(ctx, 'fig_nobunaga') ? 1 : 0),
  },
  {
    id: 'mm_fig_murasaki',
    title: '平安文学の雅',
    description: '「紫式部」を含む役を1回出す',
    category: 'figure',
    categoryLabel: '人物お題',
    bonusPoints: 25,
    targetCount: 1,
    icon: '🌸',
    hintCardId: 'fig_murasaki',
    hintEraId: 'nara_heian',
    checkProgress: (ctx) => (hasCardInPlay(ctx, 'fig_murasaki') ? 1 : 0),
  },
  {
    id: 'mm_fig_ryoma',
    title: '夜明けの志士',
    description: '「坂本龍馬」を含む役を1回出す',
    category: 'figure',
    categoryLabel: '人物お題',
    bonusPoints: 30,
    targetCount: 1,
    icon: '🌊',
    hintCardId: 'fig_ryoma',
    hintEraId: 'meiji',
    checkProgress: (ctx) => (hasCardInPlay(ctx, 'fig_ryoma') ? 1 : 0),
  },
  {
    id: 'mm_fig_shotoku',
    title: '和を以て貴しとなす',
    description: '「聖徳太子」を含む役を1回出す',
    category: 'figure',
    categoryLabel: '人物お題',
    bonusPoints: 25,
    targetCount: 1,
    icon: '🏛️',
    hintCardId: 'fig_shotoku',
    hintEraId: 'ancient',
    checkProgress: (ctx) => (hasCardInPlay(ctx, 'fig_shotoku') ? 1 : 0),
  },
  {
    id: 'mm_fig_yoritomo',
    title: '鎌倉開府の将',
    description: '「源頼朝」を含む役を1回出す',
    category: 'figure',
    categoryLabel: '人物お題',
    bonusPoints: 25,
    targetCount: 1,
    icon: '🛡️',
    hintCardId: 'fig_yoritomo',
    hintEraId: 'kamakura_muromachi',
    checkProgress: (ctx) => (hasCardInPlay(ctx, 'fig_yoritomo') ? 1 : 0),
  },
  {
    id: 'mm_fig_ieyasu',
    title: '太平の礎',
    description: '「徳川家康」を含む役を1回出す',
    category: 'figure',
    categoryLabel: '人物お題',
    bonusPoints: 25,
    targetCount: 1,
    icon: '🏯',
    hintCardId: 'fig_ieyasu',
    hintEraId: 'sengoku_edo',
    checkProgress: (ctx) => (hasCardInPlay(ctx, 'fig_ieyasu') ? 1 : 0),
  },
  {
    id: 'mm_fig_himiko',
    title: '邪馬台国の女王',
    description: '「卑弥呼」を含む役を1回出す',
    category: 'figure',
    categoryLabel: '人物お題',
    bonusPoints: 25,
    targetCount: 1,
    icon: '🪞',
    hintCardId: 'fig_himiko',
    hintEraId: 'ancient',
    checkProgress: (ctx) => (hasCardInPlay(ctx, 'fig_himiko') ? 1 : 0),
  },
  {
    id: 'mm_fig_saigo',
    title: '敬天愛人の志',
    description: '「西郷隆盛」を含む役を1回出す',
    category: 'figure',
    categoryLabel: '人物お題',
    bonusPoints: 25,
    targetCount: 1,
    icon: '⭐',
    hintCardId: 'fig_saigo',
    hintEraId: 'meiji',
    checkProgress: (ctx) => (hasCardInPlay(ctx, 'fig_saigo') ? 1 : 0),
  },
];

export const MATCH_MISSION_BY_ID: Record<string, MatchMissionTemplate> = Object.fromEntries(
  MATCH_MISSION_TEMPLATES.map((m) => [m.id, m])
);

function pickRandomOne<T>(list: T[]): T | null {
  if (list.length === 0) return null;
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * 1試合につき3つのランダムなお題を選出する。
 * 「時代・テーマ系」「構成・戦術系」「人物お題系」から1つずつバランスよく選ぶ。
 */
export function selectMatchMissions(): MatchMissionInstance[] {
  const eraPool = MATCH_MISSION_TEMPLATES.filter((m) => m.category === 'era_theme');
  const structPool = MATCH_MISSION_TEMPLATES.filter((m) => m.category === 'structure');
  const figPool = MATCH_MISSION_TEMPLATES.filter((m) => m.category === 'figure');

  const picked: MatchMissionTemplate[] = [];
  const p1 = pickRandomOne(eraPool);
  const p2 = pickRandomOne(structPool);
  const p3 = pickRandomOne(figPool);
  if (p1) picked.push(p1);
  if (p2) picked.push(p2);
  if (p3) picked.push(p3);

  return picked.map(({ checkProgress: _ignore, ...inst }) => inst);
}

/**
 * 長期ミッション（全試合を通じたやり込み実績・称号）
 */
export const LONG_TERM_MISSIONS: LongTermMissionDef[] = [
  {
    id: 'lt_theme_10',
    title: '歴史の語り部',
    description: '累計10回「歴史のつながり」役を成立させる',
    rewardTitle: '歴史の語り部',
    icon: '📜',
    target: 10,
    unit: '回',
  },
  {
    id: 'lt_all_eras',
    title: '五時代制覇',
    description: 'すべての時代（5時代）の人物カードで役を出す',
    rewardTitle: '五時代の証人',
    icon: '🕰️',
    target: 5,
    unit: '時代',
  },
  {
    id: 'lt_no_change_5',
    title: '不動の勝負師',
    description: '捨てないボーナス（ノーチェンジ）を累計5回獲得する',
    rewardTitle: '不動の勝負師',
    icon: '🎴',
    target: 5,
    unit: '回',
  },
  {
    id: 'lt_match_mission_5',
    title: 'お題の達人',
    description: '対局内ミッションを累計5回達成する',
    rewardTitle: 'お題の達人',
    icon: '🎯',
    target: 5,
    unit: '回',
  },
  {
    id: 'lt_direct_link_5',
    title: '史実の結び手',
    description: '直接リンク（史実の縁）を含む役を累計5回成立させる',
    rewardTitle: '史実の結び手',
    icon: '🔗',
    target: 5,
    unit: '回',
  },
  {
    id: 'lt_theme3_3',
    title: '大連係の策士',
    description: '同じ歴史テーマ3枚以上の役を累計3回成立させる',
    rewardTitle: '大連係の策士',
    icon: '✨',
    target: 3,
    unit: '回',
  },
  {
    id: 'lt_wins_3',
    title: '歴史札の覇者',
    description: '対局で累計3回優勝する',
    rewardTitle: '歴史札の覇者',
    icon: '🏆',
    target: 3,
    unit: '勝',
  },
  {
    id: 'lt_plays_5',
    title: '歴戦の歴史家',
    description: '対局を累計5回最後までプレイする',
    rewardTitle: '歴戦の歴史家',
    icon: '🎓',
    target: 5,
    unit: '戦',
  },
  {
    id: 'lt_match_mission_15',
    title: '歴史ミッション名匠',
    description: '対局内ミッションを累計15回達成する',
    rewardTitle: '歴史名匠',
    icon: '👑',
    target: 15,
    unit: '回',
  },
  {
    id: 'lt_theme_30',
    title: '時空の編纂者',
    description: '累計30回「歴史のつながり」役を成立させる',
    rewardTitle: '時空の編纂者',
    icon: '🌌',
    target: 30,
    unit: '回',
  },
];

export const LONG_TERM_MISSION_BY_ID: Record<string, LongTermMissionDef> = Object.fromEntries(
  LONG_TERM_MISSIONS.map((m) => [m.id, m])
);

const DEFAULT_STATS: MissionStats = {
  themeYakuCount: 0,
  playedFigureEras: [],
  noChangeBonusCount: 0,
  matchMissionsCompleted: 0,
  directLinkYakuCount: 0,
  theme3PlusCount: 0,
  matchesWon: 0,
  matchesLost: 0,
  matchesDrawn: 0,
  matchesPlayed: 0,
  highScore: 0,
  highScoreContext: '',
  bestSingleYakuPoints: 0,
  bestSingleYakuName: '',
  themeCounts: {},
  specialComboCounts: {},
  themeIdCounts: {},
  directLinkPairCounts: {},
  completedMatchMissionCounts: {},
  winsByDifficulty: {
    easy: 0,
    normal: 0,
    hard: 0,
  },
};

function createDefaultStats(): MissionStats {
  return {
    ...DEFAULT_STATS,
    playedFigureEras: [],
    themeCounts: {},
    specialComboCounts: {},
    themeIdCounts: {},
    directLinkPairCounts: {},
    completedMatchMissionCounts: {},
    winsByDifficulty: { easy: 0, normal: 0, hard: 0 },
  };
}

function sanitizeCountMap(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== 'object') return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof k === 'string' && Number.isFinite(v) && Number(v) > 0) {
      out[k] = Number(v);
    }
  }
  return out;
}

const DEFAULT_SAVE: MissionSaveData = {
  schemaVersion: 1,
  stats: createDefaultStats(),
  unlockedLongTermIds: [],
  equippedTitleId: null,
};

export function getLongTermProgressValue(id: string, stats: MissionStats): number {
  switch (id) {
    case 'lt_theme_10':
    case 'lt_theme_30':
      return stats.themeYakuCount;
    case 'lt_all_eras':
      return stats.playedFigureEras.length;
    case 'lt_no_change_5':
      return stats.noChangeBonusCount;
    case 'lt_match_mission_5':
    case 'lt_match_mission_15':
      return stats.matchMissionsCompleted;
    case 'lt_direct_link_5':
      return stats.directLinkYakuCount;
    case 'lt_theme3_3':
      return stats.theme3PlusCount;
    case 'lt_wins_3':
      return stats.matchesWon;
    case 'lt_plays_5':
      return stats.matchesPlayed;
    default:
      return 0;
  }
}

export class MissionStore {
  private data: MissionSaveData = {
    schemaVersion: 1,
    stats: createDefaultStats(),
    unlockedLongTermIds: [],
    equippedTitleId: null,
  };
  private hydrated = false;

  public async hydrate(): Promise<void> {
    if (this.hydrated) return;
    this.hydrated = true;
    try {
      const raw = await loadState<Partial<MissionSaveData>>(MISSION_STORAGE_KEY, DEFAULT_SAVE);
      if (raw && typeof raw === 'object') {
        const rs = (raw.stats && typeof raw.stats === 'object' ? raw.stats : {}) as Partial<MissionStats>;
        const eras = Array.isArray(rs.playedFigureEras)
          ? rs.playedFigureEras.filter((e): e is EraId => ALL_ERAS.includes(e as EraId))
          : [];
        const uniqueEras = Array.from(new Set(eras));
        const cleanThemeCounts = sanitizeCountMap(rs.themeCounts);
        const cleanSpecialComboCounts = sanitizeCountMap(rs.specialComboCounts);
        const cleanThemeIdCounts = sanitizeCountMap(rs.themeIdCounts);
        const cleanDirectLinkPairCounts = sanitizeCountMap(rs.directLinkPairCounts);
        const cleanMatchMissionCounts = sanitizeCountMap(rs.completedMatchMissionCounts);

        // Backfill themeIdCounts from legacy themeCounts (by name) if needed
        if (Object.keys(cleanThemeIdCounts).length === 0 && Object.keys(cleanThemeCounts).length > 0) {
          for (const theme of HISTORICAL_THEMES) {
            const cnt = cleanThemeCounts[theme.name];
            if (cnt && cnt > 0) {
              cleanThemeIdCounts[theme.id] = cnt;
            }
          }
        }

        const rawDiffWins =
          rs.winsByDifficulty && typeof rs.winsByDifficulty === 'object'
            ? rs.winsByDifficulty
            : { easy: 0, normal: 0, hard: 0 };

        this.data = {
          schemaVersion: 1,
          stats: {
            themeYakuCount: Number.isFinite(rs.themeYakuCount) ? Number(rs.themeYakuCount) : 0,
            playedFigureEras: uniqueEras,
            noChangeBonusCount: Number.isFinite(rs.noChangeBonusCount) ? Number(rs.noChangeBonusCount) : 0,
            matchMissionsCompleted: Number.isFinite(rs.matchMissionsCompleted)
              ? Number(rs.matchMissionsCompleted)
              : 0,
            directLinkYakuCount: Number.isFinite(rs.directLinkYakuCount)
              ? Number(rs.directLinkYakuCount)
              : 0,
            theme3PlusCount: Number.isFinite(rs.theme3PlusCount) ? Number(rs.theme3PlusCount) : 0,
            matchesWon: Number.isFinite(rs.matchesWon) ? Number(rs.matchesWon) : 0,
            matchesLost: Number.isFinite(rs.matchesLost) ? Number(rs.matchesLost) : 0,
            matchesDrawn: Number.isFinite(rs.matchesDrawn) ? Number(rs.matchesDrawn) : 0,
            matchesPlayed: Number.isFinite(rs.matchesPlayed) ? Number(rs.matchesPlayed) : 0,
            highScore: Number.isFinite(rs.highScore) ? Number(rs.highScore) : 0,
            highScoreContext: typeof rs.highScoreContext === 'string' ? rs.highScoreContext : '',
            bestSingleYakuPoints: Number.isFinite(rs.bestSingleYakuPoints)
              ? Number(rs.bestSingleYakuPoints)
              : 0,
            bestSingleYakuName:
              typeof rs.bestSingleYakuName === 'string' ? rs.bestSingleYakuName : '',
            themeCounts: cleanThemeCounts,
            specialComboCounts: cleanSpecialComboCounts,
            themeIdCounts: cleanThemeIdCounts,
            directLinkPairCounts: cleanDirectLinkPairCounts,
            completedMatchMissionCounts: cleanMatchMissionCounts,
            winsByDifficulty: {
              easy: Number.isFinite(rawDiffWins.easy) ? Number(rawDiffWins.easy) : 0,
              normal: Number.isFinite(rawDiffWins.normal) ? Number(rawDiffWins.normal) : 0,
              hard: Number.isFinite(rawDiffWins.hard) ? Number(rawDiffWins.hard) : 0,
            },
          },
          unlockedLongTermIds: Array.isArray(raw.unlockedLongTermIds)
            ? raw.unlockedLongTermIds.filter((id) => Boolean(LONG_TERM_MISSION_BY_ID[id]))
            : [],
          equippedTitleId:
            typeof raw.equippedTitleId === 'string' && LONG_TERM_MISSION_BY_ID[raw.equippedTitleId]
              ? raw.equippedTitleId
              : null,
        };
        this.evaluateUnlocks();
      }
    } catch {
      // Keep default in-memory state
    }
  }

  private persist(): void {
    void saveState<MissionSaveData>(MISSION_STORAGE_KEY, this.data);
  }

  private evaluateUnlocks(): string[] {
    const newlyUnlocked: string[] = [];
    for (const def of LONG_TERM_MISSIONS) {
      if (this.data.unlockedLongTermIds.includes(def.id)) continue;
      const val = getLongTermProgressValue(def.id, this.data.stats);
      if (val >= def.target) {
        this.data.unlockedLongTermIds.push(def.id);
        newlyUnlocked.push(def.id);
        if (!this.data.equippedTitleId) {
          this.data.equippedTitleId = def.id;
        }
      }
    }
    return newlyUnlocked;
  }

  public getStats(): MissionStats {
    return {
      ...this.data.stats,
      playedFigureEras: [...this.data.stats.playedFigureEras],
      themeCounts: { ...this.data.stats.themeCounts },
      specialComboCounts: { ...this.data.stats.specialComboCounts },
      themeIdCounts: { ...this.data.stats.themeIdCounts },
      directLinkPairCounts: { ...this.data.stats.directLinkPairCounts },
      completedMatchMissionCounts: { ...this.data.stats.completedMatchMissionCounts },
      winsByDifficulty: { ...this.data.stats.winsByDifficulty },
    };
  }

  public getUnlockedIds(): string[] {
    return [...this.data.unlockedLongTermIds];
  }

  public getUnlockedCount(): number {
    return this.data.unlockedLongTermIds.length;
  }

  public isUnlocked(id: string): boolean {
    return this.data.unlockedLongTermIds.includes(id);
  }

  public getEquippedTitleId(): string | null {
    return this.data.equippedTitleId;
  }

  public getEquippedTitleLabel(): string | null {
    if (!this.data.equippedTitleId) return null;
    return LONG_TERM_MISSION_BY_ID[this.data.equippedTitleId]?.rewardTitle ?? null;
  }

  public equipTitle(id: string | null): void {
    if (id !== null && !this.isUnlocked(id)) return;
    this.data.equippedTitleId = id;
    this.persist();
  }

  /**
   * 人間プレイヤーが役を成立させたときに累計実績・最大単発得点・歴史のつながり記録・お題達成を更新する。
   * 新規達成した長期ミッションID一覧を返す。
   */
  public recordHumanYakuPlay(
    ctx: YakuPlayContext,
    completedMatchMissionIds: string[] = [],
    scoredFinalPoints = 0
  ): string[] {
    if (ctx.yaku.hasThemeYaku) {
      this.data.stats.themeYakuCount += 1;
      for (const item of ctx.yaku.yakus) {
        if (item.kind === 'theme' && item.themeName) {
          this.data.stats.themeCounts[item.themeName] =
            (this.data.stats.themeCounts[item.themeName] ?? 0) + 1;
        }
        if (item.kind === 'theme' && item.themeId) {
          this.data.stats.themeIdCounts[item.themeId] =
            (this.data.stats.themeIdCounts[item.themeId] ?? 0) + 1;
        }
        if (item.isSpecialCombo && item.id.startsWith('combo_')) {
          const comboId = item.id.slice('combo_'.length);
          this.data.stats.specialComboCounts[comboId] =
            (this.data.stats.specialComboCounts[comboId] ?? 0) + 1;
        }
      }
    }
    if (ctx.yaku.maxThemeCount >= 3) {
      this.data.stats.theme3PlusCount += 1;
    }
    if (ctx.yaku.directLinkCount >= 1) {
      this.data.stats.directLinkYakuCount += 1;
      for (const [idA, idB] of ctx.yaku.directLinkPairs) {
        const pairKey = idA < idB ? `${idA}|${idB}` : `${idB}|${idA}`;
        this.data.stats.directLinkPairCounts[pairKey] =
          (this.data.stats.directLinkPairCounts[pairKey] ?? 0) + 1;
      }
    }
    if (ctx.noChangeBonus > 0) {
      this.data.stats.noChangeBonusCount += 1;
    }
    if (completedMatchMissionIds.length > 0) {
      this.data.stats.matchMissionsCompleted += completedMatchMissionIds.length;
      for (const mid of completedMatchMissionIds) {
        this.data.stats.completedMatchMissionCounts[mid] =
          (this.data.stats.completedMatchMissionCounts[mid] ?? 0) + 1;
      }
    }
    const effectivePts = scoredFinalPoints > 0 ? scoredFinalPoints : ctx.yaku.totalPoints;
    if (effectivePts > this.data.stats.bestSingleYakuPoints) {
      this.data.stats.bestSingleYakuPoints = effectivePts;
      this.data.stats.bestSingleYakuName = ctx.yaku.primaryName;
    }
    for (const c of ctx.cards) {
      if (c.kind === 'figure' && !this.data.stats.playedFigureEras.includes(c.era)) {
        this.data.stats.playedFigureEras.push(c.era);
      }
    }

    const newlyUnlocked = this.evaluateUnlocks();
    this.persist();
    return newlyUnlocked;
  }

  /**
   * 対局終了時にプレイ回数・勝敗・最高スコアを記録する。
   */
  public recordMatchFinish(params: {
    outcome: 'victory' | 'defeat' | 'draw';
    humanScore: number;
    contextLabel: string;
    aiDifficulty?: 'easy' | 'normal' | 'hard';
    isVsAi: boolean;
  }): { newlyUnlocked: string[]; isNewHighScore: boolean; previousHighScore: number } {
    const previousHighScore = this.data.stats.highScore;
    let isNewHighScore = false;

    this.data.stats.matchesPlayed += 1;
    if (params.outcome === 'victory') {
      this.data.stats.matchesWon += 1;
      if (params.isVsAi && params.aiDifficulty) {
        this.data.stats.winsByDifficulty[params.aiDifficulty] += 1;
      }
    } else if (params.outcome === 'draw') {
      this.data.stats.matchesDrawn += 1;
    } else {
      this.data.stats.matchesLost += 1;
    }

    if (params.humanScore > 0 && params.humanScore > previousHighScore) {
      this.data.stats.highScore = params.humanScore;
      this.data.stats.highScoreContext = params.contextLabel;
      isNewHighScore = true;
    }

    const newlyUnlocked = this.evaluateUnlocks();
    this.persist();
    return { newlyUnlocked, isNewHighScore, previousHighScore };
  }
}
