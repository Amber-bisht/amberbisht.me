import { useEffect, useRef, useState } from 'react';

const SPRITE_SHEETS = Array.from(
  { length: 7 },
  (_, i) => `/footer/crowd/crowd-${String(i + 1).padStart(2, '0')}.webp`
);

const TOTAL_SPRITES = 105;

function getSpriteScale(index: number): number {
  if (index >= 60 && index < 75) return 0.7;
  if (index >= 75 && index < 90) return 0.95;
  return 1;
}

interface Pedestrian {
  cell: number;
  layer: number;
  h: number;
  w: number;
  baseline: number;
  speed: number;
  phase: number;
  direction: 1 | -1;
}

export default function FooterCrowd() {
  const sceneRef = useRef<HTMLButtonElement>(null);
  const backCanvasRef = useRef<HTMLCanvasElement>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);

  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);

  const stateRef = useRef({
    paused: false,
    reduced: false,
    sync: () => { },
  });

  useEffect(() => {
    stateRef.current.paused = paused;
    stateRef.current.reduced = reducedMotion;
    stateRef.current.sync();
  }, [paused, reducedMotion]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    const canvases = [backCanvasRef.current, frontCanvasRef.current];
    const contexts = canvases.map((c) => c?.getContext('2d') ?? null);

    if (!scene || !canvases[0] || !canvases[1] || !contexts[0] || !contexts[1]) {
      return;
    }

    const ctrl = stateRef.current;
    const images = SPRITE_SHEETS.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    let disposed = false;
    let decoded = false;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let elapsed = 0;
    let lastTs = 0;
    let rafId = 0;
    let maxSpriteWidth = 0;
    let travelWidth = 0;
    let crowd: Pedestrian[] = [];

    const hash = (seed: number) => {
      const val = 43758.5453 * Math.sin(127.1 * seed + 311.7);
      return val - Math.floor(val);
    };

    const drawFrame = () => {
      contexts.forEach((ctx) => {
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);
      });

      crowd.forEach((p) => {
        const progress = p.phase + (elapsed * p.speed) / 10;
        const cycle = Math.floor(progress);
        const t = progress - cycle;
        const spriteIdx = (p.cell + 37 * cycle) % TOTAL_SPRITES;
        const sheet = images[Math.floor(spriteIdx / 15)];
        if (!sheet.naturalWidth || !sheet.naturalHeight) return;

        const cellW = sheet.naturalWidth / 5;
        const cellH = sheet.naturalHeight / 3;
        const localIdx = spriteIdx % 15;
        const x = (p.direction === 1 ? t : 1 - t) * travelWidth - maxSpriteWidth;
        const bob = (1 - Math.cos((elapsed * p.speed + 10 * p.phase) * Math.PI * 4)) * 5;
        const scale = getSpriteScale(spriteIdx);
        const ctx = contexts[p.layer];
        if (!ctx) return;

        ctx.save();
        ctx.translate(x, p.baseline + p.h * (1 - scale) - bob);
        ctx.scale(p.direction, 1);
        ctx.drawImage(
          sheet,
          (localIdx % 5) * cellW,
          Math.floor(localIdx / 5) * cellH,
          cellW,
          cellH,
          (-p.w * scale) / 2,
          0,
          p.w * scale,
          p.h * scale
        );
        ctx.restore();
      });
    };

    const tick = (ts: number) => {
      if (lastTs) {
        elapsed += Math.min((ts - lastTs) / 1000, 0.05);
      }
      lastTs = ts;
      drawFrame();
      rafId = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastTs = 0;
      if (decoded && !disposed) {
        drawFrame();
        if (isVisible && !document.hidden && !ctrl.paused && !ctrl.reduced) {
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    ctrl.sync = sync;

    const layout = () => {
      if (!decoded || disposed) return;
      const w = scene.clientWidth;
      const h = scene.clientHeight;
      if (w === width && h === height) return;

      width = w;
      height = h;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const portrait = scene.querySelector('img');
      const portraitHeight = portrait ? portrait.getBoundingClientRect().height : 310;

      canvases.forEach((canvas) => {
        if (!canvas) return;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      });

      const isDesktop = width >= 600;
      const ratio = Math.min(1, (portraitHeight || 310) / 310);
      const densityFactor = width / (1440 * ratio);
      const counts = isDesktop
        ? [25, 16]
        : [Math.max(9, Math.round(25 * densityFactor)), Math.max(6, Math.round(16 * densityFactor))];
      const total = counts[0] + counts[1];

      crowd = Array.from({ length: total }, (_, idx): Pedestrian => {
        const lane = idx < counts[0] ? 0 : 1;
        const laneIndex = idx - (lane === 0 ? 0 : counts[0]);
        const laneCount = counts[lane];
        const spriteH = (lane === 1 ? 250 + 30 * hash(idx + 8) : 170 + 35 * hash(idx + 8)) * ratio;
        const baseline =
          lane === 0
            ? height - portraitHeight - 12 + 24 * hash(idx + 4)
            : height - spriteH + 30 * ratio + 15 * hash(idx + 4);
        const cell = (37 * Math.floor((TOTAL_SPRITES * idx) / total)) % TOTAL_SPRITES;
        const speed = (lane === 0 ? 0.7 : 1.05) * (0.88 + 0.24 * hash(idx + 97));

        return {
          cell,
          layer: lane > 0 || laneIndex % 3 === 0 ? 1 : 0,
          h: spriteH,
          w: 0.8 * spriteH,
          baseline,
          speed,
          phase: (laneIndex + 0.85 * hash(idx + 41)) / laneCount,
          direction: lane === 1 ? -1 : 1,
        };
      }).sort((a, b) => a.baseline - b.baseline);

      maxSpriteWidth = crowd.length ? Math.max(...crowd.map((p) => p.w)) : 0;
      travelWidth = width + 2 * maxSpriteWidth;
      sync();
    };

    const supportsContentVisibility = 'contentVisibility' in document.documentElement.style;

    const handleContentVisibility = (event: Event) => {
      const cvEvent = event as Event & { skipped?: boolean };
      isVisible = !cvEvent.skipped;
      sync();
    };

    let io: IntersectionObserver | null = null;
    if (supportsContentVisibility) {
      scene.addEventListener('contentvisibilityautostatechange', handleContentVisibility);
    } else {
      io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? false;
          sync();
        },
        { rootMargin: '80px' }
      );
      io.observe(scene);
    }

    const ro = new ResizeObserver(layout);
    ro.observe(scene);
    document.addEventListener('visibilitychange', sync);

    Promise.all(images.map((img) => img.decode()))
      .then(() => {
        if (disposed) return;
        decoded = true;
        layout();
        setReady(true);
      })
      .catch(() => { });

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (supportsContentVisibility) {
        scene.removeEventListener('contentvisibilityautostatechange', handleContentVisibility);
      }
      io?.disconnect();
      ro.disconnect();
      ctrl.sync = () => { };
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <button
      ref={sceneRef}
      type="button"
      className="footer-crowd-scene"
      disabled={reducedMotion}
      onClick={() => setPaused((p) => !p)}
      aria-label={paused ? 'AMBER. Resume crowd animation' : 'AMBER. Pause crowd animation'}
      data-cast-size={TOTAL_SPRITES}
      data-ready={ready}
    >
      <span className="footer-crowd-name" aria-hidden="true">
        AMBER.
      </span>
      <canvas ref={backCanvasRef} className="footer-crowd-layer footer-crowd-back" aria-hidden="true" />
      <img
        className="footer-crowd-portrait"
        src="/footer/portrait.webp"
        alt=""
        width={375}
        height={500}
        loading="lazy"
      />
      <canvas ref={frontCanvasRef} className="footer-crowd-layer footer-crowd-front" aria-hidden="true" />
    </button>
  );
}
