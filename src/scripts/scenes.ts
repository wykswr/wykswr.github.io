/**
 * Small pixel-art illustrations, one per project, drawn on a low-resolution canvas.
 * They are decorative: each one shows the idea of the project, not real data.
 */
const C = {
  bg: '#0d1219',
  line: '#30363d',
  rule: '#21262d',
  faint: '#6e7681',
  dim: '#8b949e',
  bright: '#f0f6fc',
  green: '#5ee38f',
  leaf: '#3fb56f',
  amber: '#ffc266',
  pink: '#ff8fa3',
  rose: '#c2546b',
  plum: '#5c2a42',
};

interface View {
  g: CanvasRenderingContext2D;
  w: number;
  h: number;
  /** Seconds since the scene started. */
  t: number;
  /** Pointer position in scene pixels, while the visitor hovers. */
  p: { x: number; y: number } | null;
}
type Scene = (v: View) => void;

const hash = (a: number, b = 0) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ease = (v: number) => v * v * (3 - 2 * v);

const rect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c: string) => {
  g.fillStyle = c;
  g.fillRect(Math.round(x), Math.round(y), w, h);
};
const frame = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c: string) => {
  rect(g, x, y, w, 1, c);
  rect(g, x, y + h - 1, w, 1, c);
  rect(g, x, y, 1, h, c);
  rect(g, x + w - 1, y, 1, h, c);
};
const line = (g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, c: string) => {
  const n = Math.max(1, Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let i = 0; i <= n; i++) rect(g, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, 1, 1, c);
};
const bitmap = (g: CanvasRenderingContext2D, x: number, y: number, rows: string[], c: string) =>
  rows.forEach((r, j) => [...r].forEach((ch, i) => ch === '#' && rect(g, x + i, y + j, 1, 1, c)));

const ICONS = [
  ['#######', '#.....#', '#.###.#', '#.....#', '#.###.#', '#.....#', '#######'], // article
  ['.......', '#######', '##...##', '#.#.#.#', '#..#..#', '#######', '.......'], // newsletter
  ['..###..', '..###..', '#.###.#', '#.###.#', '.#...#.', '..###..', '...#...'], // podcast
  ['.#.....', '.###...', '.#####.', '.######', '.#####.', '.###...', '.#.....'], // video
];

/** Many sources flowing into one story that keeps growing. */
const snappio: Scene = ({ g, w, h, t }) => {
  const mid = Math.round(h / 2);
  const n = h < 30 ? 3 : 4;
  const a = 16;
  const b = Math.round(w * 0.42);
  const rowY = (i: number) => Math.round(((i + 0.5) * h) / n);
  const pathY = (i: number, x: number) =>
    x < a ? rowY(i) : x > b ? mid : Math.round(rowY(i) + (mid - rowY(i)) * ease((x - a) / (b - a)));
  const tint = [C.amber, C.pink, C.green, C.bright];
  for (let i = 0; i < n; i++) {
    bitmap(g, 4, rowY(i) - 3, ICONS[i], tint[i]);
    for (let x = a; x < b; x += 2) rect(g, x, pathY(i, x), 1, 1, C.line);
    for (let k = 0; k < 2; k++) {
      const q = (t * 0.28 + hash(i, 3) + k / 2) % 1;
      const x = a + q * (b - a);
      rect(g, x, pathY(i, x) - 1, 3, 2, tint[i]);
    }
  }
  const gap = Math.max(14, Math.round((w - b) / 7));
  const total = Math.floor((w - b - 8) / gap);
  const cycle = (t * 0.7) % (total + 3);
  rect(g, b, mid, Math.min(w - b - 4, cycle * gap), 1, C.leaf);
  for (let i = 0; i < total; i++) {
    const age = cycle - i - 0.6;
    if (age < 0) continue;
    const x = b + 6 + i * gap;
    const up = i % 2 === 0;
    const s = age < 0.25 ? 2 : 1;
    rect(g, x - s, mid - s, s * 2 + 1, s * 2 + 1, age < 0.5 ? C.bright : C.green);
    const bars = Math.min(3, Math.floor(age * 5));
    for (let k = 0; k < bars; k++) {
      const y = up ? mid - 5 - k * 3 : mid + 5 + k * 3;
      if (y > 1 && y < h - 1) rect(g, x - 2, y, Math.round(5 + hash(i, k) * (gap - 8)), 1, k === 0 ? C.dim : C.line);
    }
  }
};

/** A tissue slide; a window finds the tissue and magnifies it. */
const ocean: Scene = ({ g, w, h, t, p }) => {
  const sw = Math.round(w * 0.56);
  const cx = sw / 2;
  const cy = h / 2;
  const cell = (x: number, y: number): string | null => {
    const dx = (x - cx) / (sw * 0.42);
    const dy = (y - cy) / (h * 0.4);
    const wob = 0.2 * Math.sin(x * 0.21 + y * 0.13) + 0.16 * Math.sin(y * 0.33 - x * 0.09);
    const d = dx * dx + dy * dy + wob;
    if (d > 0.95) return null;
    const v = hash(x, y);
    const gland = Math.sin(x * 0.42) * Math.cos(y * 0.5 + x * 0.1);
    if (gland > 0.62) return C.bg;
    return v > 0.86 ? C.pink : v > 0.42 ? C.rose : C.plum;
  };
  for (let y = 1; y < h - 1; y++) for (let x = 2; x < sw; x++) {
    const c = cell(x, y);
    if (c) rect(g, x, y, 1, 1, c);
  }
  const s = h < 30 ? 6 : 9;
  const stops = 7;
  const at = (i: number) => ({
    x: cx + Math.cos(i * 2.4) * sw * 0.26 * (0.4 + 0.6 * hash(i % stops, 1)),
    y: cy + Math.sin(i * 2.4) * h * 0.24,
  });
  const k = Math.floor(t / 1.6);
  const f = ease(clamp((t / 1.6 - k) * 2.5, 0, 1));
  const from = at(k % stops);
  const to = at((k + 1) % stops);
  const pos = p && cell(Math.round(p.x), Math.round(p.y)) ? p : { x: from.x + (to.x - from.x) * f, y: from.y + (to.y - from.y) * f };
  const bx = Math.round(clamp(pos.x - s / 2, 2, sw - s - 1));
  const by = Math.round(clamp(pos.y - s / 2, 1, h - s - 1));
  const z = Math.floor((h - 6) / s);
  const size = s * z;
  const ox = Math.round(sw + (w - sw - size) / 2);
  const oy = Math.round((h - size) / 2);
  for (let i = bx + s + 1; i < ox - 2; i += 3) rect(g, i, by + Math.floor(s / 2), 1, 1, C.line);
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++)
    rect(g, ox + x * z, oy + y * z, z, z, cell(bx + x, by + y) ?? C.bg);
  frame(g, bx - 1, by - 1, s + 2, s + 2, C.amber);
  frame(g, ox - 1, oy - 1, size + 2, size + 2, C.amber);
};

/** Peaks from an instrument on the left, candidate molecules on the right; the best match lights up. */
const sstr: Scene = ({ g, w, h, t }) => {
  const cycle = t % 9;
  const sw = Math.round(w * 0.42);
  const base = h - 4;
  rect(g, 4, base, sw - 4, 1, C.line);
  const peaks = Math.floor((sw - 8) / 3);
  for (let i = 0; i < peaks; i++) {
    const grow = clamp(cycle * 1.4 - i * 0.05, 0, 1);
    const tall = hash(i, 9) > 0.66 || i % 7 === 2;
    const ph = Math.round((tall ? 0.55 + 0.4 * hash(i, 2) : 0.08 + 0.18 * hash(i, 4)) * (h - 9) * ease(grow));
    rect(g, 6 + i * 3, base - ph, tall ? 2 : 1, ph, tall ? C.amber : C.faint);
  }
  const area = w - sw;
  const slots = area > 100 ? 3 : 1;
  const r = Math.max(4, Math.round(h * 0.21));
  const active = cycle < 2 ? -1 : Math.min(2, Math.floor((cycle - 2) / 1.5));
  for (let m = 0; m < 3; m++) {
    if (slots === 1 && m !== Math.max(0, active)) continue;
    const cx = sw + (area * ((slots === 1 ? 0 : m) + 0.5)) / slots;
    const cy = h / 2;
    const lit = m === active;
    const won = lit && m === 2;
    const col = won ? C.green : lit ? C.bright : C.line;
    const pt = (i: number, rr = r) => {
      const an = Math.PI / 6 + (i * Math.PI) / 3;
      return [Math.round(cx + rr * Math.cos(an)), Math.round(cy + rr * Math.sin(an))] as const;
    };
    for (let i = 0; i < 6; i++) {
      const [x0, y0] = pt(i);
      const [x1, y1] = pt(i + 1);
      line(g, x0, y0, x1, y1, col);
    }
    [[0, 2, 4], [1, 4], [0, 3, 5]][m].forEach((i, k) => {
      const [x0, y0] = pt(i);
      const [x1, y1] = pt(i, r * 1.75);
      line(g, x0, y0, x1, y1, col);
      rect(g, x1 - 1, y1 - 1, 3, 3, lit ? [C.pink, C.amber, C.green][k] : C.faint);
    });
    if (won) bitmap(g, Math.round(cx) - 3, Math.round(cy) - 2, ['......#', '.....#.', '#...#..', '.#.#...', '..#....'], C.green);
  }
};

/** A continuous signal, cut into single breaths. */
const breath: Scene = ({ g, w, h, t }) => {
  const widths = [34, 26, 40, 30, 24, 36];
  const total = widths.reduce((a, b) => a + b, 0);
  const base = h - 4;
  rect(g, 0, base, w, 1, C.line);
  for (let x = 0; x < w; x++) {
    const s = Math.floor(x + t * 9);
    let r = s % total;
    let i = 0;
    while (r >= widths[i]) r -= widths[i++];
    const q = r / widths[i];
    const env = q < 0.12 || q > 0.86 ? 0 : Math.pow(Math.sin(((q - 0.12) / 0.74) * Math.PI), 0.55);
    const amp = 0.6 + 0.35 * hash(i, 5);
    const y = Math.round((env * amp + 0.05 * hash(s, 1)) * (h - 9));
    if (r === 0) for (let yy = 2; yy < base; yy += 3) rect(g, x, yy, 1, 1, C.faint);
    const col = i % 2 ? C.amber : C.green;
    if (env > 0 && y > 1) {
      g.globalAlpha = 0.22;
      rect(g, x, base - y, 1, y, col);
      g.globalAlpha = 1;
    }
    rect(g, x, base - y - 1, 1, 2, env > 0 ? col : C.faint);
  }
};

/** Strands of hair carrying traces; a search lens lights them up. */
const hair: Scene = ({ g, w, h, t, p }) => {
  const r = Math.max(5, Math.round(h * 0.24));
  const lx = p ? p.x : w / 2 + Math.sin(t * 0.5) * w * 0.38;
  const ly = p ? p.y : h / 2 + Math.sin(t * 0.9) * h * 0.14;
  for (let i = 0; i * 7 < w + 20; i++) {
    const at = (y: number) => i * 7 - 8 + Math.sin(y * 0.09 + i * 0.6 + t * 0.8) * 3 + y * 0.18;
    for (let y = 0; y < h; y++) rect(g, at(y), y, 1, 1, i % 3 ? C.line : '#4a4038');
    for (let k = 0; k < 2; k++) {
      const y = Math.round(4 + hash(i, k) * (h - 9));
      const x = at(y);
      const near = Math.hypot(x - lx, y - ly) < r;
      rect(g, x - 1, y - 1, near ? 3 : 2, near ? 3 : 2, near ? [C.green, C.amber, C.pink][(i + k) % 3] : C.faint);
    }
  }
  for (let a = 0; a < 64; a++) {
    const q = (a / 64) * Math.PI * 2;
    rect(g, lx + Math.cos(q) * r, ly + Math.sin(q) * r, 1, 1, C.bright);
  }
  const e = r * 0.72;
  line(g, Math.round(lx + e), Math.round(ly + e), Math.round(lx + e + r * 0.6), Math.round(ly + e + r * 0.6), C.bright);
};

/** Shared servers, all busy with different jobs. */
const lab: Scene = ({ g, w, h, t }) => {
  const rw = 40;
  const n = Math.max(1, Math.floor((w - 4) / (rw + 6)));
  const x0 = Math.round((w - n * (rw + 6) + 6) / 2);
  const jobs = [C.green, C.amber, C.pink];
  for (let r = 0; r < n; r++) {
    const x = x0 + r * (rw + 6);
    frame(g, x, 1, rw, h - 2, C.line);
    for (let u = 0; u * 6 + 8 < h; u++) {
      const y = 3 + u * 6;
      const id = r * 10 + u;
      const c = jobs[Math.floor(hash(id, 7) * 3)];
      rect(g, x + 2, y, rw - 4, 5, C.rule);
      const load = 0.5 + 0.45 * Math.sin(t * (0.6 + hash(id, 1)) + id);
      rect(g, x + 4, y + 2, Math.round(load * 20), 1, c);
      for (let k = 0; k < 3; k++)
        rect(g, x + rw - 11 + k * 3, y + 2, 1, 1, hash(Math.floor(t * 5 + hash(id, k) * 9), id + k) > 0.45 ? c : C.line);
    }
  }
};

const scenes: Record<string, Scene> = {
  snappio,
  'ubc-ocean': ocean,
  sstr,
  breathxplorer: breath,
  hairdb: hair,
  'lab-infrastructure': lab,
};

/** Start every <canvas data-scene> on the page. Only visible scenes are redrawn. */
export function mountScenes(still: boolean) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) visible[e.isIntersecting ? 'add' : 'delete'](e.target as HTMLCanvasElement);
    if (!still) wake();
  });
  const visible = new Set<HTMLCanvasElement>();
  const draws = new Map<HTMLCanvasElement, (now: number) => void>();
  let raf = 0;
  let last = 0;

  const wake = () => {
    if (!raf && visible.size) raf = requestAnimationFrame(tick);
  };
  const tick = (now: number) => {
    raf = 0;
    // About 15 frames a second: enough for pixel art, and easy on batteries.
    if (now - last > 62) {
      last = now;
      for (const c of visible) c.isConnected ? draws.get(c)?.(now) : visible.delete(c);
    }
    wake();
  };

  for (const canvas of document.querySelectorAll<HTMLCanvasElement>('canvas[data-scene]')) {
    const scene = scenes[canvas.dataset.scene!];
    const g = canvas.getContext('2d');
    if (!scene || !g) continue;
    let p: View['p'] = null;
    let start = 0;
    const draw = (now: number) => {
      start ||= now;
      const { width: w, height: h } = canvas;
      rect(g, 0, 0, w, h, C.bg);
      // Stills show a moment where the illustration is complete.
      scene({ g, w, h, t: still ? 6.8 : (now - start) / 1000 + 1.2, p });
    };
    const fit = () => {
      const scale = Number(canvas.dataset.scale);
      const w = Math.max(1, Math.floor(canvas.clientWidth / scale));
      const h = Math.max(1, Math.floor(canvas.clientHeight / scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        draw(performance.now());
      }
    };
    if (!still) {
      const area = canvas.closest<HTMLElement>('[data-scene-area]') ?? canvas;
      area.addEventListener('pointermove', (e) => {
        const b = canvas.getBoundingClientRect();
        const x = ((e.clientX - b.left) / b.width) * canvas.width;
        const y = ((e.clientY - b.top) / b.height) * canvas.height;
        p = x >= 0 && y >= 0 && x < canvas.width && y < canvas.height ? { x, y } : null;
      });
      area.addEventListener('pointerleave', () => (p = null));
    }
    draws.set(canvas, draw);
    fit();
    new ResizeObserver(fit).observe(canvas);
    io.observe(canvas);
  }
}
