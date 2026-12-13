import { clamp, out, part, seeded, type Rgb } from "./math";
import type { Scope } from "./scope";

// The four steps (measure, reduce, lock, order) and the field of modules above them: scattered silver squares are
// measured (they light up), reduced (the noise drops out) and locked to a grid, turning royal on the way and white
// once in order (the band is navy, so order is drawn as in the reversed mark).
//
// Progress follows the scroll, so it only moves when the reader does, and it eases toward where the scroll is so a
// wheel notch or a flick never makes it jump. With reduced motion it is drawn once, in order, and nothing is pinned.

const COLS = 10;
const ROWS = 6;
const KEEP = COLS * ROWS;
const NOISE = 34;
const SILVER: Rgb = [203, 213, 225];
const ROYAL: Rgb = [37, 99, 235];
const ORDER: Rgb = [255, 255, 255];

const blend = (a: Rgb, b: Rgb, t: number) =>
  "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * clamp(t))).join(",") + ")";

export function fourSteps(scope: Scope, nav: HTMLElement) {
  const field = scope.find<HTMLCanvasElement>("#field");
  const band = field?.closest<HTMLElement>(".band");
  const track = band?.querySelector<HTMLElement>(".band-track");
  const pin = band?.querySelector<HTMLElement>(".band-pin");
  const inner = pin?.firstElementChild as HTMLElement | null | undefined;
  const ctx = field?.getContext("2d");
  if (!field || !band || !track || !pin || !inner || !ctx) return;
  const { still } = scope;
  const stepEls = [...band.querySelectorAll<HTMLElement>(".steps4 > div")];

  const rnd = seeded(20260712);
  const mods = Array.from({ length: KEEP + NOISE }, (_, i) => ({
    x: rnd(),
    y: rnd(),
    d: rnd(),
    a: (rnd() - 0.5) * 1.6,
    keep: i < KEEP,
    c: i % COLS,
    r: Math.floor(i / COLS),
  }));
  let w = 0;
  let h = 0;
  let shown = -1;

  const draw = (v: number) => {
    shown = v;
    ctx.clearRect(0, 0, w, h);
    const measure = part(v, 0, 0.26);
    const reduce = part(v, 0.26, 0.5);
    const lock = part(v, 0.5, 0.82);
    const order = part(v, 0.82, 1);
    const gap = Math.min(w / (COLS + 0.4), h / (ROWS + 0.4));
    const ox = (w - gap * (COLS - 1)) / 2;
    const oy = (h - gap * (ROWS - 1)) / 2;
    const small = gap * 0.34;
    const big = gap * 0.72;
    mods.forEach((m) => {
      const lit = out((measure * 1.3 - m.x * 0.95) / 0.3); // measured left to right, like a scan
      let x = small + m.x * (w - small * 2);
      let y = small + m.y * (h - small * 2);
      let a = 0.22 + 0.38 * lit;
      let s = small;
      let rot = m.a;
      let col = blend(SILVER, SILVER, 0);
      if (!m.keep) {
        const gone = out((reduce - m.d * 0.5) / 0.5);
        a *= 1 - gone;
        s *= 1 - 0.5 * gone;
      } else {
        const t = out((lock - (m.c / COLS) * 0.35 - m.d * 0.1) / 0.55);
        x += (ox + m.c * gap - x) * t;
        y += (oy + m.r * gap - y) * t;
        s += (big - s) * t;
        // like the mark: the first columns stay silver and a little loose, the next stay royal, the rest resolve to white
        const rest = m.c < 2 ? 0.17 : m.c < 4 ? 0.1 : 0;
        rot = m.a * (1 - t) + (m.a > 0 ? rest : -rest) * t;
        if (m.c >= 2) {
          a += (1 - a) * t; // silver stays quiet on the navy; royal and white come up to full strength
          col =
            m.c >= 4 && order > 0
              ? blend(ROYAL, ORDER, out(order * 1.5 - (m.c - 4) / COLS))
              : blend(SILVER, ROYAL, t * 1.4);
        }
      }
      if (a < 0.01) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = a;
      ctx.fillStyle = col;
      ctx.fillRect(-s / 2, -s / 2, s, s);
      ctx.restore();
    });
    const stage = v < 0.26 ? 0 : v < 0.5 ? 1 : v < 0.82 ? 2 : 3;
    stepEls.forEach((el, i) => {
      el.classList.toggle("on", i <= stage);
      el.classList.toggle("now", i === stage);
    });
  };

  // pin the section only when everything in it fits under the navigation
  const fit = () => {
    if (still) return;
    band.classList.add("pin");
    if (inner.offsetHeight > pin.clientHeight - 8) band.classList.remove("pin");
  };
  const progress = () => {
    if (still) return 1;
    const run = track.offsetHeight - pin.offsetHeight;
    if (band.classList.contains("pin") && run > 40) {
      // 0 when the section locks under the navigation, 1 a little before it lets go, so the finished grid is seen at rest
      return part((nav.offsetHeight - track.getBoundingClientRect().top) / run, 0.02, 0.88);
    }
    // not pinned: starts as the field rises into view, done when it sits above the middle
    const b = field.getBoundingClientRect();
    return part(window.innerHeight * 0.82 - (b.top + b.height / 2), 0, window.innerHeight * 0.5);
  };
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = field.clientWidth;
    h = field.clientHeight;
    field.width = w * dpr;
    field.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(progress());
  };
  let running = false;
  let last = 0;
  const step = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const to = progress();
    const next = shown + (to - shown) * (1 - Math.exp(-dt * 6));
    if (Math.abs(to - next) < 0.0015) {
      draw(to);
      running = false;
      return;
    }
    draw(next);
    scope.frame(step);
  };
  const onMove = () => {
    if (running) return;
    running = true;
    last = performance.now();
    scope.frame(step);
  };

  fit();
  scope.on(window, "resize", fit);
  scope.resized(field, size);
  if (!still)
    scope.seen(band, (entries) => {
      if (entries[0].isIntersecting) window.addEventListener("scroll", onMove, { passive: true });
      else window.removeEventListener("scroll", onMove);
    });
  scope.cleanup(() => {
    window.removeEventListener("scroll", onMove);
    band.classList.remove("pin");
    stepEls.forEach((el) => el.classList.remove("on", "now"));
  });
}
