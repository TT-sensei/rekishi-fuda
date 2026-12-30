import EventEmitter from 'eventemitter3';
import { areHistoricallyLinked, CARD_BY_ID, CARD_MASTER } from '../data/cards';
import {
  MATCH_MISSION_BY_ID,
  MissionStore,
  selectMatchMissions,
  YakuPlayContext,
} from '../data/missions';
import { getCardChronologicalRank } from '../data/studyData';
import { areInSameSpecialCombo, CARD_THEMES_MAP } from '../data/themes';
import {
  evaluateSelectedYaku,
  findBestPlayableYakus,
  getCardAttribute,
  getConnectedUids,
} from '../data/yaku';
import {
  AiDifficulty,
  AiPersonality,
  CardDef,
  ConnectionEffectTier,
  DeckCardItem,
  GameMode,
  GameSnapshot,
  MatchConfig,
  MatchMissionInstance,
  MissionCompletionAward,
  PlayableYaku,
  PlayerCount,
  PlayerState,
  RoundCount,
  RoundSummaryPlayerRow,
  ScoredYakuRecord,
  ScreenState,
  ScrollEventPayload,
  TurnPhase,
} from '../types';

export interface EngineEvents {
  change: (snapshot: GameSnapshot) => void;
  sfx: (
    name:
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
      | 'turn'
  ) => void;
  burst: (kind: 'gold' | 'sakura' | 'connection' | 'grand_connection') => void;
}

const HAND_SIZE = 8;
const DEFAULT_MAX_ROUNDS: RoundCount = 5;
const DEFAULT_PLAYER_COUNT: PlayerCount = 2;
const DEFAULT_AI_DIFFICULTY: AiDifficulty = 'normal';
const MAX_EXCHANGE = 3;
const MAX_PLAY_CARDS = 5;
export const NO_CHANGE_BONUS_POINTS = 8;
export const FINAL_ROUND_MULTIPLIER = 2;

export const AI_DIFFICULTY_PROFILES: Record<
  AiDifficulty,
  {
    difficulty: AiDifficulty;
    label: string;
    shortDesc: string;
    name: string;
    icon: string;
    colorClass: 'p2';
    personality: AiPersonality;
    tagline: string;
  }
> = {
  easy: {
    difficulty: 'easy',
    label: 'よわい',
    shortDesc: '基本役中心・初心者向け',
    name: '見習いAI',
    icon: '🌱',
    colorClass: 'p2',
    personality: 'sakura',
    tagline: 'よわい・基本役中心',
  },
  normal: {
    difficulty: 'normal',
    label: '普通',
    shortDesc: 'ほどよい手応え',
    name: '歴史博士AI',
    icon: '🎓',
    colorClass: 'p2',
    personality: 'scholar',
    tagline: '普通・バランス型',
  },
  hard: {
    difficulty: 'hard',
    label: '強い',
    shortDesc: 'つながり＆大役ねらい',
    name: '軍師AI',
    icon: '⚔️',
    colorClass: 'p2',
    personality: 'musashi',
    tagline: '強い・大役ねらい',
  },
};

export const CPU_PROFILES: ReadonlyArray<{
  name: string;
  icon: string;
  colorClass: 'p2' | 'p3' | 'p4';
  personality: AiPersonality;
  tagline: string;
}> = [
  {
    name: '歴史博士AI',
    icon: '🎓',
    colorClass: 'p2',
    personality: 'scholar',
    tagline: 'つながり重視',
  },
  {
    name: 'さくらAI',
    icon: '🌸',
    colorClass: 'p3',
    personality: 'sakura',
    tagline: 'ノーチェンジ派',
  },
  {
    name: '武蔵AI',
    icon: '⚔️',
    colorClass: 'p4',
    personality: 'musashi',
    tagline: '大役ねらい',
  },
];

function normalizePlayerCount(value: number | undefined, mode: GameMode): PlayerCount {
  if (mode === 'vs_ai') return 2;
  if (value === 2 || value === 3 || value === 4) return value;
  return DEFAULT_PLAYER_COUNT;
}

function normalizeRoundCount(value: number | undefined): RoundCount {
  if (value === 3 || value === 5 || value === 7) return value;
  return DEFAULT_MAX_ROUNDS;
}

function normalizeAiDifficulty(value: string | undefined): AiDifficulty {
  if (value === 'easy' || value === 'normal' || value === 'hard') return value;
  return DEFAULT_AI_DIFFICULTY;
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export class HistoricalCardEngine extends EventEmitter<EngineEvents> {
  private screen: ScreenState = 'title';
  private mode: GameMode = 'vs_ai';
  private playerCount: PlayerCount = DEFAULT_PLAYER_COUNT;
  private maxRounds: RoundCount = DEFAULT_MAX_ROUNDS;
  private aiDifficulty: AiDifficulty = DEFAULT_AI_DIFFICULTY;
  private missionsEnabled = true;
  private matchMissions: MatchMissionInstance[] = [];
  private lastMissionAwards: MissionCompletionAward[] = [];
  private newlyUnlockedLongTermIds: string[] = [];
  private isNewHighScore = false;
  private previousHighScore = 0;
  private missionStore: MissionStore | null;
  private turnCount = 0;
  private activePlayer = 0;
  private phase: TurnPhase = 'exchange';
  private deck: DeckCardItem[] = [];
  private recyclePool: string[] = [];
  private reshuffleCount = 0;
  private players: PlayerState[];
  private selectedUids: string[] = [];
  private focusedUid: string | null = null;
  private lastDrawnUids: string[] = [];
  private lastRefillCount = 0;
  private noChangeBonusActive = false;
  private recentYakus: ScoredYakuRecord[] = [];
  private scrollEvent: ScrollEventPayload | null = null;
  private winnerIndex = -1;
  private winnerIndices: number[] = [];
  private lastSummarizedRound = 0;
  private uidCounter = 1;
  private aiTimer: number | null = null;
  private paused = false;

  constructor(missionStore?: MissionStore) {
    super();
    this.missionStore = missionStore ?? null;
    this.players = this.createFreshPlayers(this.mode, this.playerCount);
  }

  public getMatchConfig(): MatchConfig {
    return {
      mode: this.mode,
      playerCount: this.playerCount,
      maxRounds: this.maxRounds,
      aiDifficulty: this.aiDifficulty,
      missionsEnabled: this.missionsEnabled,
    };
  }

  public setMatchConfig(partial: Partial<MatchConfig>): void {
    const nextMode: GameMode = partial.mode ?? this.mode;
    const nextPlayerCount = normalizePlayerCount(
      partial.playerCount ?? this.playerCount,
      nextMode
    );
    const nextMaxRounds = normalizeRoundCount(partial.maxRounds ?? this.maxRounds);
    const nextAiDifficulty = normalizeAiDifficulty(partial.aiDifficulty ?? this.aiDifficulty);
    const nextMissionsEnabled =
      typeof partial.missionsEnabled === 'boolean'
        ? partial.missionsEnabled
        : this.missionsEnabled;

    this.mode = nextMode;
    this.playerCount = nextPlayerCount;
    this.maxRounds = nextMaxRounds;
    this.aiDifficulty = nextAiDifficulty;
    this.missionsEnabled = nextMissionsEnabled;

    if (this.screen === 'title') {
      this.players = this.createFreshPlayers(this.mode, this.playerCount);
      this.emitChange();
    }
  }

  private createFreshPlayers(mode: GameMode, count: PlayerCount): PlayerState[] {
    if (mode === 'local2p') {
      const localPresets: ReadonlyArray<{
        name: string;
        icon: string;
        colorClass: 'p1' | 'p2' | 'p3' | 'p4';
      }> = [
        { name: 'プレイヤー1', icon: '👤', colorClass: 'p1' },
        { name: 'プレイヤー2', icon: '👥', colorClass: 'p2' },
        { name: 'プレイヤー3', icon: '🌸', colorClass: 'p3' },
        { name: 'プレイヤー4', icon: '⚔️', colorClass: 'p4' },
      ];
      const clamped = Math.max(2, Math.min(4, count));
      return localPresets.slice(0, clamped).map((preset, idx) => ({
        id: idx,
        name: preset.name,
        icon: preset.icon,
        colorClass: preset.colorClass,
        isAi: false,
        score: 0,
        hand: [],
        discards: [],
        roundsCompleted: 0,
        yakuCount: 0,
        scoredYakus: [],
        missionBonusTotal: 0,
        completedMissionIds: [],
        missionProgress: {},
      }));
    }

    const list: PlayerState[] = [
      {
        id: 0,
        name: 'あなた',
        icon: '👤',
        colorClass: 'p1',
        isAi: false,
        score: 0,
        hand: [],
        discards: [],
        roundsCompleted: 0,
        yakuCount: 0,
        scoredYakus: [],
        missionBonusTotal: 0,
        completedMissionIds: [],
        missionProgress: {},
      },
    ];

    const aiCount = Math.max(1, Math.min(3, count - 1));
    if (aiCount === 1) {
      const diffProfile = AI_DIFFICULTY_PROFILES[this.aiDifficulty];
      list.push({
        id: 1,
        name: diffProfile.name,
        icon: diffProfile.icon,
        colorClass: diffProfile.colorClass,
        isAi: true,
        aiPersonality: diffProfile.personality,
        aiTagline: diffProfile.tagline,
        score: 0,
        hand: [],
        discards: [],
        roundsCompleted: 0,
        yakuCount: 0,
        scoredYakus: [],
        missionBonusTotal: 0,
        completedMissionIds: [],
        missionProgress: {},
      });
      return list;
    }

    for (let i = 0; i < aiCount; i++) {
      const profile = CPU_PROFILES[i];
      list.push({
        id: i + 1,
        name: profile.name,
        icon: profile.icon,
        colorClass: profile.colorClass,
        isAi: true,
        aiPersonality: profile.personality,
        aiTagline: profile.tagline,
        score: 0,
        hand: [],
        discards: [],
        roundsCompleted: 0,
        yakuCount: 0,
        scoredYakus: [],
        missionBonusTotal: 0,
        completedMissionIds: [],
        missionProgress: {},
      });
    }

    return list;
  }

  private nextUid(prefix: string): string {
    return `${prefix}_${this.uidCounter++}`;
  }

  private buildFullDeck(): DeckCardItem[] {
    return shuffle(CARD_MASTER).map((c) => ({
      type: 'card',
      cardId: c.id,
      uid: this.nextUid('c'),
    }));
  }

  private drawFromDeck(count: number): Array<{ uid: string; cardId: string }> {
    const drawn: Array<{ uid: string; cardId: string }> = [];
    for (let i = 0; i < count; i++) {
      if (this.deck.length === 0) {
        if (this.recyclePool.length > 0) {
          this.deck = shuffle(this.recyclePool).map((cardId) => ({
            type: 'card',
            cardId,
            uid: this.nextUid('c'),
          }));
          this.recyclePool = [];
          this.reshuffleCount += 1;
        } else {
          // Safety fallback: replenish a fresh shuffled deck if both deck & discard pool are empty
          this.deck = this.buildFullDeck();
          this.reshuffleCount += 1;
        }
      }
      const next = this.deck.pop();
      if (!next) break;
      drawn.push({ uid: next.uid, cardId: next.cardId });
    }
    return drawn;
  }

  /**
   * Keep unused cards in the player's hand and draw only the missing cards
   * needed to refill up to HAND_SIZE (8).
   */
  private refillHand(player: PlayerState): Array<{ uid: string; cardId: string }> {
    const missing = Math.max(0, HAND_SIZE - player.hand.length);
    const drawn = missing > 0 ? this.drawFromDeck(missing) : [];
    if (drawn.length > 0) {
      player.hand.push(...drawn);
    }
    this.sortHand(player);
    return drawn;
  }

  public startNewMatch(
    modeOrConfig?: GameMode | Partial<MatchConfig>,
    extraOptions?: Partial<MatchConfig>
  ): void {
    this.clearAiTimer();

    if (typeof modeOrConfig === 'string') {
      const nextMode = modeOrConfig;
      this.mode = nextMode;
      this.playerCount = normalizePlayerCount(
        extraOptions?.playerCount ?? this.playerCount,
        nextMode
      );
      this.maxRounds = normalizeRoundCount(extraOptions?.maxRounds ?? this.maxRounds);
      this.aiDifficulty = normalizeAiDifficulty(
        extraOptions?.aiDifficulty ?? this.aiDifficulty
      );
      if (typeof extraOptions?.missionsEnabled === 'boolean') {
        this.missionsEnabled = extraOptions.missionsEnabled;
      }
    } else if (modeOrConfig && typeof modeOrConfig === 'object') {
      const nextMode = modeOrConfig.mode ?? this.mode;
      this.mode = nextMode;
      this.playerCount = normalizePlayerCount(
        modeOrConfig.playerCount ?? this.playerCount,
        nextMode
      );
      this.maxRounds = normalizeRoundCount(modeOrConfig.maxRounds ?? this.maxRounds);
      this.aiDifficulty = normalizeAiDifficulty(
        modeOrConfig.aiDifficulty ?? this.aiDifficulty
      );
      if (typeof modeOrConfig.missionsEnabled === 'boolean') {
        this.missionsEnabled = modeOrConfig.missionsEnabled;
      }
    } else {
      this.playerCount = normalizePlayerCount(this.playerCount, this.mode);
      this.maxRounds = normalizeRoundCount(this.maxRounds);
    }

    this.screen = 'playing';
    this.winnerIndex = -1;
    this.winnerIndices = [];
    this.lastSummarizedRound = 0;
    this.players = this.createFreshPlayers(this.mode, this.playerCount);
    this.matchMissions = this.missionsEnabled ? selectMatchMissions() : [];
    this.lastMissionAwards = [];
    this.newlyUnlockedLongTermIds = [];
    this.isNewHighScore = false;
    this.previousHighScore = 0;
    this.recentYakus = [];
    this.recyclePool = [];
    this.reshuffleCount = 0;
    this.deck = this.buildFullDeck();
    this.turnCount = 1;
    this.activePlayer = 0;
    this.phase = 'exchange';
    this.selectedUids = [];
    this.lastDrawnUids = [];
    this.lastRefillCount = 0;
    this.noChangeBonusActive = false;
    this.scrollEvent = null;

    // Round 1: Deal initial 8 cards to all participating players from the deck
    for (const p of this.players) {
      this.refillHand(p);
    }
    this.focusedUid = this.players[0].hand[0]?.uid ?? null;

    this.emit('sfx', 'turn');
    this.emitChange();
    this.maybeScheduleAi();
  }

  public returnToTitle(): void {
    this.clearAiTimer();
    this.screen = 'title';
    this.scrollEvent = null;
    this.lastSummarizedRound = 0;
    this.players = this.createFreshPlayers(this.mode, this.playerCount);
    this.emitChange();
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    if (p) {
      this.clearAiTimer();
    } else {
      this.maybeScheduleAi(400);
    }
  }

  public sortHand(player: PlayerState): void {
    const attrOrder: Record<string, number> = {
      person: 0,
      politics: 1,
      culture: 2,
      battle: 3,
    };
    player.hand.sort((a, b) => {
      const ca = CARD_BY_ID[a.cardId];
      const cb = CARD_BY_ID[b.cardId];
      if (!ca || !cb) return 0;
      const ra = getCardChronologicalRank(a.cardId);
      const rb = getCardChronologicalRank(b.cardId);
      if (ra !== rb) return ra - rb;
      const ka = ca.kind === 'figure' ? 0 : 1;
      const kb = cb.kind === 'figure' ? 0 : 1;
      if (ka !== kb) return ka - kb;
      const aa = attrOrder[getCardAttribute(ca)] ?? 9;
      const ab = attrOrder[getCardAttribute(cb)] ?? 9;
      if (aa !== ab) return aa - ab;
      const idCmp = ca.id.localeCompare(cb.id);
      if (idCmp !== 0) return idCmp;
      return a.uid.localeCompare(b.uid);
    });
  }

  public sortActivePlayerHand(): void {
    const p = this.players[this.activePlayer];
    this.sortHand(p);
    this.emit('sfx', 'select');
    this.emitChange();
  }

  /** Toggle card selection (up to 3 in exchange phase, up to 5 in make_yaku phase). */
  public toggleSelectCard(uid: string): void {
    if (this.screen !== 'playing') return;
    if (this.phase !== 'exchange' && this.phase !== 'make_yaku') return;
    const p = this.players[this.activePlayer];
    if (p.isAi) return;
    if (!p.hand.some((c) => c.uid === uid)) return;

    this.focusedUid = uid;
    const maxSel = this.phase === 'exchange' ? MAX_EXCHANGE : MAX_PLAY_CARDS;

    const existingIdx = this.selectedUids.indexOf(uid);
    if (existingIdx >= 0) {
      this.selectedUids.splice(existingIdx, 1);
    } else if (this.selectedUids.length < maxSel) {
      this.selectedUids.push(uid);
    } else {
      this.selectedUids.shift();
      this.selectedUids.push(uid);
    }

    this.emit('sfx', 'select');
    this.emitChange();
  }

  public selectCardUids(uids: string[]): void {
    if (this.screen !== 'playing') return;
    if (this.phase !== 'exchange' && this.phase !== 'make_yaku') return;
    const p = this.players[this.activePlayer];
    if (p.isAi) return;

    const maxSel = this.phase === 'exchange' ? MAX_EXCHANGE : MAX_PLAY_CARDS;
    const valid = uids.filter((u) => p.hand.some((c) => c.uid === u)).slice(0, maxSel);
    this.selectedUids = valid;
    if (valid.length > 0) {
      this.focusedUid = valid[0];
    }
    this.emit('sfx', 'select');
    this.emitChange();
  }

  public clearSelection(): void {
    if (this.selectedUids.length === 0) return;
    this.selectedUids = [];
    this.emit('sfx', 'select');
    this.emitChange();
  }

  /**
   * Step 1: Exchange 1 to 3 cards from the 8-card hand, draw same number of replacements,
   * then proceed to Step 2 (make_yaku).
   */
  public exchangeCards(overrideUids?: string[]): boolean {
    if (this.screen !== 'playing' || this.phase !== 'exchange') return false;
    const player = this.players[this.activePlayer];
    const uidsToExchange = (overrideUids ?? this.selectedUids).slice(0, MAX_EXCHANGE);
    if (uidsToExchange.length === 0) {
      this.skipExchange();
      return true;
    }

    const uidSet = new Set(uidsToExchange);
    const removed: Array<{ uid: string; cardId: string }> = [];
    player.hand = player.hand.filter((c) => {
      if (uidSet.has(c.uid)) {
        removed.push(c);
        return false;
      }
      return true;
    });
    if (removed.length === 0) return false;

    player.discards.push(...removed);
    for (const r of removed) {
      this.recyclePool.push(r.cardId);
    }

    const replacements = this.drawFromDeck(removed.length);
    player.hand.push(...replacements);
    this.sortHand(player);

    this.selectedUids = [];
    this.lastDrawnUids = replacements.map((r) => r.uid);
    this.lastRefillCount = 0;
    this.noChangeBonusActive = false;
    this.focusedUid = replacements[0]?.uid ?? player.hand[0]?.uid ?? null;
    this.phase = 'make_yaku';

    this.emit('sfx', 'discard');
    this.emit('sfx', 'draw');
    this.emitChange();
    this.maybeScheduleAi(this.getAiActionDelay());
    return true;
  }

  /** Step 1B: Skip exchanging (0 cards) to earn the No-Change Bonus (+8pt) and move directly to Step 2 (make_yaku). */
  public skipExchange(): void {
    if (this.screen !== 'playing' || this.phase !== 'exchange') return;
    this.selectedUids = [];
    this.lastDrawnUids = [];
    this.lastRefillCount = 0;
    this.noChangeBonusActive = true;
    this.phase = 'make_yaku';
    this.emit('sfx', 'catalyst');
    this.emitChange();
    this.maybeScheduleAi(this.getAiActionDelay());
  }

  private getAiActionDelay(): number {
    return this.players.length >= 3 ? 460 : 600;
  }

  private getAiScrollDelay(hasThemeYaku: boolean): number {
    if (this.players.length >= 3) {
      return hasThemeYaku ? 1750 : 1400;
    }
    return hasThemeYaku ? 2050 : 1650;
  }

  private allPlayersFinished(): boolean {
    return this.players.every((p) => p.roundsCompleted >= this.maxRounds);
  }

  /**
   * Step 2A: Submit 1–5 selected cards from the 8-card hand to form yaku,
   * consume only those played cards (leaving unused cards in hand for the next round),
   * award points (including No-Change Bonus and Final Round 2x multiplier),
   * and display the Score & Learn parchment scroll.
   */
  public playYaku(overrideUids?: string[]): boolean {
    if (this.screen !== 'playing' || this.phase !== 'make_yaku') return false;
    const player = this.players[this.activePlayer];
    const uidsToPlay = overrideUids ?? this.selectedUids;
    if (uidsToPlay.length < 1 || uidsToPlay.length > MAX_PLAY_CARDS) return false;

    const items = uidsToPlay
      .map((u) => player.hand.find((h) => h.uid === u))
      .filter((x): x is { uid: string; cardId: string } => Boolean(x));
    if (items.length !== uidsToPlay.length) return false;

    const yaku = evaluateSelectedYaku(items);
    if (!yaku) return false;

    // Remove only the played cards from hand; unused cards carry over to the next round
    const playedUidSet = new Set(items.map((item) => item.uid));
    const consumed: Array<{ uid: string; cardId: string }> = [];
    player.hand = player.hand.filter((c) => {
      if (playedUidSet.has(c.uid)) {
        consumed.push(c);
        return false;
      }
      return true;
    });
    this.sortHand(player);
    player.discards.push(...consumed);
    for (const c of consumed) {
      this.recyclePool.push(c.cardId);
    }

    const playingRound = player.roundsCompleted + 1;
    const isFinalRound = playingRound === this.maxRounds;
    const roundMultiplier = isFinalRound ? FINAL_ROUND_MULTIPLIER : 1;
    const basePoints = yaku.totalPoints;
    const noChangeBonus = this.noChangeBonusActive ? NO_CHANGE_BONUS_POINTS : 0;

    // Evaluate Historical Missions for human players
    const playedCards = yaku.cardIds
      .map((id) => CARD_BY_ID[id])
      .filter((c): c is CardDef => Boolean(c));
    const yakuCtx: YakuPlayContext = {
      yaku,
      cards: playedCards,
      noChangeBonus,
      round: playingRound,
    };

    const missionAwards: MissionCompletionAward[] = [];
    let missionBonusPoints = 0;

    if (!player.isAi && this.missionsEnabled && this.matchMissions.length > 0) {
      for (const m of this.matchMissions) {
        if (player.completedMissionIds.includes(m.id)) continue;
        const tmpl = MATCH_MISSION_BY_ID[m.id];
        if (!tmpl) continue;
        const delta = tmpl.checkProgress(yakuCtx);
        if (delta > 0) {
          const prev = player.missionProgress[m.id] ?? 0;
          const next = Math.min(m.targetCount, prev + delta);
          player.missionProgress[m.id] = next;
          if (next >= m.targetCount) {
            player.completedMissionIds.push(m.id);
            missionBonusPoints += m.bonusPoints;
            player.missionBonusTotal += m.bonusPoints;
            missionAwards.push({
              missionId: m.id,
              title: m.title,
              description: m.description,
              bonusPoints: m.bonusPoints,
              icon: m.icon,
              playerId: player.id,
              playerName: player.name,
            });
          }
        }
      }
    }

    this.lastMissionAwards = missionAwards;

    const finalPoints = (basePoints + noChangeBonus) * roundMultiplier + missionBonusPoints;

    if (!player.isAi && this.missionStore) {
      const unlockedNow = this.missionStore.recordHumanYakuPlay(
        yakuCtx,
        missionAwards.map((a) => a.missionId),
        finalPoints
      );
      for (const id of unlockedNow) {
        if (!this.newlyUnlockedLongTermIds.includes(id)) {
          this.newlyUnlockedLongTermIds.push(id);
        }
      }
    }

    player.score += finalPoints;
    player.yakuCount += yaku.yakus.length;
    player.roundsCompleted += 1;

    const record: ScoredYakuRecord = {
      playerId: player.id,
      playerName: player.name,
      playerIcon: player.icon,
      name: yaku.primaryName,
      categoryLabel: yaku.categoryLabel,
      points: finalPoints,
      basePoints,
      noChangeBonus,
      roundMultiplier,
      missionBonus: missionBonusPoints > 0 ? missionBonusPoints : undefined,
      completedMissionTitles:
        missionAwards.length > 0 ? missionAwards.map((a) => a.title) : undefined,
      cardIds: yaku.cardIds,
      round: player.roundsCompleted,
      yakuNames: yaku.yakus.map((y) => y.name),
    };
    player.scoredYakus.push(record);
    this.recentYakus.push(record);

    this.selectedUids = [];
    this.lastDrawnUids = [];
    this.lastRefillCount = 0;
    this.noChangeBonusActive = false;
    this.focusedUid = player.hand[0]?.uid ?? null;

    const allFinished = this.allPlayersFinished();

    const directCount = yaku.directLinkCount;
    const hasSpecialCombo = yaku.specialComboCount > 0;
    const connectionTier: ConnectionEffectTier = !yaku.hasThemeYaku
      ? 'none'
      : hasSpecialCombo || yaku.maxThemeCount >= 3 || directCount >= 2 || finalPoints >= 30
      ? 'grand'
      : directCount > 0
      ? 'direct'
      : 'theme';

    const specialBadge =
      missionAwards.length > 0
        ? `🎯 歴史ミッション達成！「${missionAwards[0].title}」 +${missionBonusPoints}点 ✨`
        : hasSpecialCombo
        ? `✨ 専用つながり大発動！「${yaku.specialComboNames[0]}」 ✨`
        : connectionTier === 'grand' && directCount > 0
        ? `✨ 歴史のつながり大発動！ 史実リンク共鳴 ✨`
        : connectionTier === 'grand'
        ? `✨ 歴史のつながり${yaku.maxThemeCount} 大発動！ ✨`
        : connectionTier === 'direct'
        ? '✨ 歴史のつながり発動！ 史実の直接リンク ✨'
        : connectionTier === 'theme'
        ? '✨ 歴史のつながり発動！ ✨'
        : isFinalRound
        ? `🔥 最終第${this.maxRounds}回戦・得点2倍フィニッシュ！ 🔥`
        : noChangeBonus > 0
        ? `✨ 捨てないボーナス（+${noChangeBonus}点）達成！ ✨`
        : undefined;

    const isBigYaku =
      finalPoints >= 20 || connectionTier === 'grand' || isFinalRound || missionAwards.length > 0;

    if (allFinished) {
      this.phase = 'round_result';
      this.scrollEvent = {
        kind: 'match_complete',
        title: `最終第${this.maxRounds}回戦 決着！ ${yaku.primaryName}`,
        subtitle: `全${this.maxRounds}回戦終了・最終戦 得点2倍で勝敗決定！`,
        playerName: `${player.icon} ${player.name}`,
        pointsGained: finalPoints,
        basePoints,
        noChangeBonus,
        roundMultiplier,
        missionBonusPoints: missionBonusPoints > 0 ? missionBonusPoints : undefined,
        missionAwards: missionAwards.length > 0 ? missionAwards : undefined,
        isFinalRound,
        description: yaku.reason,
        cardIds: yaku.cardIds,
        matchedYakus: yaku.yakus,
        isAiEvent: player.isAi,
        hasThemeYaku: yaku.hasThemeYaku,
        maxThemeCount: yaku.maxThemeCount,
        directLinkCount: directCount,
        directLinkPairs: yaku.directLinkPairs,
        specialComboNames: yaku.specialComboNames,
        connectionTier,
        specialBadge,
      };
      this.emit('sfx', 'paper');
      if (missionAwards.length > 0) {
        this.emit('sfx', 'mission_clear');
      } else {
        this.emit(
          'sfx',
          connectionTier === 'grand'
            ? 'grand_connection'
            : yaku.hasThemeYaku
            ? 'connection'
            : 'round_result_final'
        );
      }
      this.emit(
        'burst',
        missionAwards.length > 0 || connectionTier === 'grand'
          ? 'grand_connection'
          : yaku.hasThemeYaku
          ? 'connection'
          : 'sakura'
      );
      this.emitChange();
      return true;
    }

    this.phase = 'yaku_modal';
    this.scrollEvent = {
      kind: 'yaku',
      title: yaku.primaryName,
      subtitle: isFinalRound
        ? `${player.icon} ${player.name} の最終第${player.roundsCompleted}回戦 役成立！（得点2倍）`
        : `${player.icon} ${player.name} の第${player.roundsCompleted}回戦 役成立！`,
      playerName: `${player.icon} ${player.name}`,
      pointsGained: finalPoints,
      basePoints,
      noChangeBonus,
      roundMultiplier,
      missionBonusPoints: missionBonusPoints > 0 ? missionBonusPoints : undefined,
      missionAwards: missionAwards.length > 0 ? missionAwards : undefined,
      isFinalRound,
      description: yaku.reason,
      cardIds: yaku.cardIds,
      matchedYakus: yaku.yakus,
      isAiEvent: player.isAi,
      hasThemeYaku: yaku.hasThemeYaku,
      maxThemeCount: yaku.maxThemeCount,
      directLinkCount: directCount,
      directLinkPairs: yaku.directLinkPairs,
      specialComboNames: yaku.specialComboNames,
      connectionTier,
      specialBadge,
    };

    this.emit('sfx', 'paper');
    if (missionAwards.length > 0) {
      this.emit('sfx', 'mission_clear');
      this.emit('burst', 'grand_connection');
    } else if (yaku.hasThemeYaku) {
      this.emit('sfx', connectionTier === 'grand' ? 'grand_connection' : 'connection');
      this.emit('burst', connectionTier === 'grand' ? 'grand_connection' : 'connection');
    } else {
      this.emit('sfx', isBigYaku ? 'yaku' : 'catalyst');
      this.emit('burst', isBigYaku ? 'sakura' : 'gold');
    }
    this.emitChange();

    if (player.isAi) {
      this.maybeScheduleAi(this.getAiScrollDelay(yaku.hasThemeYaku));
    }

    return true;
  }

  /** Step 2B: End this round with 0 points if no yaku is submitted. */
  public passTurn(): void {
    if (this.screen !== 'playing' || this.phase !== 'make_yaku') return;
    const player = this.players[this.activePlayer];
    player.roundsCompleted += 1;
    this.selectedUids = [];
    this.lastDrawnUids = [];
    this.noChangeBonusActive = false;
    this.emit('sfx', 'select');

    if (this.allPlayersFinished()) {
      this.handleMatchComplete();
      return;
    }

    this.advanceTurn();
  }

  private advanceTurn(): void {
    if (this.allPlayersFinished()) {
      this.finishMatch();
      return;
    }

    // Check if every player has just completed a round (before the final round)
    const minCompleted = Math.min(...this.players.map((p) => p.roundsCompleted));
    if (minCompleted > this.lastSummarizedRound && minCompleted < this.maxRounds) {
      this.lastSummarizedRound = minCompleted;
      this.showRoundSummary(minCompleted);
      return;
    }

    const count = this.players.length;
    let nextPlayer = (this.activePlayer + 1) % count;
    for (let step = 0; step < count; step++) {
      if (this.players[nextPlayer].roundsCompleted < this.maxRounds) {
        break;
      }
      nextPlayer = (nextPlayer + 1) % count;
    }

    this.activePlayer = nextPlayer;
    this.turnCount++;
    this.selectedUids = [];
    this.noChangeBonusActive = false;

    // Keep unused cards and refill only the missing cards up to HAND_SIZE (8)
    const p = this.players[nextPlayer];
    const replenished = this.refillHand(p);
    this.lastRefillCount = p.roundsCompleted > 0 ? replenished.length : 0;
    this.lastDrawnUids = p.roundsCompleted > 0 ? replenished.map((c) => c.uid) : [];
    this.focusedUid = replenished[0]?.uid ?? p.hand[0]?.uid ?? null;

    if (this.mode === 'local2p') {
      this.phase = 'handoff';
      this.emit('sfx', 'turn');
    } else {
      this.phase = 'exchange';
      this.emit('sfx', replenished.length > 0 ? 'draw' : 'turn');
      this.maybeScheduleAi();
    }
    this.emitChange();
  }

  private showRoundSummary(completedRound: number): void {
    this.phase = 'round_result';
    const nextRound = completedRound + 1;
    const isNextFinalRound = nextRound === this.maxRounds;

    const sorted = [...this.players].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.yakuCount !== a.yakuCount) return b.yakuCount - a.yakuCount;
      return a.id - b.id;
    });

    const maxScore = Math.max(...sorted.map((p) => p.score));
    let lastScore: number | null = null;
    let rank = 1;
    const rankings: RoundSummaryPlayerRow[] = sorted.map((p, idx) => {
      if (lastScore !== null && p.score < lastScore) {
        rank = idx + 1;
      }
      lastScore = p.score;
      const roundRecs = p.scoredYakus.filter((rec) => rec.round === completedRound);
      const roundPoints = roundRecs.reduce((sum, rec) => sum + rec.points, 0);
      const roundMissionBonus = roundRecs.reduce((sum, rec) => sum + (rec.missionBonus ?? 0), 0);
      const roundYakuName =
        roundRecs.length > 0 ? roundRecs[roundRecs.length - 1].name : '役なし';
      return {
        playerId: p.id,
        name: p.name,
        icon: p.icon,
        colorClass: p.colorClass,
        score: p.score,
        roundPoints,
        roundMissionBonus: roundMissionBonus > 0 ? roundMissionBonus : undefined,
        missionBonusTotal: p.missionBonusTotal > 0 ? p.missionBonusTotal : undefined,
        roundYakuName,
        rank,
        isLeader: p.score === maxScore && maxScore > 0,
        isHuman: !p.isAi,
      };
    });

    const leaders = rankings.filter((r) => r.rank === 1);
    const leaderText =
      maxScore === 0
        ? '静かな立ち上がり！次の一手で差をつけよう'
        : leaders.length > 1
        ? `同点首位：${leaders.map((l) => `${l.icon}${l.name}`).join('・')}（${maxScore}点）`
        : `首位：${leaders[0].icon} ${leaders[0].name}（${maxScore}点）`;

    this.scrollEvent = {
      kind: 'round_summary',
      title: `第${completedRound}回戦 終局・途中集計`,
      subtitle: isNextFinalRound
        ? `次は最終第${this.maxRounds}回戦！全得点2倍の大勝負`
        : `全${this.maxRounds}回戦中 第${completedRound}回戦が終了しました`,
      playerName: leaderText,
      pointsGained: maxScore,
      isFinalRound: isNextFinalRound,
      description: isNextFinalRound
        ? `いよいよ最終第${this.maxRounds}回戦！すべての役と捨てないボーナスが2倍になり、一発逆転の好機です。`
        : `ここまでの合計得点と第${completedRound}回戦の獲得点を確認し、第${nextRound}回戦へ進みましょう。`,
      roundSummary: {
        completedRound,
        nextRound,
        maxRounds: this.maxRounds,
        isNextFinalRound,
        rankings,
      },
    };

    this.emit('sfx', 'paper');
    this.emit('sfx', isNextFinalRound ? 'round_result_final' : 'round_result');
    this.emit('burst', isNextFinalRound ? 'grand_connection' : 'sakura');
    this.emitChange();
  }

  /** Confirm privacy handoff curtain in local 2-player mode. */
  public confirmHandoff(): void {
    if (this.screen !== 'playing' || this.phase !== 'handoff') return;
    this.phase = 'exchange';
    this.emit('sfx', 'select');
    this.emitChange();
  }

  private handleMatchComplete(): void {
    this.phase = 'round_result';
    const maxScore = Math.max(...this.players.map((p) => p.score));
    const leaders = this.players.filter((p) => p.score === maxScore);
    const leaderText =
      leaders.length > 1
        ? '同点トップでフィニッシュ！'
        : `${leaders[0].icon} ${leaders[0].name} がトップ！`;

    this.scrollEvent = {
      kind: 'match_complete',
      title: `全${this.maxRounds}回戦終了！ 対局フィニッシュ`,
      subtitle: leaderText,
      playerName: this.players.map((p) => `${p.name} ${p.score}点`).join(' ／ '),
      pointsGained: maxScore,
      isFinalRound: true,
      description: `全員が全${this.maxRounds}回戦を戦い抜きました！合計得点で最終順位が決まります。`,
    };

    this.emit('sfx', 'paper');
    this.emit('sfx', 'round_result_final');
    this.emit('burst', 'sakura');
    this.emitChange();
  }

  public closeScrollEvent(): void {
    if (!this.scrollEvent) return;
    this.clearAiTimer();
    const kind = this.scrollEvent.kind;
    this.scrollEvent = null;

    if (kind === 'yaku' || kind === 'round_summary') {
      this.advanceTurn();
      return;
    }

    if (kind === 'match_complete') {
      this.finishMatch();
    }
  }

  private finishMatch(): void {
    this.screen = 'gameover';
    const maxScore = Math.max(...this.players.map((p) => p.score));
    this.winnerIndices = this.players
      .filter((p) => p.score === maxScore)
      .map((p) => p.id);
    this.winnerIndex = this.winnerIndices.length === 1 ? this.winnerIndices[0] : -1;

    const isDraw = this.winnerIndices.length > 1;
    const humanWon =
      this.mode === 'vs_ai' ? !isDraw && this.winnerIndices.includes(0) : !isDraw;
    const outcome: 'victory' | 'defeat' | 'draw' = isDraw
      ? 'draw'
      : humanWon
      ? 'victory'
      : 'defeat';

    const humanBestScore =
      this.mode === 'vs_ai'
        ? this.players[0]?.score ?? 0
        : Math.max(...this.players.map((p) => p.score));
    const diffLabel = AI_DIFFICULTY_PROFILES[this.aiDifficulty].label;
    const contextLabel =
      this.mode === 'vs_ai'
        ? `AI対戦（${diffLabel}）・${this.maxRounds}回戦`
        : `ローカル${this.playerCount}人・${this.maxRounds}回戦`;

    if (this.missionStore) {
      const res = this.missionStore.recordMatchFinish({
        outcome,
        humanScore: humanBestScore,
        contextLabel,
        aiDifficulty: this.aiDifficulty,
        isVsAi: this.mode === 'vs_ai',
      });
      this.isNewHighScore = res.isNewHighScore;
      this.previousHighScore = res.previousHighScore;
      for (const id of res.newlyUnlocked) {
        if (!this.newlyUnlockedLongTermIds.includes(id)) {
          this.newlyUnlockedLongTermIds.push(id);
        }
      }
    }

    if (isDraw) {
      this.emit('sfx', 'draw_finale');
      this.emit('burst', 'connection');
    } else if (humanWon) {
      this.emit('sfx', 'victory_fanfare');
      this.emit('burst', 'grand_connection');
    } else {
      this.emit('sfx', 'defeat_finale');
      this.emit('burst', 'sakura');
    }

    this.emitChange();
  }

  private clearAiTimer(): void {
    if (this.aiTimer !== null) {
      window.clearTimeout(this.aiTimer);
      this.aiTimer = null;
    }
  }

  private maybeScheduleAi(delayMs?: number): void {
    this.clearAiTimer();
    if (this.paused || this.screen !== 'playing') return;
    const player = this.players[this.activePlayer];
    if (!player || !player.isAi) return;
    if (this.phase === 'round_result') return;

    const delay =
      delayMs ??
      (this.phase === 'yaku_modal'
        ? this.getAiScrollDelay(false)
        : this.getAiActionDelay());

    this.aiTimer = window.setTimeout(() => {
      this.aiTimer = null;
      this.runAiStep();
    }, delay);
  }

  /**
   * CPU follows the exact same rules as the player (configured rounds, 8 cards, max-3 exchange, max-5 play),
   * scaled across 3 difficulty tiers: easy (よわい), normal (普通), and hard (強い).
   */
  private runAiStep(): void {
    if (this.paused || this.screen !== 'playing') return;
    const ai = this.players[this.activePlayer];
    if (!ai || !ai.isAi) return;

    if (this.phase === 'yaku_modal') {
      this.closeScrollEvent();
      return;
    }

    if (this.phase === 'exchange') {
      const isFinalRound = ai.roundsCompleted + 1 === this.maxRounds;
      const toExchange = this.chooseAiExchangeUids(
        ai.hand,
        isFinalRound,
        ai.aiPersonality ?? 'scholar',
        this.aiDifficulty
      );
      if (toExchange.length > 0) {
        this.exchangeCards(toExchange);
      } else {
        this.skipExchange();
      }
      return;
    }

    if (this.phase === 'make_yaku') {
      const chosen = this.chooseAiYaku(
        ai.hand,
        ai.aiPersonality ?? 'scholar',
        this.aiDifficulty
      );
      if (chosen) {
        this.playYaku(chosen.uids);
      } else {
        this.passTurn();
      }
    }
  }

  private chooseAiExchangeUids(
    hand: Array<{ uid: string; cardId: string }>,
    isFinalRound = false,
    personality: AiPersonality = 'scholar',
    difficulty: AiDifficulty = 'normal'
  ): string[] {
    const candidates = findBestPlayableYakus(hand, 12);
    const best = candidates[0];

    // --- EASY (よわい): Beginner-friendly, rarely chases big combos, modest 1-2 swaps ---
    if (difficulty === 'easy') {
      if (best && best.totalPoints >= 8 && Math.random() < 0.45) {
        return [];
      }
      const simpleShuffled = shuffle(hand);
      const swapCount = Math.random() < 0.65 ? 1 : 2;
      return simpleShuffled.slice(0, Math.min(swapCount, hand.length)).map((c) => c.uid);
    }

    // --- HARD (強い): Tactically protects strong theme/direct-link cores & chases No-Change bonus ---
    if (difficulty === 'hard') {
      if (best) {
        const standPatScore = best.totalPoints + NO_CHANGE_BONUS_POINTS;
        if (best.totalPoints >= 20 || standPatScore >= 26) {
          return [];
        }
        if (best.hasThemeYaku && (best.maxThemeCount >= 3 || best.directLinkCount >= 1)) {
          return [];
        }
        if (best.hasThemeYaku && Math.random() < (isFinalRound ? 0.9 : 0.82)) {
          return [];
        }
        if (standPatScore >= 18 && Math.random() < (isFinalRound ? 0.8 : 0.68)) {
          return [];
        }
      }

      const protectedUids = new Set<string>();
      if (best) {
        for (const uid of best.uids) protectedUids.add(uid);
      }

      const scored = hand
        .filter((item) => !protectedUids.has(item.uid))
        .map((item) => {
          const card = CARD_BY_ID[item.cardId];
          const myThemes = CARD_THEMES_MAP[item.cardId] ?? [];
          let synergy = Math.random() * 2.5; // Low noise: smart evaluation
          for (const other of hand) {
            if (other.uid === item.uid) continue;
            const oc = CARD_BY_ID[other.cardId];
            const otherThemes = CARD_THEMES_MAP[other.cardId] ?? [];
            const sharedThemes = myThemes.filter((t) => otherThemes.includes(t)).length;
            synergy += sharedThemes * 6;
            if (areHistoricallyLinked(item.cardId, other.cardId)) synergy += 8;
            if (areInSameSpecialCombo(item.cardId, other.cardId)) synergy += 7;
            if (card && oc) {
              if (card.era === oc.era) synergy += 2.5;
              if (getCardAttribute(card) === getCardAttribute(oc)) synergy += 2.5;
            }
          }
          return { uid: item.uid, synergy };
        })
        .sort((a, b) => a.synergy - b.synergy);

      if (scored.length === 0) return [];
      const swapCount = Math.min(MAX_EXCHANGE, scored.length);
      return scored.slice(0, swapCount).map((s) => s.uid);
    }

    // --- NORMAL (普通): Balanced, lively challenge ---
    const standPatBias =
      personality === 'sakura' ? 0.14 : personality === 'musashi' ? -0.1 : 0;

    if (best) {
      const standPatScore = best.totalPoints + NO_CHANGE_BONUS_POINTS;
      if (best.totalPoints >= 16 || standPatScore >= 24) {
        return [];
      }
      if (
        best.hasThemeYaku &&
        Math.random() < Math.min(0.95, (isFinalRound ? 0.85 : 0.78) + standPatBias)
      ) {
        return [];
      }
      if (
        standPatScore >= 16 &&
        Math.random() < Math.min(0.92, (isFinalRound ? 0.72 : 0.62) + standPatBias)
      ) {
        return [];
      }
      if (
        best.totalPoints >= 5 &&
        Math.random() < Math.max(0.25, Math.min(0.88, (isFinalRound ? 0.62 : 0.5) + standPatBias))
      ) {
        return [];
      }
    }

    const protectedUids = new Set<string>();
    if (best && Math.random() < 0.55) {
      const keepList = best.uids.slice(0, Math.min(3, best.uids.length));
      for (const uid of keepList) protectedUids.add(uid);
    }

    const scored = hand
      .filter((item) => !protectedUids.has(item.uid))
      .map((item) => {
        const card = CARD_BY_ID[item.cardId];
        const myThemes = CARD_THEMES_MAP[item.cardId] ?? [];
        let synergy = Math.random() * 12;
        for (const other of hand) {
          if (other.uid === item.uid) continue;
          const oc = CARD_BY_ID[other.cardId];
          const otherThemes = CARD_THEMES_MAP[other.cardId] ?? [];
          const sharedThemes = myThemes.filter((t) => otherThemes.includes(t)).length;
          synergy += sharedThemes * (personality === 'scholar' ? 4 : 3);
          if (areHistoricallyLinked(item.cardId, other.cardId)) {
            synergy += 4;
          }
          if (areInSameSpecialCombo(item.cardId, other.cardId)) {
            synergy += 3;
          }
          if (card && oc) {
            if (card.era === oc.era) synergy += 2;
            if (getCardAttribute(card) === getCardAttribute(oc)) synergy += 2;
          }
        }
        return { uid: item.uid, synergy };
      })
      .sort((a, b) => a.synergy - b.synergy);

    if (scored.length === 0) return [];

    const roll = Math.random();
    const desiredCount =
      personality === 'musashi'
        ? roll < 0.25
          ? 1
          : roll < 0.65
          ? 2
          : MAX_EXCHANGE
        : roll < 0.4
        ? 1
        : roll < 0.8
        ? 2
        : MAX_EXCHANGE;
    const count = Math.min(desiredCount, MAX_EXCHANGE, scored.length);
    return scored.slice(0, count).map((s) => s.uid);
  }

  private chooseAiYaku(
    hand: Array<{ uid: string; cardId: string }>,
    personality: AiPersonality = 'scholar',
    difficulty: AiDifficulty = 'normal'
  ): PlayableYaku | null {
    const candidates = findBestPlayableYakus(hand, 40);
    if (candidates.length === 0) return null;

    const pickRandom = (list: PlayableYaku[]): PlayableYaku =>
      list[Math.floor(Math.random() * list.length)];

    const basicPool = candidates.filter((c) => !c.hasThemeYaku);
    const simpleBasicPool = basicPool.filter((c) => c.totalPoints <= 12);
    const twoCardConnectionPool = candidates.filter(
      (c) => c.hasThemeYaku && c.cardIds.length <= 2 && c.totalPoints <= 20
    );
    const smallConnectionPool = candidates.filter(
      (c) => c.hasThemeYaku && c.cardIds.length <= 3 && c.totalPoints <= 26
    );
    const moderatePool = candidates.filter((c) => c.totalPoints <= 22);

    const roll = Math.random();

    // --- EASY (よわい): Basic yakus & simple 2-card connections ---
    if (difficulty === 'easy') {
      if (roll < 0.62) {
        if (simpleBasicPool.length > 0) return pickRandom(simpleBasicPool);
        if (basicPool.length > 0) return pickRandom(basicPool);
      } else if (roll < 0.92) {
        if (twoCardConnectionPool.length > 0) return pickRandom(twoCardConnectionPool);
        if (basicPool.length > 0) return pickRandom(basicPool);
      }
      const lowerHalf = candidates.slice(Math.floor(candidates.length / 2));
      return pickRandom(lowerHalf.length > 0 ? lowerHalf : candidates);
    }

    // --- HARD (強い): Relentlessly hunts top historical connections & high-scoring combos ---
    if (difficulty === 'hard') {
      const strongConnections = candidates.filter(
        (c) => c.hasThemeYaku && (c.totalPoints >= 20 || c.directLinkCount > 0 || c.specialComboCount > 0)
      );
      if (roll < 0.78) {
        return candidates[0];
      }
      if (strongConnections.length > 0 && roll < 0.95) {
        return pickRandom(strongConnections.slice(0, Math.min(2, strongConnections.length)));
      }
      return pickRandom(candidates.slice(0, Math.min(3, candidates.length)));
    }

    // --- NORMAL (普通): Balanced mix ---
    if (personality === 'scholar') {
      if (roll < 0.35) {
        if (simpleBasicPool.length > 0) return pickRandom(simpleBasicPool);
        if (basicPool.length > 0) return pickRandom(basicPool);
      } else if (roll < 0.85) {
        if (smallConnectionPool.length > 0) return pickRandom(smallConnectionPool);
        if (basicPool.length > 0) return pickRandom(basicPool);
      } else if (roll < 0.94) {
        if (moderatePool.length > 0) return pickRandom(moderatePool);
      } else {
        const topSlice = candidates.slice(0, Math.min(3, candidates.length));
        return pickRandom(topSlice);
      }
    } else if (personality === 'sakura') {
      if (roll < 0.55) {
        if (simpleBasicPool.length > 0) return pickRandom(simpleBasicPool);
        if (basicPool.length > 0) return pickRandom(basicPool);
      } else if (roll < 0.85) {
        if (smallConnectionPool.length > 0) return pickRandom(smallConnectionPool);
        if (basicPool.length > 0) return pickRandom(basicPool);
      } else {
        if (moderatePool.length > 0) return pickRandom(moderatePool);
      }
    } else {
      if (roll < 0.3) {
        if (simpleBasicPool.length > 0) return pickRandom(simpleBasicPool);
        if (basicPool.length > 0) return pickRandom(basicPool);
      } else if (roll < 0.72) {
        if (smallConnectionPool.length > 0) return pickRandom(smallConnectionPool);
        if (moderatePool.length > 0) return pickRandom(moderatePool);
      } else if (roll < 0.88) {
        if (moderatePool.length > 0) return pickRandom(moderatePool);
      } else {
        const topSlice = candidates.slice(0, Math.min(3, candidates.length));
        return pickRandom(topSlice);
      }
    }

    if (moderatePool.length > 0) return pickRandom(moderatePool);
    if (basicPool.length > 0) return pickRandom(basicPool);
    if (smallConnectionPool.length > 0) return pickRandom(smallConnectionPool);

    const lowerHalf = candidates.slice(Math.floor(candidates.length / 2));
    return pickRandom(lowerHalf.length > 0 ? lowerHalf : candidates);
  }

  /** Sets the active player's hand to specific card IDs for deterministic testing. */
  public setActivePlayerHandForTest(cardIds: string[]): void {
    if (this.screen !== 'playing') return;
    const p = this.players[this.activePlayer];
    const valid = cardIds.filter((id) => Boolean(CARD_BY_ID[id]));
    if (valid.length === 0) return;
    p.hand = valid.map((cardId) => ({ uid: this.nextUid('t'), cardId }));
    this.sortHand(p);
    this.selectedUids = [];
    this.focusedUid = p.hand[0]?.uid ?? null;
    this.lastDrawnUids = [];
    this.lastRefillCount = 0;
    this.phase = 'make_yaku';
    this.emitChange();
  }

  public getSnapshot(): GameSnapshot {
    const activeP = this.players[this.activePlayer] ?? this.players[0];
    const displayP = this.mode === 'vs_ai' ? this.players[0] : activeP;
    const currentRound = Math.min(this.maxRounds, activeP.roundsCompleted + 1);
    const isFinalRound = currentRound === this.maxRounds;
    const roundMultiplier = isFinalRound ? FINAL_ROUND_MULTIPLIER : 1;
    let selectedYaku: PlayableYaku | null = null;
    let suggestedYakus: PlayableYaku[] = [];
    const connectedUids = this.screen === 'playing' ? getConnectedUids(displayP.hand) : [];

    if (
      this.screen === 'playing' &&
      !activeP.isAi &&
      (this.phase === 'exchange' || this.phase === 'make_yaku')
    ) {
      if (this.phase === 'make_yaku') {
        const selectedItems = this.selectedUids
          .map((u) => activeP.hand.find((h) => h.uid === u))
          .filter((x): x is { uid: string; cardId: string } => Boolean(x));
        if (selectedItems.length >= 1) {
          selectedYaku = evaluateSelectedYaku(selectedItems);
        }
      }
      suggestedYakus = findBestPlayableYakus(activeP.hand, 4);
    }

    return {
      screen: this.screen,
      mode: this.mode,
      playerCount: this.playerCount,
      maxRounds: this.maxRounds,
      aiDifficulty: this.aiDifficulty,
      missionsEnabled: this.missionsEnabled,
      matchMissions: [...this.matchMissions],
      lastMissionAwards: [...this.lastMissionAwards],
      newlyUnlockedLongTermIds: [...this.newlyUnlockedLongTermIds],
      isNewHighScore: this.isNewHighScore,
      previousHighScore: this.previousHighScore,
      currentRound,
      isFinalRound,
      roundMultiplier,
      noChangeBonusActive: this.noChangeBonusActive,
      noChangeBonusPoints: NO_CHANGE_BONUS_POINTS,
      turnCount: this.turnCount,
      activePlayer: this.activePlayer,
      phase: this.phase,
      deckRemaining: this.deck.length,
      reshuffleCount: this.reshuffleCount,
      players: [...this.players],
      selectedUids: [...this.selectedUids],
      focusedUid: this.focusedUid,
      lastDrawnUids: [...this.lastDrawnUids],
      lastRefillCount: this.lastRefillCount,
      selectedYaku,
      suggestedYakus,
      connectedUids,
      recentYakus: this.recentYakus.slice(-8),
      scrollEvent: this.scrollEvent,
      winnerIndex: this.winnerIndex,
      winnerIndices: [...this.winnerIndices],
    };
  }

  private emitChange(): void {
    this.emit('change', this.getSnapshot());
  }
}
