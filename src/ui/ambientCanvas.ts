type ParticleShape = 'mote' | 'petal' | 'leaf' | 'goldleaf' | 'sparkle';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  rot: number;
  vrot: number;
  rotX: number;
  vrotX: number;
  rotY: number;
  vrotY: number;
  swayPhase: number;
  swayAmp: number;
  swaySpeed: number;
  gravity: number;
  color: string;
  shape: ParticleShape;
  el: HTMLSpanElement;
}

interface ScrollParticle {
  x: number;
  y: number;
  vy: number;
  vxBase: number;
  size: number;
  rot: number;
  vrot: number;
  rotX: number;
  vrotX: number;
  rotY: number;
  vrotY: number;
  swayPhase: number;
  swayAmp: number;
  swaySpeed: number;
  twinklePhase: number;
  baseAlpha: number;
  shape: 'goldleaf' | 'sparkle' | 'petal' | 'confetti_red' | 'confetti_white';
  el: HTMLSpanElement;
}

const GOLD_LEAF_GRADIENTS = [
  'linear-gradient(135deg, #fffbe0 0%, #ffd859 34%, #e59e1a 72%, #fff2b2 100%)',
  'linear-gradient(145deg, #ffefc2 0%, #f5b935 42%, #c4760e 82%, #ffe388 100%)',
  'linear-gradient(125deg, #ffffff 0%, #ffe999 38%, #dfb042 76%, #fff8dc 100%)',
  'linear-gradient(150deg, #ffe394 0%, #d99526 48%, #a6620c 86%, #ffd873 100%)',
];

const FLAKE_SHAPE_CLASSES = ['shape-a', 'shape-b', 'shape-c'];
const PETAL_COLORS = ['#ffb7c5', '#ffd6e0', '#ffe3ec', '#ffc4d4'];

/**
 * Pure DOM ambient & celebration scroll particle layer (golden motes, 3D-fluttering
 * gold leaf flakes, golden sparkles, sakura petals, and celebratory red/white confetti).
 * Avoids full-screen <canvas> layers that can trigger WebKit/Safari compositing occlusion.
 */
export class AmbientTableCanvas {
  private container: HTMLElement;
  private width = 1280;
  private height = 720;
  private rafId = 0;
  private lastTime = 0;
  private paused = false;
  private motes: Particle[] = [];
  private bursts: Particle[] = [];
  private scrollParticles: ScrollParticle[] = [];
  private scrollTime = 0;
  private resizeHandler: () => void;

  constructor(container: HTMLElement) {
    this.container = container;
    this.container.innerHTML = '';

    this.resizeHandler = () => this.resize();
    window.addEventListener('resize', this.resizeHandler);
    window.addEventListener('orientationchange', this.resizeHandler);
    this.resize();
    this.seedMotes();
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  public resize(): void {
    const vw = document.documentElement.clientWidth || window.innerWidth || 1280;
    const vh = document.documentElement.clientHeight || window.innerHeight || 720;
    this.width = Math.max(320, vw);
    this.height = Math.max(320, vh);
  }

  private createEl(shape: ParticleShape, size: number, color: string, variantIdx = 0): HTMLSpanElement {
    const el = document.createElement('span');
    el.className = `ambient-particle is-${shape}`;
    const w =
      shape === 'mote'
        ? size * 2
        : shape === 'sparkle'
        ? size * 0.9
        : size;
    const h =
      shape === 'mote'
        ? size * 2
        : shape === 'petal'
        ? size * 0.65
        : shape === 'goldleaf'
        ? size * (0.72 + (variantIdx % 3) * 0.14)
        : shape === 'sparkle'
        ? size * 0.9
        : size * 0.72;
    el.style.width = `${w.toFixed(1)}px`;
    el.style.height = `${h.toFixed(1)}px`;
    if (shape === 'goldleaf') {
      el.style.background = GOLD_LEAF_GRADIENTS[variantIdx % GOLD_LEAF_GRADIENTS.length];
    } else {
      el.style.backgroundColor = color;
    }
    this.container.appendChild(el);
    return el;
  }

  private seedMotes(): void {
    for (const m of this.motes) m.el.remove();
    this.motes = [];
    for (let i = 0; i < 24; i++) {
      const size = 1.5 + Math.random() * 2.4;
      const color = '#f7d78c';
      const el = this.createEl('mote', size, color);
      this.motes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 10,
        vy: -5 - Math.random() * 12,
        size,
        alpha: 0.18 + Math.random() * 0.34,
        life: Math.random() * 10,
        maxLife: 10,
        rot: 0,
        vrot: 0,
        rotX: 0,
        vrotX: 0,
        rotY: 0,
        vrotY: 0,
        swayPhase: 0,
        swayAmp: 0,
        swaySpeed: 0,
        gravity: 0,
        color,
        shape: 'mote',
        el,
      });
    }
    this.render();
  }

  /**
   * Mounts shimmering 3D-fluttering gold leaf flakes, golden sparkles, and sakura petals
   * directly into the celebration scroll's back & foreground layers (pointer-events: none).
   * Particles are pre-seeded across the viewport so the luxury effect is immediately visible.
   */
  public mountScrollFx(
    backContainer: HTMLElement | null,
    fgContainer: HTMLElement | null,
    isGrand: boolean
  ): void {
    this.clearScrollFx();
    this.scrollTime = 0;

    if (backContainer) {
      backContainer.innerHTML = '';
      const backCount = isGrand ? 46 : 32;
      for (let i = 0; i < backCount; i++) {
        const mod = i % 7;
        const shape: 'goldleaf' | 'sparkle' | 'petal' =
          mod <= 3 ? 'goldleaf' : mod === 4 ? 'sparkle' : 'petal';
        this.spawnScrollParticle(backContainer, shape, i, isGrand, false);
      }
    }

    if (fgContainer) {
      fgContainer.innerHTML = '';
      const fgCount = isGrand ? 18 : 12;
      for (let i = 0; i < fgCount; i++) {
        const shape: 'goldleaf' | 'sparkle' = i % 3 === 2 ? 'sparkle' : 'goldleaf';
        this.spawnScrollParticle(fgContainer, shape, i + 100, isGrand, true);
      }
    }

    this.renderScrollParticles();
  }

  /**
   * Mounts celebratory or poetic traditional Japanese particles on the final result screen
   * (金箔・桜吹雪・紅白紙吹雪).
   */
  public mountGameOverFx(
    backContainer: HTMLElement | null,
    fgContainer: HTMLElement | null,
    outcome: 'victory' | 'defeat' | 'draw'
  ): void {
    this.clearScrollFx();
    this.scrollTime = 0;

    const isVictory = outcome === 'victory';
    const isDefeat = outcome === 'defeat';

    if (backContainer) {
      backContainer.innerHTML = '';
      const backCount = isVictory ? 54 : isDefeat ? 26 : 38;
      for (let i = 0; i < backCount; i++) {
        let shape: ScrollParticle['shape'];
        if (isVictory) {
          const mod = i % 9;
          shape =
            mod <= 3
              ? 'goldleaf'
              : mod === 4 || mod === 5
              ? 'petal'
              : mod === 6
              ? 'confetti_red'
              : mod === 7
              ? 'confetti_white'
              : 'sparkle';
        } else if (isDefeat) {
          const mod = i % 5;
          shape = mod === 0 ? 'goldleaf' : 'petal';
        } else {
          const mod = i % 6;
          shape = mod <= 2 ? 'goldleaf' : mod === 3 ? 'sparkle' : 'petal';
        }
        this.spawnScrollParticle(backContainer, shape, i, isVictory, false);
      }
    }

    if (fgContainer) {
      fgContainer.innerHTML = '';
      const fgCount = isVictory ? 20 : isDefeat ? 8 : 12;
      for (let i = 0; i < fgCount; i++) {
        const shape: ScrollParticle['shape'] = isDefeat
          ? 'petal'
          : i % 4 === 0
          ? 'confetti_red'
          : i % 4 === 1
          ? 'sparkle'
          : 'goldleaf';
        this.spawnScrollParticle(fgContainer, shape, i + 200, isVictory, true);
      }
    }

    this.renderScrollParticles();
  }

  private spawnScrollParticle(
    host: HTMLElement,
    shape: ScrollParticle['shape'],
    idx: number,
    isGrand: boolean,
    isForeground: boolean
  ): void {
    const el = document.createElement('span');
    let w: number;
    let h: number;

    if (shape === 'goldleaf') {
      w = (isGrand ? 11 : 9) + (idx % 5) * 3.2;
      h = Math.round(w * (0.68 + (idx % 3) * 0.15));
      el.className = `scroll-gold-flake ${FLAKE_SHAPE_CLASSES[idx % FLAKE_SHAPE_CLASSES.length]}${
        isForeground ? ' is-fg' : ''
      }`;
      el.style.background = GOLD_LEAF_GRADIENTS[idx % GOLD_LEAF_GRADIENTS.length];
    } else if (shape === 'sparkle') {
      w = (isGrand ? 9 : 7) + (idx % 3) * 3;
      h = w;
      el.className = `scroll-gold-sparkle${isForeground ? ' is-fg' : ''}`;
    } else if (shape === 'confetti_red' || shape === 'confetti_white') {
      w = 9 + (idx % 4) * 2.5;
      h = Math.round(w * 0.56);
      el.className = `scroll-confetti ${shape === 'confetti_red' ? 'is-kouhaku-red' : 'is-kouhaku-white'}`;
    } else {
      w = 10 + (idx % 4) * 3;
      h = Math.round(w * 0.65);
      el.className = 'scroll-confetti is-petal';
      el.style.backgroundColor = PETAL_COLORS[idx % PETAL_COLORS.length];
    }

    el.style.width = `${Math.round(w)}px`;
    el.style.height = `${Math.round(h)}px`;
    host.appendChild(el);

    // Distribute richly around the scroll margins AND across the full viewport
    let xPct: number;
    if (isForeground) {
      xPct = 0.05 + ((idx * 0.19 + Math.random() * 0.08) % 0.9);
    } else {
      const side = idx % 2 === 0;
      const inMargin = idx % 4 !== 0;
      xPct = inMargin
        ? side
          ? 0.02 + Math.random() * 0.22
          : 0.76 + Math.random() * 0.22
        : 0.24 + Math.random() * 0.52;
    }

    const y = Math.random() * (this.height + 60) - 30;
    const isFlutter = shape === 'goldleaf' || shape === 'confetti_red' || shape === 'confetti_white';
    const vy =
      shape === 'goldleaf'
        ? (isGrand ? 46 : 38) + Math.random() * 44
        : shape === 'confetti_red' || shape === 'confetti_white'
        ? 54 + Math.random() * 46
        : shape === 'sparkle'
        ? 28 + Math.random() * 34
        : 44 + Math.random() * 38;

    this.scrollParticles.push({
      x: xPct * this.width,
      y,
      vy,
      vxBase: (Math.random() - 0.5) * 18,
      size: w,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * (isFlutter ? 150 : 180),
      rotX: Math.random() * 360,
      vrotX: isFlutter ? (Math.random() > 0.5 ? 1 : -1) * (95 + Math.random() * 145) : 0,
      rotY: Math.random() * 360,
      vrotY: isFlutter ? (Math.random() > 0.5 ? 1 : -1) * (110 + Math.random() * 160) : 0,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: isFlutter ? 28 + Math.random() * 32 : shape === 'petal' ? 24 : 14,
      swaySpeed: 1.4 + Math.random() * 1.6,
      twinklePhase: Math.random() * Math.PI * 2,
      baseAlpha: isForeground ? (shape === 'sparkle' ? 0.92 : 0.84) : 0.94,
      shape,
      el,
    });
  }

  public clearScrollFx(): void {
    for (const sp of this.scrollParticles) {
      sp.el.remove();
    }
    this.scrollParticles = [];
  }

  public triggerBurst(kind: 'gold' | 'sakura' | 'connection' | 'grand_connection'): void {
    const cx = this.width * 0.5;
    const cy = this.height * 0.44;
    const isGrand = kind === 'grand_connection';
    const isConn = kind === 'connection' || isGrand;
    const goldColors = ['#ffd166', '#f4a261', '#ffe8a3', '#fff4cc'];

    // Cap active burst DOM nodes for smooth Safari/mobile performance
    const cap = isGrand ? 72 : isConn ? 56 : 44;
    while (this.bursts.length > cap) {
      const oldest = this.bursts.shift();
      oldest?.el.remove();
    }

    const count = isGrand ? 56 : isConn ? 42 : 30;
    for (let i = 0; i < count; i++) {
      let shape: ParticleShape;
      if (isConn) {
        const mod = i % 7;
        shape = mod <= 3 ? 'goldleaf' : mod === 4 ? 'sparkle' : 'petal';
      } else if (kind === 'sakura') {
        shape = i % 4 === 0 ? 'goldleaf' : 'petal';
      } else {
        shape = i % 3 === 0 ? 'sparkle' : 'goldleaf';
      }

      const ang = Math.random() * Math.PI * 2;
      const spd =
        shape === 'goldleaf'
          ? (isGrand ? 95 : 70) + Math.random() * (isGrand ? 240 : 195)
          : (isGrand ? 110 : 80) + Math.random() * (isGrand ? 260 : 220);

      const size =
        shape === 'goldleaf'
          ? (isGrand ? 8 : 6.5) + Math.random() * 10
          : shape === 'sparkle'
          ? 5 + Math.random() * 6
          : (isGrand ? 7 : 6) + Math.random() * 7;

      const color =
        shape === 'petal'
          ? PETAL_COLORS[i % PETAL_COLORS.length]
          : shape === 'sparkle'
          ? '#fff6cc'
          : goldColors[i % goldColors.length];

      const el = this.createEl(shape, size, color, i);
      const isGoldFlake = shape === 'goldleaf';

      this.bursts.push({
        x: cx + (Math.random() - 0.5) * (isConn ? 260 : 140),
        y: cy + (Math.random() - 0.5) * (isConn ? 90 : 70),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (isConn ? 95 : 65),
        size,
        alpha: 0.98,
        life: 0,
        maxLife: (isGoldFlake ? (isGrand ? 2.6 : 2.2) : isConn ? 1.9 : 1.5) + Math.random() * 1.0,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * (isGoldFlake ? 260 : 320),
        rotX: Math.random() * 180,
        vrotX: isGoldFlake ? (Math.random() - 0.5) * 420 : 0,
        rotY: Math.random() * 180,
        vrotY: isGoldFlake ? (Math.random() - 0.5) * 460 : 0,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: isGoldFlake ? 26 + Math.random() * 34 : shape === 'petal' ? 18 : 8,
        swaySpeed: 2.2 + Math.random() * 2.4,
        gravity: isGoldFlake ? 78 : shape === 'sparkle' ? 42 : 115,
        color,
        shape,
        el,
      });
    }
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public step(dt: number): void {
    const clamped = Math.min(dt, 0.05);
    this.scrollTime += clamped;

    for (const m of this.motes) {
      m.x += m.vx * clamped;
      m.y += m.vy * clamped;
      if (m.y < -12) {
        m.y = this.height + 12;
        m.x = Math.random() * this.width;
      }
      if (m.x < -12) m.x = this.width + 12;
      if (m.x > this.width + 12) m.x = -12;
    }

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const p = this.bursts[i];
      p.life += clamped;
      if (p.life >= p.maxLife) {
        p.el.remove();
        this.bursts.splice(i, 1);
        continue;
      }
      const drag = p.shape === 'goldleaf' ? 0.955 : 0.97;
      p.vx *= drag;
      p.vy += p.gravity * clamped;
      const swayOffset =
        p.swayAmp > 0 ? Math.sin(p.swayPhase + p.life * p.swaySpeed) * p.swayAmp * clamped : 0;
      p.x += p.vx * clamped + swayOffset;
      p.y += p.vy * clamped;
      p.rot += p.vrot * clamped;
      if (p.shape === 'goldleaf') {
        p.rotX += p.vrotX * clamped;
        p.rotY += p.vrotY * clamped;
      }
      const progress = p.life / p.maxLife;
      const baseAlpha = progress > 0.65 ? Math.max(0, (1 - progress) / 0.35) : 1;
      if (p.shape === 'sparkle') {
        p.alpha = baseAlpha * (0.5 + 0.5 * Math.sin(p.life * 14 + p.swayPhase));
      } else if (p.shape === 'goldleaf') {
        const glint = 0.72 + 0.28 * Math.abs(Math.cos((p.rotY * Math.PI) / 180));
        p.alpha = baseAlpha * glint;
      } else {
        p.alpha = baseAlpha;
      }
    }

    for (const sp of this.scrollParticles) {
      sp.y += sp.vy * clamped;
      sp.x +=
        (sp.vxBase + Math.sin(sp.swayPhase + this.scrollTime * sp.swaySpeed) * sp.swayAmp) * clamped;
      sp.rot += sp.vrot * clamped;
      if (sp.shape === 'goldleaf' || sp.shape === 'confetti_red' || sp.shape === 'confetti_white') {
        sp.rotX += sp.vrotX * clamped;
        sp.rotY += sp.vrotY * clamped;
      }
      if (sp.y > this.height + 28) {
        sp.y = -24;
        sp.x = Math.random() * this.width;
      }
      if (sp.x < -30) sp.x = this.width + 24;
      if (sp.x > this.width + 30) sp.x = -24;
    }

    this.render();
    this.renderScrollParticles();
  }

  private render(): void {
    for (const m of this.motes) {
      m.el.style.opacity = m.alpha.toFixed(2);
      m.el.style.transform = `translate3d(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px, 0)`;
    }
    for (const p of this.bursts) {
      p.el.style.opacity = p.alpha.toFixed(2);
      if (p.shape === 'goldleaf') {
        p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotateX(${p.rotX.toFixed(0)}deg) rotateY(${p.rotY.toFixed(0)}deg) rotateZ(${p.rot.toFixed(0)}deg)`;
      } else {
        p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.rot.toFixed(1)}deg)`;
      }
    }
  }

  private renderScrollParticles(): void {
    for (const sp of this.scrollParticles) {
      const edgeFade =
        sp.y < 36
          ? Math.max(0.15, (sp.y + 24) / 60)
          : sp.y > this.height - 64
          ? Math.max(0, (this.height + 20 - sp.y) / 84)
          : 1;

      if (sp.shape === 'goldleaf' || sp.shape === 'confetti_red' || sp.shape === 'confetti_white') {
        // Metallic shimmer / flutter as the flake turns in 3D space
        const glint = 0.68 + 0.32 * Math.abs(Math.cos((sp.rotY * Math.PI) / 180));
        sp.el.style.opacity = (sp.baseAlpha * edgeFade * glint).toFixed(2);
        sp.el.style.transform = `translate3d(${sp.x.toFixed(1)}px, ${sp.y.toFixed(1)}px, 0) rotateX(${sp.rotX.toFixed(0)}deg) rotateY(${sp.rotY.toFixed(0)}deg) rotateZ(${sp.rot.toFixed(0)}deg)`;
      } else if (sp.shape === 'sparkle') {
        const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(this.scrollTime * 4.5 + sp.twinklePhase));
        const sc = 0.72 + 0.45 * twinkle;
        sp.el.style.opacity = (sp.baseAlpha * edgeFade * twinkle).toFixed(2);
        sp.el.style.transform = `translate3d(${sp.x.toFixed(1)}px, ${sp.y.toFixed(1)}px, 0) rotate(${sp.rot.toFixed(0)}deg) scale(${sc.toFixed(2)})`;
      } else {
        sp.el.style.opacity = (sp.baseAlpha * edgeFade * 0.88).toFixed(2);
        sp.el.style.transform = `translate3d(${sp.x.toFixed(1)}px, ${sp.y.toFixed(1)}px, 0) rotate(${sp.rot.toFixed(0)}deg)`;
      }
    }
  }

  private loop = (now: number): void => {
    const dt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    if (!this.paused) {
      this.step(dt);
    }
    this.rafId = requestAnimationFrame(this.loop);
  };

  public destroy(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resizeHandler);
    window.removeEventListener('orientationchange', this.resizeHandler);
    this.clearScrollFx();
    this.container.innerHTML = '';
  }
}
