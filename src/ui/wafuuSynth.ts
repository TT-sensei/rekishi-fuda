/**
 * Pure Web Audio API synthesizer for traditional Japanese celebratory sound effects
 * (雅な和風サウンド効果) triggered when scoring a "歴史のつながり" yaku or grand combo.
 *
 * Layers:
 *  1. Hyoshigi (拍子木) — crisp resonant hardwood clack
 *  2. Taiko / Tsuzumi (鼓・太鼓) — warm resonant Japanese drum accent
 *  3. Koto (琴) — pentatonic plucked-string arpeggio/strum with silk-string brightness
 *  4. Suzu (鈴) — shimmering kagura-suzu bell cluster
 *
 * Connects directly to the shared AudioManager's `sfxGain` node so mute state,
 * volume settings, and Safari/iOS audio unlock are respected automatically.
 */

export type WafuuFanfareTier = 'connection' | 'grand_connection';

let cachedNoiseBuffer: AudioBuffer | null = null;
let cachedNoiseCtx: BaseAudioContext | null = null;

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedNoiseBuffer && cachedNoiseCtx === ctx) {
    return cachedNoiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.45);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  cachedNoiseBuffer = buffer;
  cachedNoiseCtx = ctx;
  return buffer;
}

/**
 * Creates a lightweight 2-tap warm temple/hall shimmer bus so koto, hyoshigi,
 * and suzu resonate gracefully without heavy convolver overhead.
 */
function createShimmerBus(ctx: AudioContext, dest: AudioNode, isGrand: boolean): GainNode {
  const dry = ctx.createGain();
  dry.gain.value = 1.0;
  dry.connect(dest);

  const wetSend = ctx.createGain();
  wetSend.gain.value = isGrand ? 0.28 : 0.22;

  const delayA = ctx.createDelay(0.4);
  delayA.delayTime.value = 0.085;
  const delayB = ctx.createDelay(0.4);
  delayB.delayTime.value = 0.165;

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 3400;

  const fb = ctx.createGain();
  fb.gain.value = isGrand ? 0.34 : 0.26;

  wetSend.connect(delayA);
  delayA.connect(lp);
  lp.connect(delayB);
  delayB.connect(fb);
  fb.connect(delayA);

  lp.connect(dest);
  delayB.connect(dest);

  const input = ctx.createGain();
  input.gain.value = isGrand ? 0.92 : 0.84;
  input.connect(dry);
  input.connect(wetSend);
  return input;
}

/**
 * 1. Hyoshigi (拍子木) — crisp hardwood clack using dual resonant bandpass filters
 *    plus a bright wooden ping transient.
 */
function playHyoshigiClack(
  ctx: AudioContext,
  dest: AudioNode,
  startTime: number,
  pitchScale = 1.0,
  volume = 0.55
): void {
  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = getNoiseBuffer(ctx);

  const bp1 = ctx.createBiquadFilter();
  bp1.type = 'bandpass';
  bp1.frequency.setValueAtTime(2280 * pitchScale, startTime);
  bp1.Q.value = 11;

  const bp2 = ctx.createBiquadFilter();
  bp2.type = 'bandpass';
  bp2.frequency.setValueAtTime(3920 * pitchScale, startTime);
  bp2.Q.value = 13;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, startTime);
  noiseGain.gain.linearRampToValueAtTime(volume * 1.25, startTime + 0.0025);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.068);

  noiseSrc.connect(bp1);
  noiseSrc.connect(bp2);
  bp1.connect(noiseGain);
  bp2.connect(noiseGain);
  noiseGain.connect(dest);

  noiseSrc.start(startTime);
  noiseSrc.stop(startTime + 0.08);

  // Resonant hardwood body tone
  const woodOsc = ctx.createOscillator();
  woodOsc.type = 'triangle';
  woodOsc.frequency.setValueAtTime(2580 * pitchScale, startTime);
  woodOsc.frequency.exponentialRampToValueAtTime(1920 * pitchScale, startTime + 0.022);

  const woodGain = ctx.createGain();
  woodGain.gain.setValueAtTime(0.0001, startTime);
  woodGain.gain.linearRampToValueAtTime(volume * 0.48, startTime + 0.002);
  woodGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.055);

  woodOsc.connect(woodGain);
  woodGain.connect(dest);
  woodOsc.start(startTime);
  woodOsc.stop(startTime + 0.065);
}

/**
 * 2. Tsuzumi / Taiko (鼓・太鼓) — warm Japanese percussion resonance.
 */
function playTsuzumiHit(
  ctx: AudioContext,
  dest: AudioNode,
  startTime: number,
  style: 'tsuzumi' | 'taiko',
  volume = 0.42
): void {
  const bodyOsc = ctx.createOscillator();
  bodyOsc.type = 'sine';

  const bodyGain = ctx.createGain();
  const dur = style === 'taiko' ? 0.58 : 0.32;

  if (style === 'taiko') {
    bodyOsc.frequency.setValueAtTime(138, startTime);
    bodyOsc.frequency.exponentialRampToValueAtTime(66, startTime + 0.14);
    bodyOsc.frequency.exponentialRampToValueAtTime(54, startTime + dur);
  } else {
    // Ko-tsuzumi characteristic "pon!" pitch bloom
    bodyOsc.frequency.setValueAtTime(215, startTime);
    bodyOsc.frequency.exponentialRampToValueAtTime(288, startTime + 0.045);
    bodyOsc.frequency.exponentialRampToValueAtTime(196, startTime + dur);
  }

  bodyGain.gain.setValueAtTime(0.0001, startTime);
  bodyGain.gain.linearRampToValueAtTime(volume, startTime + 0.006);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

  bodyOsc.connect(bodyGain);
  bodyGain.connect(dest);
  bodyOsc.start(startTime);
  bodyOsc.stop(startTime + dur + 0.02);

  // Soft drumhead strike transient
  const slap = ctx.createBufferSource();
  slap.buffer = getNoiseBuffer(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = style === 'taiko' ? 420 : 880;
  bp.Q.value = 2.2;

  const slapGain = ctx.createGain();
  slapGain.gain.setValueAtTime(0.0001, startTime);
  slapGain.gain.linearRampToValueAtTime(volume * 0.35, startTime + 0.003);
  slapGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);

  slap.connect(bp);
  bp.connect(slapGain);
  slapGain.connect(dest);
  slap.start(startTime);
  slap.stop(startTime + 0.055);
}

/**
 * 3. Koto (琴) — plucked silk-string synthesis with dynamic filter decay
 *    and optional gentle pitch vibrato (yuri) on sustained climax notes.
 */
function playKotoPluck(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  startTime: number,
  duration: number,
  volume: number,
  withYuri = false
): void {
  const oscMain = ctx.createOscillator();
  oscMain.type = 'sawtooth';
  oscMain.frequency.setValueAtTime(freq * 1.006, startTime);
  oscMain.frequency.exponentialRampToValueAtTime(freq, startTime + 0.028);

  const oscWarm = ctx.createOscillator();
  oscWarm.type = 'triangle';
  oscWarm.frequency.setValueAtTime(freq, startTime);

  if (withYuri) {
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 5.2;
    lfoGain.gain.setValueAtTime(0, startTime);
    lfoGain.gain.linearRampToValueAtTime(freq * 0.0085, startTime + 0.24);
    lfoGain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    lfo.connect(lfoGain);
    lfoGain.connect(oscMain.frequency);
    lfoGain.connect(oscWarm.frequency);
    lfo.start(startTime);
    lfo.stop(startTime + duration + 0.05);
  }

  // Dynamic lowpass mimics ivory tsume pick attack mellowing into paulownia wood resonance
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.Q.value = 2.4;
  filter.frequency.setValueAtTime(Math.min(6200, freq * 7.5), startTime);
  filter.frequency.exponentialRampToValueAtTime(Math.max(720, freq * 1.9), startTime + 0.22);
  filter.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.25), startTime + duration);

  const mixMain = ctx.createGain();
  mixMain.gain.value = 0.44;
  const mixWarm = ctx.createGain();
  mixWarm.gain.value = 0.56;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(volume, startTime + 0.005);
  env.gain.exponentialRampToValueAtTime(volume * 0.42, startTime + 0.14);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscMain.connect(mixMain);
  oscWarm.connect(mixWarm);
  mixMain.connect(filter);
  mixWarm.connect(filter);
  filter.connect(env);
  env.connect(dest);

  oscMain.start(startTime);
  oscWarm.start(startTime);
  oscMain.stop(startTime + duration + 0.04);
  oscWarm.stop(startTime + duration + 0.04);
}

/**
 * 4. Suzu (鈴 / Kagura-suzu) — delicate shimmering sacred Japanese bells.
 */
function playSuzuShimmer(
  ctx: AudioContext,
  dest: AudioNode,
  startTime: number,
  volume = 0.14,
  isGrand = false
): void {
  const bellPartials = isGrand
    ? [2637.0, 3135.9, 3951.1, 4698.6, 5587.7, 6271.9]
    : [2637.0, 3135.9, 3951.1, 4698.6];

  const shakes = isGrand ? [0, 0.075, 0.16, 0.26, 0.38] : [0, 0.085, 0.19];

  shakes.forEach((offset, sIdx) => {
    const t = startTime + offset;
    const shakeAmp = volume * (1 - sIdx * 0.14);

    bellPartials.forEach((freq, pIdx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      // Slight natural detune per shake for authentic cluster jingle
      const detune = 1 + ((sIdx * 7 + pIdx * 13) % 11 - 5) * 0.0018;
      osc.frequency.setValueAtTime(freq * detune, t);

      const g = ctx.createGain();
      const partialVol = (shakeAmp / bellPartials.length) * (pIdx < 2 ? 1.15 : 0.85);
      const decay = 0.24 + (pIdx % 3) * 0.09;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(partialVol, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + decay);

      osc.connect(g);
      g.connect(dest);
      osc.start(t);
      osc.stop(t + decay + 0.02);
    });

    // Airy metallic jingle breath
    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6400;

    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.linearRampToValueAtTime(shakeAmp * 0.16, t + 0.006);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);

    noise.connect(hp);
    hp.connect(ng);
    ng.connect(dest);
    noise.start(t);
    noise.stop(t + 0.09);
  });
}

/**
 * Plays the full layered traditional Japanese celebration fanfare for a
 * "歴史のつながり" yaku (`connection`) or high-tier / special combo (`grand_connection`).
 */
export function playWafuuConnectionFanfare(
  ctx: AudioContext,
  dest: AudioNode,
  tier: WafuuFanfareTier
): void {
  const isGrand = tier === 'grand_connection';
  const t0 = ctx.currentTime + 0.015;
  const bus = createShimmerBus(ctx, dest, isGrand);

  // 1. Hyoshigi (拍子木) announcement clack
  if (isGrand) {
    playHyoshigiClack(ctx, bus, t0, 0.96, 0.46);
    playHyoshigiClack(ctx, bus, t0 + 0.13, 1.05, 0.58);
  } else {
    playHyoshigiClack(ctx, bus, t0, 1.0, 0.5);
  }

  // 2. Tsuzumi & Taiko (鼓・太鼓) resonant accents
  if (isGrand) {
    playTsuzumiHit(ctx, bus, t0 + 0.06, 'tsuzumi', 0.34);
    playTsuzumiHit(ctx, bus, t0 + 0.24, 'taiko', 0.46);
    playTsuzumiHit(ctx, bus, t0 + 0.68, 'tsuzumi', 0.26);
  } else {
    playTsuzumiHit(ctx, bus, t0 + 0.08, 'tsuzumi', 0.32);
    playTsuzumiHit(ctx, bus, t0 + 0.34, 'taiko', 0.34);
  }

  // 3. Koto (琴) celebratory Yo-scale pentatonic arpeggio (D4 E4 G4 A4 B4 D5 E5 G5 A5)
  const kotoNotes = isGrand
    ? [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0]
    : [293.66, 329.63, 392.0, 440.0, 587.33, 659.25];

  const arpStart = isGrand ? t0 + 0.17 : t0 + 0.1;
  const stepSec = isGrand ? 0.062 : 0.068;

  kotoNotes.forEach((freq, idx) => {
    const noteTime = arpStart + idx * stepSec;
    const isLast = idx === kotoNotes.length - 1;
    const dur = isLast ? (isGrand ? 1.45 : 1.15) : 0.68 + idx * 0.04;
    const vol = isLast ? 0.28 : 0.19 + idx * 0.008;
    playKotoPluck(ctx, bus, freq, noteTime, dur, vol, isLast);
  });

  // Final warm koto harmonic bloom / resolving chord
  const climaxTime = arpStart + (kotoNotes.length - 1) * stepSec + 0.08;
  if (isGrand) {
    playKotoPluck(ctx, bus, 293.66, climaxTime, 1.4, 0.2, false); // D4 root
    playKotoPluck(ctx, bus, 440.0, climaxTime + 0.025, 1.35, 0.18, false); // A4 fifth
    playKotoPluck(ctx, bus, 587.33, climaxTime + 0.05, 1.45, 0.22, true); // D5 octave
    playKotoPluck(ctx, bus, 1174.66, climaxTime + 0.085, 1.3, 0.14, true); // D6 sparkle
  } else {
    playKotoPluck(ctx, bus, 587.33, climaxTime, 1.1, 0.2, true); // D5
    playKotoPluck(ctx, bus, 880.0, climaxTime + 0.035, 1.05, 0.15, false); // A5
  }

  // 4. Suzu (鈴) shimmering sacred bell sparkle
  playSuzuShimmer(ctx, bus, isGrand ? t0 + 0.28 : t0 + 0.22, isGrand ? 0.16 : 0.13, isGrand);
}

/**
 * Plays a crisp, dignified traditional Japanese sound effect when a round ends
 * and interim standings are announced (各回戦の結果発表).
 * Uses hyoshigi double-clack, tsuzumi/taiko accent, Yo-scale koto flourish, and kagura-suzu.
 */
export function playWafuuRoundResultSfx(
  ctx: AudioContext,
  dest: AudioNode,
  isNextFinalRound = false
): void {
  const t0 = ctx.currentTime + 0.015;
  const bus = createShimmerBus(ctx, dest, isNextFinalRound);

  // 1. Hyoshigi (拍子木) crisp round-end call
  playHyoshigiClack(ctx, bus, t0, 0.98, 0.48);
  playHyoshigiClack(ctx, bus, t0 + 0.14, 1.06, 0.54);

  // 2. Tsuzumi & Taiko (鼓・太鼓) rhythmic punctuation
  playTsuzumiHit(ctx, bus, t0 + 0.07, 'tsuzumi', 0.3);
  playTsuzumiHit(ctx, bus, t0 + 0.28, 'taiko', isNextFinalRound ? 0.46 : 0.36);

  // 3. Koto (琴) graceful pentatonic cadence (Yo-scale: D4 E4 G4 A4 D5 [E5 A5])
  const notes = isNextFinalRound
    ? [293.66, 329.63, 392.0, 440.0, 587.33, 659.25, 880.0]
    : [293.66, 392.0, 440.0, 587.33, 659.25];
  const step = isNextFinalRound ? 0.068 : 0.078;
  const arpStart = t0 + 0.18;

  notes.forEach((freq, idx) => {
    const isLast = idx === notes.length - 1;
    const nt = arpStart + idx * step;
    playKotoPluck(ctx, bus, freq, nt, isLast ? 1.15 : 0.62, isLast ? 0.25 : 0.18, isLast);
  });

  // Warm resolving octave fifth
  const resolveAt = arpStart + notes.length * step + 0.04;
  playKotoPluck(ctx, bus, 293.66, resolveAt, 1.05, 0.16, false);
  playKotoPluck(ctx, bus, 587.33, resolveAt + 0.03, 1.15, 0.2, true);

  // 4. Suzu (鈴) shimmer — brighter when announcing the Final 2x Round
  playSuzuShimmer(ctx, bus, t0 + 0.24, isNextFinalRound ? 0.15 : 0.11, isNextFinalRound);
}

/**
 * Plays a grand, festive traditional Japanese victory fanfare (優勝・勝利ファンファーレ).
 * Layers ceremonial hyoshigi, resonant taiko & tsuzumi, sweeping koto arpeggio + chord bloom,
 * and radiant kagura-suzu bells.
 */
export function playWafuuVictoryFanfare(ctx: AudioContext, dest: AudioNode): void {
  const t0 = ctx.currentTime + 0.02;
  const bus = createShimmerBus(ctx, dest, true);

  // 1. Ceremonial hyoshigi opening (拍子木三連)
  playHyoshigiClack(ctx, bus, t0, 0.94, 0.44);
  playHyoshigiClack(ctx, bus, t0 + 0.12, 1.02, 0.52);
  playHyoshigiClack(ctx, bus, t0 + 0.25, 1.1, 0.6);

  // 2. Festive Taiko & Tsuzumi cadence (太鼓・小鼓)
  playTsuzumiHit(ctx, bus, t0 + 0.06, 'tsuzumi', 0.34);
  playTsuzumiHit(ctx, bus, t0 + 0.26, 'taiko', 0.54);
  playTsuzumiHit(ctx, bus, t0 + 0.54, 'tsuzumi', 0.32);
  playTsuzumiHit(ctx, bus, t0 + 0.72, 'taiko', 0.48);
  playTsuzumiHit(ctx, bus, t0 + 1.08, 'taiko', 0.52);

  // 3. Sweeping celebratory Yo-scale Koto glissando (D4 -> D6)
  const sweepNotes = [
    293.66, // D4
    329.63, // E4
    392.0, // G4
    440.0, // A4
    493.88, // B4
    587.33, // D5
    659.25, // E5
    783.99, // G5
    880.0, // A5
    1174.66, // D6
  ];
  const sweepStart = t0 + 0.28;
  const step = 0.062;
  sweepNotes.forEach((freq, idx) => {
    const isLast = idx === sweepNotes.length - 1;
    const nt = sweepStart + idx * step;
    const dur = isLast ? 1.6 : 0.72 + idx * 0.03;
    const vol = isLast ? 0.26 : 0.17 + idx * 0.008;
    playKotoPluck(ctx, bus, freq, nt, dur, vol, isLast);
  });

  // Grand triumphant resolving chord (D4 + A4 + D5 + G5 -> A5 + D6)
  const chordAt = t0 + 1.04;
  playKotoPluck(ctx, bus, 293.66, chordAt, 1.75, 0.22, false);
  playKotoPluck(ctx, bus, 440.0, chordAt + 0.03, 1.65, 0.2, false);
  playKotoPluck(ctx, bus, 587.33, chordAt + 0.06, 1.75, 0.24, true);
  playKotoPluck(ctx, bus, 880.0, chordAt + 0.09, 1.65, 0.19, true);
  playKotoPluck(ctx, bus, 1174.66, chordAt + 0.13, 1.55, 0.15, true);

  // 4. Shimmering kagura-suzu cascade
  playSuzuShimmer(ctx, bus, t0 + 0.34, 0.15, true);
  playSuzuShimmer(ctx, bus, t0 + 1.06, 0.16, true);
}

/**
 * Plays a dignified, poetic traditional Japanese closing phrase for defeat (惜敗の調べ).
 * Uses the Miyako-bushi / In-sen scale (都節音階: D-Eb-G-A-Bb-D) with gentle koto yuri vibrato,
 * a deep resonant taiko pulse, and a respectful closing hyoshigi tap.
 */
export function playWafuuDefeatFinale(ctx: AudioContext, dest: AudioNode): void {
  const t0 = ctx.currentTime + 0.02;
  const bus = createShimmerBus(ctx, dest, false);

  // 1. Single deep, dignified taiko strike + soft tsuzumi echo
  playTsuzumiHit(ctx, bus, t0, 'taiko', 0.44);
  playTsuzumiHit(ctx, bus, t0 + 0.36, 'tsuzumi', 0.24);

  // 2. Poetic Miyako-bushi koto phrase (A4 -> G4 -> Eb4 -> D4 -> A4 gentle resolve)
  const phrase: Array<{ freq: number; offset: number; dur: number; vol: number; yuri: boolean }> = [
    { freq: 587.33, offset: 0.12, dur: 0.85, vol: 0.2, yuri: false }, // D5
    { freq: 466.16, offset: 0.28, dur: 0.85, vol: 0.19, yuri: true }, // Bb4
    { freq: 440.0, offset: 0.44, dur: 0.9, vol: 0.2, yuri: false }, // A4
    { freq: 392.0, offset: 0.62, dur: 0.95, vol: 0.19, yuri: false }, // G4
    { freq: 311.13, offset: 0.78, dur: 1.0, vol: 0.18, yuri: true }, // Eb4
    { freq: 293.66, offset: 0.98, dur: 1.45, vol: 0.22, yuri: true }, // D4 (grounding root)
    { freq: 440.0, offset: 1.04, dur: 1.35, vol: 0.14, yuri: false }, // A4 (open fifth hope)
  ];

  for (const n of phrase) {
    playKotoPluck(ctx, bus, n.freq, t0 + n.offset, n.dur, n.vol, n.yuri);
  }

  // 3. Respectful single hyoshigi tap to close the match cleanly
  playHyoshigiClack(ctx, bus, t0 + 0.96, 0.92, 0.36);
}

/**
 * Plays a noble, balanced traditional Japanese finale for a tied match (引き分け・同点首位).
 */
export function playWafuuDrawFinale(ctx: AudioContext, dest: AudioNode): void {
  const t0 = ctx.currentTime + 0.02;
  const bus = createShimmerBus(ctx, dest, false);

  playHyoshigiClack(ctx, bus, t0, 0.98, 0.46);
  playHyoshigiClack(ctx, bus, t0 + 0.16, 0.98, 0.46);
  playTsuzumiHit(ctx, bus, t0 + 0.1, 'tsuzumi', 0.32);
  playTsuzumiHit(ctx, bus, t0 + 0.42, 'taiko', 0.4);

  const notes = [293.66, 392.0, 440.0, 587.33, 659.25, 587.33];
  notes.forEach((freq, idx) => {
    const isLast = idx === notes.length - 1;
    playKotoPluck(
      ctx,
      bus,
      freq,
      t0 + 0.22 + idx * 0.095,
      isLast ? 1.35 : 0.75,
      isLast ? 0.23 : 0.18,
      isLast
    );
  });

  playKotoPluck(ctx, bus, 440.0, t0 + 0.8, 1.25, 0.17, false);
  playSuzuShimmer(ctx, bus, t0 + 0.45, 0.12, false);
}

/**
 * Plays a crisp, celebratory traditional Japanese fanfare when a Historical Mission
 * is accomplished (歴史ミッション達成の調べ): crisp hyoshigi + bright rising koto + suzu chime.
 */
export function playWafuuMissionClearSfx(ctx: AudioContext, dest: AudioNode): void {
  const t0 = ctx.currentTime + 0.015;
  const bus = createShimmerBus(ctx, dest, true);

  // Crisp double hyoshigi clack
  playHyoshigiClack(ctx, bus, t0, 1.12, 0.52);
  playHyoshigiClack(ctx, bus, t0 + 0.11, 1.22, 0.48);

  // Light celebratory ko-tsuzumi accent
  playTsuzumiHit(ctx, bus, t0 + 0.07, 'tsuzumi', 0.34);

  // Bright ascending Yo-scale koto flourish (E5 -> G5 -> A5 -> B5 -> D6 -> E6)
  const notes = [659.25, 783.99, 880.0, 987.77, 1174.66, 1318.51];
  notes.forEach((freq, idx) => {
    const isLast = idx === notes.length - 1;
    playKotoPluck(
      ctx,
      bus,
      freq,
      t0 + 0.15 + idx * 0.055,
      isLast ? 1.1 : 0.58,
      isLast ? 0.24 : 0.17,
      isLast
    );
  });

  // Sparkling kagura-suzu shimmer
  playSuzuShimmer(ctx, bus, t0 + 0.26, 0.15, true);
}

