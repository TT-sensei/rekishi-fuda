export type EraId =
  | 'ancient'
  | 'nara_heian'
  | 'kamakura_muromachi'
  | 'sengoku_edo'
  | 'meiji';

export type CardKind = 'figure' | 'related';

export type CurriculumTier = 'elementary' | 'extension';

export type RelatedCategory =
  | 'event'
  | 'politics'
  | 'heritage'
  | 'work'
  | 'tool'
  | 'diplomacy'
  | 'thought';

/** 4つの基本属性：人（人物）・政（政治・制度・政策）・文（文化・学問・建造物・道具）・戦（戦争・合戦・歴史的事件） */
export type CardAttribute = 'person' | 'politics' | 'culture' | 'battle';

export type RelatedAttribute = 'culture' | 'battle' | 'politics';

export interface EraInfo {
  id: EraId;
  order: number;
  name: string;
  shortName: string;
  color: string;
  accent: string;
  badgeBg: string;
}

export interface CategoryInfo {
  id: RelatedCategory;
  name: string;
  icon: string;
  color: string;
}

export interface AttributeInfo {
  id: CardAttribute;
  shortLabel: string;
  name: string;
  detail: string;
  color: string;
  bg: string;
  border: string;
}

export interface HistoricalThemeDef {
  id: string;
  name: string;
  eraHint: string;
  description: string;
  cardIds: string[];
}

export interface SpecialConnectionComboDef {
  id: string;
  name: string;
  eraHint: string;
  points: number;
  groupALabel: string;
  groupAIds: string[];
  groupBLabel: string;
  groupBIds: string[];
  description: string;
  causalityNote: string;
}

export interface CardDef {
  id: string;
  name: string;
  reading: string;
  kind: CardKind;
  era: EraId;
  /** Curriculum tier for figure cards: elementary (42 required) or extension (18 textbook/junior-high). */
  curriculumTier?: CurriculumTier;
  category?: RelatedCategory;
  /** 4 attributes managed separately from era: 'person' (人), 'politics' (政), 'culture' (文), 'battle' (戦). */
  attribute?: CardAttribute;
  /** Historical theme IDs shared by this card (multiple themes allowed). */
  themes?: string[];
  /** IDs of directly historically connected cards (distinguished from shared theme). */
  linkedIds: string[];
  imagePath: string;
  learningAxis: string;
  description: string;
}

export interface CatalystDef {
  id: string;
  name: string;
  era: EraId;
  multiplier: number;
  burstPoints: number;
  subtitle: string;
  description: string;
}

export interface DeckCardItem {
  type: 'card';
  cardId: string;
  uid: string;
}

export type YakuKind = 'basic' | 'theme';

export interface MatchedYakuItem {
  id: string;
  kind: YakuKind;
  kindLabel: string;
  name: string;
  points: number;
  reason: string;
  cardIds: string[];
  themeId?: string;
  themeName?: string;
  themeDescription?: string;
  directLinkNote?: string;
  causalityNote?: string;
  isSpecialCombo?: boolean;
}

export interface PlayableYaku {
  cardIds: string[];
  uids: string[];
  yakus: MatchedYakuItem[];
  totalPoints: number;
  primaryName: string;
  categoryLabel: string;
  reason: string;
  hasThemeYaku: boolean;
  maxThemeCount: number;
  directLinkCount: number;
  directLinkPairs: Array<[string, string]>;
  specialComboCount: number;
  specialComboNames: string[];
}

export type MatchMissionCategory = 'era_theme' | 'structure' | 'figure';

export interface MatchMissionInstance {
  id: string;
  title: string;
  description: string;
  category: MatchMissionCategory;
  categoryLabel: string;
  bonusPoints: number;
  targetCount: number;
  icon: string;
  hintCardId?: string;
  hintEraId?: EraId;
}

export interface MissionCompletionAward {
  missionId: string;
  title: string;
  description: string;
  bonusPoints: number;
  icon: string;
  playerId: number;
  playerName: string;
}

export interface LongTermMissionDef {
  id: string;
  title: string;
  description: string;
  rewardTitle: string;
  icon: string;
  target: number;
  unit: string;
}

export interface MissionStats {
  themeYakuCount: number;
  playedFigureEras: EraId[];
  noChangeBonusCount: number;
  matchMissionsCompleted: number;
  directLinkYakuCount: number;
  theme3PlusCount: number;
  matchesWon: number;
  matchesLost: number;
  matchesDrawn: number;
  matchesPlayed: number;
  highScore: number;
  highScoreContext: string;
  bestSingleYakuPoints: number;
  bestSingleYakuName: string;
  themeCounts: Record<string, number>;
  /** 達成した専用つながりコンボ（全12種）ごとの達成回数 (key: combo.id) */
  specialComboCounts: Record<string, number>;
  /** 達成した歴史テーマ（全32種）ごとの達成回数 (key: theme.id) */
  themeIdCounts: Record<string, number>;
  /** 達成した史実の直接リンクペアごとの達成回数 (key: sorted "cardIdA|cardIdB") */
  directLinkPairCounts: Record<string, number>;
  /** 達成した対局内ミッション（全21種）ごとの達成回数 (key: mission.id) */
  completedMatchMissionCounts: Record<string, number>;
  winsByDifficulty: {
    easy: number;
    normal: number;
    hard: number;
  };
}

export interface MissionSaveData {
  schemaVersion: number;
  stats: MissionStats;
  unlockedLongTermIds: string[];
  equippedTitleId: string | null;
}

export interface ScoredYakuRecord {
  playerId: number;
  playerName: string;
  playerIcon?: string;
  name: string;
  categoryLabel: string;
  points: number;
  basePoints?: number;
  noChangeBonus?: number;
  roundMultiplier?: number;
  missionBonus?: number;
  completedMissionTitles?: string[];
  cardIds: string[];
  round: number;
  yakuNames: string[];
}

export type GameMode = 'local2p' | 'vs_ai';

export type PlayerCount = 2 | 3 | 4;

export type RoundCount = 3 | 5 | 7;

export type AiDifficulty = 'easy' | 'normal' | 'hard';

export type AiPersonality = 'scholar' | 'sakura' | 'musashi';

export interface MatchConfig {
  mode: GameMode;
  playerCount: PlayerCount;
  maxRounds: RoundCount;
  aiDifficulty: AiDifficulty;
  missionsEnabled: boolean;
}

export type ScreenState = 'title' | 'playing' | 'gameover';

export type TurnPhase =
  | 'exchange'
  | 'make_yaku'
  | 'handoff'
  | 'yaku_modal'
  | 'round_result';

export interface PlayerState {
  id: number;
  name: string;
  icon: string;
  colorClass: 'p1' | 'p2' | 'p3' | 'p4';
  isAi: boolean;
  aiPersonality?: AiPersonality;
  aiTagline?: string;
  score: number;
  hand: Array<{ uid: string; cardId: string }>;
  discards: Array<{ uid: string; cardId: string }>;
  roundsCompleted: number;
  yakuCount: number;
  scoredYakus: ScoredYakuRecord[];
  missionBonusTotal: number;
  completedMissionIds: string[];
  missionProgress: Record<string, number>;
}

export type ConnectionEffectTier = 'none' | 'theme' | 'direct' | 'grand';

export type MatchOutcome = 'victory' | 'defeat' | 'draw';

export interface RoundSummaryPlayerRow {
  playerId: number;
  name: string;
  icon: string;
  colorClass: 'p1' | 'p2' | 'p3' | 'p4';
  score: number;
  roundPoints: number;
  roundMissionBonus?: number;
  missionBonusTotal?: number;
  roundYakuName: string;
  rank: number;
  isLeader: boolean;
  isHuman: boolean;
}

export interface RoundSummaryPayload {
  completedRound: number;
  nextRound: number;
  maxRounds: RoundCount;
  isNextFinalRound: boolean;
  rankings: RoundSummaryPlayerRow[];
}

export interface ScrollEventPayload {
  kind: 'yaku' | 'round_summary' | 'match_complete';
  title: string;
  subtitle: string;
  playerName: string;
  pointsGained: number;
  basePoints?: number;
  noChangeBonus?: number;
  roundMultiplier?: number;
  missionBonusPoints?: number;
  missionAwards?: MissionCompletionAward[];
  isFinalRound?: boolean;
  description: string;
  cardIds?: string[];
  matchedYakus?: MatchedYakuItem[];
  isAiEvent?: boolean;
  hasThemeYaku?: boolean;
  maxThemeCount?: number;
  directLinkCount?: number;
  directLinkPairs?: Array<[string, string]>;
  specialComboNames?: string[];
  connectionTier?: ConnectionEffectTier;
  specialBadge?: string;
  roundSummary?: RoundSummaryPayload;
}

export interface GameSnapshot {
  screen: ScreenState;
  mode: GameMode;
  playerCount: PlayerCount;
  maxRounds: RoundCount;
  aiDifficulty: AiDifficulty;
  missionsEnabled: boolean;
  matchMissions: MatchMissionInstance[];
  lastMissionAwards: MissionCompletionAward[];
  newlyUnlockedLongTermIds: string[];
  isNewHighScore: boolean;
  previousHighScore: number;
  currentRound: number;
  isFinalRound: boolean;
  roundMultiplier: number;
  noChangeBonusActive: boolean;
  noChangeBonusPoints: number;
  turnCount: number;
  activePlayer: number;
  phase: TurnPhase;
  deckRemaining: number;
  reshuffleCount: number;
  players: PlayerState[];
  selectedUids: string[];
  focusedUid: string | null;
  lastDrawnUids: string[];
  lastRefillCount: number;
  selectedYaku: PlayableYaku | null;
  suggestedYakus: PlayableYaku[];
  connectedUids: string[];
  recentYakus: ScoredYakuRecord[];
  scrollEvent: ScrollEventPayload | null;
  winnerIndex: number; // -1 for draw
  winnerIndices: number[];
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    player: { x: number; y: number; activePlayer: number; handCount: number };
    playerCount: PlayerCount;
    maxRounds: RoundCount;
    aiDifficulty: AiDifficulty;
    missionsEnabled: boolean;
    activeMissionsCount: number;
    completedMissionsCount: number;
    currentRound: number;
    isFinalRound: boolean;
    roundMultiplier: number;
    noChangeBonusActive: boolean;
    p1Rounds: number;
    p2Rounds: number;
    phase: TurnPhase;
    deckRemaining: number;
    p1Score: number;
    p2Score: number;
    scores: number[];
    playerNames: string[];
    p1YakuCount: number;
    p2YakuCount: number;
    mode: GameMode;
    cardCount: number;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(mode?: GameMode, options?: Partial<MatchConfig>): void;
  getMatchConfig(): MatchConfig;
  setMatchConfig(partial: Partial<MatchConfig>): void;
  selectCards(indices: number[]): void;
  exchangeCards(indices?: number[]): void;
  skipExchange(): void;
  playYaku(): void;
  playBestYaku(): void;
  passTurn(): void;
  confirmHandoff(): void;
  closeScroll(): void;
  setTestHand?(cardIds: string[]): void;
  openAlbum?(tab?: 'cards' | 'connections' | 'missions'): void;
  closeAlbum?(): void;
  getSnapshot(): GameSnapshot;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
