import { useEffect, useRef, useState, type RefObject } from 'react';
import boardTexture from '../assets/images/board.jpg';
import { selfErase, shell, type Tone } from '../data';

/** Timings, in milliseconds. FADE_MS must match `.wipe` in components.css. */
const GLITCH_MS = 700;
const TYPE_MS = 45;
const SWEEP_MS = 6000;
const FINISH_MS = 800;
const PAUSE_MS = 400;
const FADE_MS = 900;

/** Horizontal felt streaks per swipe. Each one wipes a little more or less. */
const STRIPS = 12;
const MAX_DUST = 500;

type Props = {
  /** The board element, whose texture the eraser leaves behind. */
  board: RefObject<HTMLDivElement | null>;
  /** The whole board is covered: swap the content underneath. */
  onCovered: () => void;
  /** The overlay has faded out and can be removed. */
  onFinished: () => void;
};

type Bar = { top: number; left: number; width: number; height: number; tone: Tone };
type Point = { x: number; y: number };
type Lane = { dir: 1 | -1; y: number; from: number; to: number; alphas: number[]; phase: number };
type Dust = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; color: string };

const BAR_TONES: Tone[] = ['pink', 'blue', 'green', 'white'];
const DUST_TONES: Tone[] = ['white', 'white', 'white', 'yellow', 'pink', 'blue', 'green'];

const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)]!;
const easeInOut = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

function glitchBars(): Bar[] {
  return Array.from({ length: 5 + Math.floor(Math.random() * 5) }, () => ({
    top: Math.random() * 100,
    left: Math.random() * 60 - 10,
    width: 20 + Math.random() * 80,
    height: 2 + Math.random() * 12,
    tone: pick(BAR_TONES),
  }));
}

/**
 * The board erases itself: a short glitch, a typed `rm -rf`, then a chalk
 * eraser sweeps the screen on its own and leaves clean board behind it.
 * Everything is drawn over the page; the page itself is swapped only once
 * it is fully covered.
 */
export function BoardWipe({ board, onCovered, onFinished }: Props) {
  const paintRef = useRef<HTMLCanvasElement>(null);
  const dustRef = useRef<HTMLCanvasElement>(null);
  const eraserRef = useRef<HTMLDivElement>(null);
  const [bars, setBars] = useState<Bar[]>([]);
  const [typed, setTyped] = useState(-1);
  const [progress, setProgress] = useState<number | null>(null);
  const [status, setStatus] = useState('');
  const [fading, setFading] = useState(false);
  const callbacks = useRef({ onCovered, onFinished });

  useEffect(() => {
    callbacks.current = { onCovered, onFinished };
  });

  useEffect(() => {
    const paint = paintRef.current;
    const dust = dustRef.current;
    const eraser = eraserRef.current;
    const boardEl = board.current;
    if (!paint || !dust || !eraser || !boardEl) return;

    const root = document.documentElement;
    root.classList.add('no-scroll');
    let alive = true;
    let raf = 0;
    const timers = new Set<number>();
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          resolve();
        }, ms);
        timers.add(id);
      });
    const nextFrame = () => new Promise<number>((resolve) => (raf = requestAnimationFrame(resolve)));

    async function run(paint: HTMLCanvasElement, dust: HTMLCanvasElement, eraser: HTMLDivElement, boardEl: HTMLDivElement) {
      setStatus(selfErase.erasing);

      // 1. The signal breaks up for a moment.
      const glitchEnd = performance.now() + GLITCH_MS;
      while (performance.now() < glitchEnd) {
        setBars(glitchBars());
        await wait(70);
        if (!alive) return;
      }
      setBars([]);

      // 2. Someone types the command.
      for (let i = 0; i <= selfErase.command.length; i++) {
        setTyped(i);
        await wait(TYPE_MS);
        if (!alive) return;
      }
      await wait(250);
      if (!alive) return;

      // 3. Prepare the canvases over the visible part of the board.
      const vw = root.clientWidth;
      const vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const canvas of [paint, dust]) {
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
        canvas.style.width = `${vw}px`;
        canvas.style.height = `${vh}px`;
      }
      // The eraser's faint strokes add up in an alpha-only mask. Stacking them
      // straight onto the texture would lose colour precision and darken it.
      const mask = document.createElement('canvas');
      mask.width = paint.width;
      mask.height = paint.height;
      const pctx = paint.getContext('2d');
      const dctx = dust.getContext('2d');
      const mctx = mask.getContext('2d');
      if (!pctx || !dctx || !mctx) {
        callbacks.current.onCovered();
        callbacks.current.onFinished();
        return;
      }
      for (const ctx of [pctx, dctx, mctx]) ctx.scale(dpr, dpr);
      mctx.fillStyle = '#fff';

      // Inside the wooden frame only.
      const rect = boardEl.getBoundingClientRect();
      const left = rect.left + boardEl.clientLeft;
      const top = rect.top + boardEl.clientTop;
      const clipX = Math.max(0, left);
      const clipY = Math.max(0, top);
      const clip = {
        x: clipX,
        y: clipY,
        w: Math.min(vw, left + boardEl.clientWidth) - clipX,
        h: Math.min(vh, top + boardEl.clientHeight) - clipY,
      };
      pctx.beginPath();
      pctx.rect(clip.x, clip.y, clip.w, clip.h);
      pctx.clip();

      // Paint with the board itself, lined up with the texture on the page.
      const css = getComputedStyle(root);
      const tone = (name: string) => css.getPropertyValue(`--${name}`).trim();
      let fill: string | CanvasPattern = tone('board');
      const texture = new Image();
      texture.src = boardTexture;
      try {
        await texture.decode();
        const pattern = pctx.createPattern(texture, 'repeat');
        if (pattern) {
          const scale = 1000 / texture.naturalWidth; // background-size: 1000px
          pattern.setTransform(new DOMMatrix([scale, 0, 0, scale, left, top]));
          fill = pattern;
        }
      } catch {
        // Plain board colour if the texture cannot be decoded.
      }
      if (!alive) return;
      pctx.fillStyle = fill;

      // Clean board wherever the mask says it has been wiped.
      const render = () => {
        pctx.globalCompositeOperation = 'source-over';
        pctx.clearRect(0, 0, vw, vh);
        pctx.fillRect(clip.x, clip.y, clip.w, clip.h);
        pctx.globalCompositeOperation = 'destination-in';
        pctx.drawImage(mask, 0, 0, vw, vh);
        pctx.globalCompositeOperation = 'source-over';
      };

      // The eraser swipes left and right, row by row. Its trail is wider than
      // the eraser itself: that is the magic part.
      const W = Math.min(260, Math.max(150, clip.w * 0.26));
      const H = W * 0.45;
      const rows = Math.min(8, Math.max(4, Math.round(clip.h / 150)));
      const band = clip.h / rows;
      const laneMs = SWEEP_MS / rows;
      const lanes: Lane[] = Array.from({ length: rows }, (_, k) => {
        const dir = k % 2 === 0 ? 1 : -1;
        const outLeft = clip.x - W * 0.6;
        const outRight = clip.x + clip.w + W * 0.6;
        return {
          dir,
          y: clip.y + band * (k + 0.5),
          from: dir === 1 ? outLeft : outRight,
          to: dir === 1 ? outRight : outLeft,
          alphas: Array.from({ length: STRIPS }, () => 0.025 + Math.random() * 0.065),
          phase: Math.random() * Math.PI * 2,
        };
      });
      const at = (lane: Lane, u: number): Point => ({
        x: lane.from + (lane.to - lane.from) * u,
        y: lane.y + Math.sin(u * Math.PI * 2 + lane.phase) * band * 0.08,
      });
      const stamp = (lane: Lane, x: number, y: number) => {
        const h = (band * 1.3) / STRIPS;
        const top = y - band * 0.65;
        lane.alphas.forEach((alpha, i) => {
          mctx.globalAlpha = alpha;
          mctx.fillRect(x - W / 2, top + i * h, W, h + 0.5);
        });
      };
      const swipe = (lane: Lane, a: Point, b: Point) => {
        const steps = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 6));
        for (let i = 1; i <= steps; i++) stamp(lane, a.x + ((b.x - a.x) * i) / steps, a.y + ((b.y - a.y) * i) / steps);
      };

      // Chalk dust falls from the felt.
      const dustColours = DUST_TONES.map(tone);
      const particles: Dust[] = [];
      const shed = (p: Point, dir: number) => {
        for (let i = 0; i < 4; i++) {
          particles.push({
            x: p.x + (Math.random() - 0.5) * W * 0.9,
            y: p.y + H * 0.35,
            vx: -dir * (20 + Math.random() * 70),
            vy: Math.random() * 40 - 10,
            age: 0,
            life: 0.8 + Math.random() * 0.8,
            size: 1 + Math.random() * 2,
            color: pick(dustColours),
          });
        }
        if (particles.length > MAX_DUST) particles.splice(0, particles.length - MAX_DUST);
      };
      const drawDust = (dt: number) => {
        dctx.clearRect(0, 0, vw, vh);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i]!;
          p.age += dt;
          if (p.age >= p.life) {
            particles.splice(i, 1);
            continue;
          }
          p.vy += 520 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          dctx.globalAlpha = 0.85 * (1 - p.age / p.life);
          dctx.fillStyle = p.color;
          dctx.fillRect(p.x, p.y, p.size, p.size);
        }
      };

      // 4. Sweep.
      eraser.style.width = `${W}px`;
      eraser.style.height = `${H}px`;
      eraser.style.opacity = '1';
      const start = performance.now();
      let last = start;
      let index = 0;
      let prev = at(lanes[0]!, 0);
      let shown = -1;
      for (;;) {
        const now = await nextFrame();
        if (!alive) return;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const elapsed = now - start;

        // Finish the rows the eraser has already left.
        const row = Math.min(rows - 1, Math.floor(elapsed / laneMs));
        while (index < row) {
          swipe(lanes[index]!, prev, at(lanes[index]!, 1));
          index++;
          prev = at(lanes[index]!, 0);
        }
        const lane = lanes[index]!;
        const u = easeInOut(Math.min(1, (elapsed - index * laneMs) / laneMs));
        const pos = at(lane, u);
        swipe(lane, prev, pos);
        prev = pos;
        render();

        const tilt = lane.dir * 4 + Math.sin(u * Math.PI * 3 + lane.phase) * 2;
        eraser.style.transform = `translate(${pos.x - W / 2}px, ${pos.y - H / 2}px) rotate(${tilt}deg)`;
        if (pos.x > clip.x && pos.x < clip.x + clip.w) shed(pos, lane.dir);
        drawDust(dt);

        const pct = Math.min(99, Math.floor((elapsed / SWEEP_MS) * 100));
        if (pct !== shown) {
          shown = pct;
          setProgress(pct);
        }
        if (elapsed >= SWEEP_MS) break;
      }

      // 5. The last chalk ghosts fade away.
      eraser.style.opacity = '0';
      let covered = 0;
      const finishStart = performance.now();
      last = finishStart;
      for (;;) {
        const now = await nextFrame();
        if (!alive) return;
        drawDust(Math.min(0.05, (now - last) / 1000));
        last = now;
        const p = Math.min(1, (now - finishStart) / FINISH_MS);
        const target = easeInOut(p);
        mctx.globalAlpha = covered >= 1 ? 1 : (target - covered) / (1 - covered);
        mctx.fillRect(clip.x, clip.y, clip.w, clip.h);
        covered = target;
        render();
        if (p >= 1) break;
      }
      dctx.clearRect(0, 0, vw, vh);
      setProgress(100);

      // 6. Swap the page underneath, then lift the overlay.
      callbacks.current.onCovered();
      await wait(PAUSE_MS);
      if (!alive) return;
      setFading(true);
      await wait(FADE_MS);
      if (!alive) return;
      callbacks.current.onFinished();
    }

    void run(paint, dust, eraser, boardEl);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      timers.forEach((id) => window.clearTimeout(id));
      root.classList.remove('no-scroll');
    };
  }, [board]);

  return (
    <div className={`wipe${fading ? ' wipe--fading' : ''}`}>
      <canvas ref={paintRef} className="wipe__canvas" aria-hidden="true" />
      <canvas ref={dustRef} className="wipe__canvas" aria-hidden="true" />

      {bars.map((bar, i) => (
        <div
          key={i}
          className={`wipe__bar tone-${bar.tone}`}
          aria-hidden="true"
          style={{ top: `${bar.top}%`, left: `${bar.left}%`, width: `${bar.width}%`, height: bar.height }}
        />
      ))}

      <div ref={eraserRef} className="wipe__eraser" aria-hidden="true">
        <svg viewBox="0 0 200 90" preserveAspectRatio="none">
          <path className="eraser__felt" d="M6 55 C60 51 140 51 194 55 L192 81 C140 86 60 86 8 82 Z" />
          <path
            className="eraser__wood"
            d="M14 10 C60 4 140 4 186 10 C190 26 190 44 188 58 C140 61 60 61 12 58 C10 42 10 26 14 10 Z"
          />
          <path className="eraser__grain" d="M34 25 C80 21 120 22 166 26 M30 39 C80 36 120 37 170 40" />
          <path className="eraser__dust" d="M20 70 L34 71 M48 74 L70 73 M88 71 L96 71 M110 75 L140 74 M156 70 L178 71" />
          <path
            className="eraser__line"
            d="M14 10 C60 4 140 4 186 10 C190 26 190 44 188 58 C140 61 60 61 12 58 C10 42 10 26 14 10 Z M6 55 C60 51 140 51 194 55 L192 81 C140 86 60 86 8 82 Z"
          />
        </svg>
      </div>

      {typed >= 0 && (
        <div className="wipe__term" aria-hidden="true">
          <p>
            <span className="wipe__prompt">{shell.prompt}</span> {selfErase.command.slice(0, typed)}
            {progress === null && <span className="wipe__cursor" />}
          </p>
          {progress !== null && (
            <p className="wipe__status">
              {progress < 100 ? `${selfErase.progress} ${progress}%` : selfErase.done}
            </p>
          )}
        </div>
      )}

      <p className="visually-hidden" role="status">
        {status}
      </p>
    </div>
  );
}
