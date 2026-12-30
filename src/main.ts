import { CARD_MASTER } from './data/cards';
import { CollectionStore } from './data/collectionStore';
import { MissionStore } from './data/missions';
import { HistoricalCardEngine } from './engine/gameEngine';
import { GameHandle, GameMode, GameSnapshot, MatchConfig } from './types';
import { AmbientTableCanvas } from './ui/ambientCanvas';
import { AppView } from './ui/appView';
import { GameAudio } from './ui/audioManager';

function installImageFallback(): void {
  // 画像がまだ届いていない札は、名前入りの札絵で代用する（画像が置かれればそのまま表示される）
  document.addEventListener('error', (ev) => {
    const el = ev.target as HTMLElement | null;
    if (!el || el.tagName !== 'IMG') return;
    const img = el as HTMLImageElement;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = '1';
    const label = (img.alt || '歴史札').slice(0, 8);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420"><rect width="300" height="420" rx="18" fill="#f7ecd2"/><rect x="14" y="14" width="272" height="392" rx="12" fill="none" stroke="#b98a4a" stroke-width="4"/><text x="150" y="200" font-size="72" text-anchor="middle" fill="#8a5a2b" font-family="serif" font-weight="bold">札</text><text x="150" y="270" font-size="26" text-anchor="middle" fill="#5b3a1a" font-family="sans-serif" font-weight="bold">${label}</text></svg>`;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }, true);
}

function bootstrap(): void {
  installImageFallback();
  const ambientHost = document.getElementById('ambient-fx');
  const appRoot = document.getElementById('app-root');
  const modalRoot = document.getElementById('modal-root');

  if (!appRoot || !modalRoot) {
    throw new Error('Required root DOM elements missing');
  }

  const audio = new GameAudio();
  const collection = new CollectionStore();
  const missionStore = new MissionStore();
  const engine = new HistoricalCardEngine(missionStore);
  const view = new AppView(appRoot, modalRoot, engine, audio, collection, missionStore);
  let ambient: AmbientTableCanvas | null = null;

  const syncHandleState = (snap: GameSnapshot): void => {
    const active = snap.players[snap.activePlayer] ?? snap.players[0];
    const p1 = snap.players[0];
    const p2 = snap.players[1] ?? snap.players[0];
    handle.state.screen = snap.screen;
    handle.state.score = active.score;
    handle.state.lives = Math.max(1, snap.maxRounds - active.roundsCompleted);
    handle.state.player = {
      x: 240 + snap.activePlayer * 220,
      y: 540,
      activePlayer: snap.activePlayer,
      handCount: active.hand.length,
    };
    handle.state.playerCount = snap.playerCount;
    handle.state.maxRounds = snap.maxRounds;
    handle.state.aiDifficulty = snap.aiDifficulty;
    handle.state.missionsEnabled = snap.missionsEnabled;
    handle.state.activeMissionsCount = snap.matchMissions.length;
    handle.state.completedMissionsCount = p1.completedMissionIds.length;
    handle.state.currentRound = snap.currentRound;
    handle.state.isFinalRound = snap.isFinalRound;
    handle.state.roundMultiplier = snap.roundMultiplier;
    handle.state.noChangeBonusActive = snap.noChangeBonusActive;
    handle.state.p1Rounds = p1.roundsCompleted;
    handle.state.p2Rounds = p2.roundsCompleted;
    handle.state.phase = snap.phase;
    handle.state.deckRemaining = snap.deckRemaining;
    handle.state.p1Score = p1.score;
    handle.state.p2Score = p2.score;
    handle.state.scores = snap.players.map((p) => p.score);
    handle.state.playerNames = snap.players.map((p) => p.name);
    handle.state.p1YakuCount = p1.yakuCount;
    handle.state.p2YakuCount = p2.yakuCount;
    handle.state.mode = snap.mode;
    handle.state.cardCount = CARD_MASTER.length;
  };

  const handle: GameHandle = {
    state: {
      screen: 'title',
      score: 0,
      lives: 5,
      player: { x: 240, y: 540, activePlayer: 0, handCount: 0 },
      playerCount: 2,
      maxRounds: 5,
      aiDifficulty: 'normal',
      missionsEnabled: true,
      activeMissionsCount: 0,
      completedMissionsCount: 0,
      currentRound: 1,
      isFinalRound: false,
      roundMultiplier: 1,
      noChangeBonusActive: false,
      p1Rounds: 0,
      p2Rounds: 0,
      phase: 'exchange',
      deckRemaining: 0,
      p1Score: 0,
      p2Score: 0,
      scores: [0, 0],
      playerNames: [],
      p1YakuCount: 0,
      p2YakuCount: 0,
      mode: 'vs_ai',
      cardCount: CARD_MASTER.length,
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        ambient?.step(dt);
      }
    },
    pause() {
      ambient?.setPaused(true);
      engine.setPaused(true);
    },
    resume() {
      ambient?.setPaused(false);
      engine.setPaused(false);
    },
    startGame(mode?: GameMode, options?: Partial<MatchConfig>) {
      if (mode) {
        engine.startNewMatch(mode, options);
      } else if (options) {
        engine.startNewMatch(options);
      } else {
        engine.startNewMatch();
      }
    },
    getMatchConfig() {
      return engine.getMatchConfig();
    },
    setMatchConfig(partial: Partial<MatchConfig>) {
      engine.setMatchConfig(partial);
    },
    selectCards(indices: number[]) {
      const snap = engine.getSnapshot();
      const hand = snap.players[snap.activePlayer].hand;
      const uids = indices
        .map((idx) => hand[idx]?.uid)
        .filter((u): u is string => Boolean(u));
      engine.selectCardUids(uids);
    },
    exchangeCards(indices?: number[]) {
      if (indices && indices.length > 0) {
        const snap = engine.getSnapshot();
        const hand = snap.players[snap.activePlayer].hand;
        const uids = indices
          .map((idx) => hand[idx]?.uid)
          .filter((u): u is string => Boolean(u));
        engine.exchangeCards(uids);
      } else {
        engine.exchangeCards();
      }
    },
    skipExchange() {
      engine.skipExchange();
    },
    playYaku() {
      engine.playYaku();
    },
    playBestYaku() {
      const snap = engine.getSnapshot();
      if (snap.suggestedYakus.length > 0) {
        engine.playYaku(snap.suggestedYakus[0].uids);
      }
    },
    passTurn() {
      engine.passTurn();
    },
    confirmHandoff() {
      engine.confirmHandoff();
    },
    closeScroll() {
      engine.closeScrollEvent();
    },
    setTestHand(cardIds: string[]) {
      engine.setActivePlayerHandForTest(cardIds);
    },
    openAlbum(tab) {
      view.openAlbumModal(tab ?? 'cards');
    },
    closeAlbum() {
      view.closeAllModals();
    },
    getSnapshot() {
      return engine.getSnapshot();
    },
  };

  window.game = handle;

  engine.on('sfx', (name) => {
    audio.playSfx(name);
  });

  engine.on('burst', (kind) => {
    ambient?.triggerBurst(kind);
  });

  engine.on('change', (snap) => {
    syncHandleState(snap);
    view.render(snap);
  });

  // Unlock audio cleanly on first gesture anywhere
  const unlockOnce = (): void => {
    audio.unlockAndStartBgm();
    window.removeEventListener('pointerdown', unlockOnce);
    window.removeEventListener('keydown', unlockOnce);
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('keydown', unlockOnce);

  // Keyboard shortcuts for desktop convenience
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (view.isAnyModalOpen()) {
        e.preventDefault();
        audio.playSfx('select');
        view.closeAllModals();
        return;
      }
      const snap = engine.getSnapshot();
      if (snap.scrollEvent) {
        engine.closeScrollEvent();
      } else if (snap.selectedUids.length > 0) {
        engine.clearSelection();
      }
      return;
    }
    if (view.isAnyModalOpen()) return;
    if (e.key === ' ' || e.key === 'Enter') {
      const snap = engine.getSnapshot();
      if (snap.screen === 'title') {
        e.preventDefault();
        audio.unlockAndStartBgm();
        engine.startNewMatch();
        return;
      }
      if (snap.screen !== 'playing') return;
      if (snap.phase === 'handoff') {
        e.preventDefault();
        engine.confirmHandoff();
      } else if (snap.scrollEvent) {
        e.preventDefault();
        engine.closeScrollEvent();
      } else if (snap.phase === 'exchange' && !snap.players[snap.activePlayer].isAi) {
        e.preventDefault();
        if (snap.selectedUids.length > 0) {
          engine.exchangeCards();
        } else {
          engine.skipExchange();
        }
      } else if (
        snap.phase === 'make_yaku' &&
        !snap.players[snap.activePlayer].isAi &&
        snap.selectedYaku
      ) {
        e.preventDefault();
        engine.playYaku();
      }
    }
  });

  // Render title screen IMMEDIATELY before starting decorative ambient canvas
  const initialSnap = engine.getSnapshot();
  syncHandleState(initialSnap);
  view.render(initialSnap);

  if (ambientHost) {
    try {
      ambient = new AmbientTableCanvas(ambientHost);
      view.setAmbient(ambient);
    } catch {
      ambient = null;
    }
  }

  // Hydrate persistent collection, missions & preload audio non-blocking in the background
  void Promise.all([collection.hydrate(), missionStore.hydrate()])
    .then(() => {
      const current = engine.getSnapshot();
      if (current.screen === 'title') {
        view.render(current);
      }
    })
    .catch(() => {});

  void audio.init().catch(() => {});
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => bootstrap(), { once: true });
} else {
  bootstrap();
}
