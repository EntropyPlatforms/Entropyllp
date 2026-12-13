import { mix, out, part, seeded, setType, soft, type Rgb } from "./math";
import type { Scope } from "./scope";
import {
  INK,
  L,
  LIGHT,
  NAVY,
  PAPER,
  ROYAL,
  SILVER,
  blend,
  btLogo,
  canDraw,
  modules,
  rgb,
  rr,
  type Module,
} from "./truck";

// How the BharatTruck section closes: the truck drives off this page into a browser window showing bharattruck.net,
// and the button to the site appears where it parks. It plays once, by the clock, when it comes into view, and
// never holds the scroll; with reduced motion it is drawn finished. The button is the real link in the markup,
// placed over the window; without script the block is just its words and two buttons.

const SITE = "bharattruck.net";
/** Seconds the hand-off runs for. */
const DUR = 4.7;
const FONTS = ["600 30px Jost", '500 12px "Geist Mono"', "700 15px Geist"];

type Cell = Module & { r: number };
type Box = { x: number; y: number; w: number; h: number };

function scene(cv: HTMLCanvasElement, g: CanvasRenderingContext2D) {
  let W = 0;
  let H = 0;
  let k = 1;
  let Lk = 200;
  let cells: Cell[] = [];
  let win: Box = { x: 0, y: 0, w: 0, h: 0 };
  let road = 0;
  let park = 0;
  let btn: Box = { x: 0, y: 0, w: 0, h: 0 };
  let shown = 0;

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const wide = W >= 700;
    const ww = wide ? Math.min(540, (W - 20) * 0.46) : (W - 20) * 0.86;
    win = { x: W - 20 - ww, y: 14, w: ww, h: H - 54 };
    Lk = Math.min(250, ww * 0.46);
    k = Lk / L;
    road = win.y + win.h - (wide ? 92 : 88);
    park = win.x + ww - Lk - (wide ? 40 : 18);
    btn = wide
      ? { x: win.x + 24, y: road + 22, w: 236, h: 46 }
      : { x: win.x + 16, y: road + 22, w: ww - 32, h: 46 };
    const pick = seeded(90210);
    cells = modules(k, 3, 0.9).map((m) => ({ ...m, r: pick() }));
    draw(shown);
  };

  /** Draws the scene t seconds in. */
  const draw = (t: number) => {
    shown = t;
    g.globalAlpha = 1;
    g.fillStyle = PAPER;
    g.fillRect(0, 0, W, H);
    // the road off this page
    g.strokeStyle = rgb(ROYAL, 0.75);
    g.lineWidth = 1.5;
    g.setLineDash([6, 6]);
    g.beginPath();
    g.moveTo(0, road);
    g.lineTo(win.x * out(part(t, 0, 0.7)), road);
    g.stroke();
    g.setLineDash([]);

    // the window
    const wa = part(t, 0.15, 0.6);
    if (wa > 0) {
      g.save();
      g.globalAlpha = wa;
      g.translate(0, (1 - out(part(t, 0.15, 0.8))) * 12);
      g.save();
      g.shadowColor = rgb(NAVY, 0.2);
      g.shadowBlur = 26;
      g.shadowOffsetY = 10;
      g.fillStyle = "#fff";
      rr(g, win.x, win.y, win.w, win.h, 10);
      g.fill();
      g.restore();
      g.fillStyle = "#F5F7FA";
      g.beginPath();
      g.roundRect(win.x, win.y, win.w, 38, [10, 10, 0, 0]);
      g.fill();
      g.strokeStyle = "#D0D7E0";
      g.lineWidth = 1;
      rr(g, win.x, win.y, win.w, win.h, 10);
      g.stroke();
      g.fillStyle = "#D0D7E0";
      g.fillRect(win.x, win.y + 38, win.w, 1);
      for (let i = 0; i < 3; i++) {
        g.fillStyle = "#CBD5E1";
        g.beginPath();
        g.arc(win.x + 18 + i * 14, win.y + 19, 4, 0, 7);
        g.fill();
      }
      // the address, typed
      const pw = Math.min(250, win.w - 120);
      const px = win.x + (win.w - pw) / 2;
      const py = win.y + 7;
      g.fillStyle = "#fff";
      rr(g, px, py, pw, 24, 12);
      g.fill();
      g.strokeStyle = "#D0D7E0";
      g.stroke();
      const n = Math.floor(part(t, 0.9, 1.9) * SITE.length + 0.001);
      const typed = SITE.slice(0, n);
      setType(g, '500 12px "Geist Mono", monospace');
      g.textAlign = "left";
      g.textBaseline = "middle";
      g.fillStyle = rgb(ROYAL);
      g.fillRect(px + 12, py + 9, 6, 6);
      g.fillStyle = INK;
      g.fillText(typed, px + 26, py + 12.5);
      if (t > 0.7 && t < 2.5 && (n < SITE.length || Math.floor(t * 3) % 2 === 0))
        g.fillRect(px + 27 + g.measureText(typed).width, py + 6, 1.5, 12);
      // the road inside, and the page that builds once the truck is in
      g.fillStyle = "#D0D7E0";
      g.fillRect(win.x + 1, road, win.w - 2, 1.5);
      const cx = win.x + 24;
      const cy = win.y + 60;
      const cw = win.w - 48;
      const lp = out(part(t, 2.3, 2.65));
      if (lp > 0) btLogo(g, cx + 15 - 15 * lp, cy + 15 - 15 * lp, 30 * lp);
      g.globalAlpha = wa * part(t, 2.45, 2.75);
      g.fillStyle = "#111827";
      setType(g, "700 15px Geist, sans-serif");
      g.fillText("BharatTruck", cx + 40, cy + 16);
      g.globalAlpha = wa;
      const bars: Array<[number, number, number, Rgb]> = [
        [46, 14, 0.62, NAVY],
        [68, 14, 0.44, NAVY],
        [94, 8, 0.7, SILVER],
        [108, 8, 0.52, SILVER],
      ];
      bars.forEach(([dy, bh, f, col], i) => {
        const q = out(part(t, 2.5 + i * 0.12, 2.95 + i * 0.12));
        if (q <= 0) return;
        g.fillStyle = rgb(col, col === NAVY ? 0.92 : 1);
        rr(g, cx, cy + dy, cw * f * q, bh, 4);
        g.fill();
      });
      g.restore();
    }

    // the truck: pale modules on the road, solid royal once inside the window
    const dt = part(t, 0.2, 2.55);
    const xr = mix(-Lk - 30, park, mix(dt, soft(dt), 0.5) * 0.55 + out(dt) * 0.45);
    const R = rgb(ROYAL);
    const Lt = rgb(LIGHT);
    for (const c of cells) {
      const x = xr + c.x;
      const inside = x > win.x;
      const q = part(x - win.x, 0, 34 * k + 8);
      const loose = (1 - q) * (1 - q);
      const s = c.s * (inside ? 1 + 0.6 * loose : 1);
      g.globalAlpha = inside ? mix(0.55, 0.86 + 0.14 * c.r, q) : 0.55;
      g.fillStyle =
        q >= 1 ? (c.light ? Lt : R) : inside ? rgb(blend(LIGHT, c.light ? LIGHT : ROYAL, q)) : Lt;
      g.fillRect(x - s / 2, road + c.y - s / 2, s, s);
    }
    g.globalAlpha = 1;
    setType(g, g.font);
  };

  return {
    draw,
    size,
    /** Where the real button goes: the spot in the window where the truck parks. */
    get button() {
      return btn;
    },
  };
}

export function handoff(scope: Scope) {
  const go = scope.find("#btGo");
  const cv = scope.find<HTMLCanvasElement>("#btGoCv");
  const link = go?.querySelector<HTMLElement>(".hand-btn");
  const g = cv?.getContext("2d");
  if (!go || !cv || !link || !g || !canDraw()) return;
  go.classList.add("drawn");
  const sc = scene(cv, g);
  const place = () => {
    const b = sc.button;
    Object.assign(link.style, {
      left: b.x + "px",
      top: b.y + "px",
      width: b.w + "px",
      height: b.h + "px",
    });
  };
  const play = () => {
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(DUR, (now - t0) / 1000);
      sc.draw(t);
      if (t >= 3) go.classList.add("arrived");
      if (t < DUR) scope.frame(step);
    };
    scope.frame(step);
  };
  scope.cleanup(() => {
    go.classList.remove("drawn", "arrived");
    link.removeAttribute("style");
  });

  Promise.all(FONTS.map((f) => document.fonts.load(f)))
    .catch(() => {})
    .then(() => {
      if (!scope.alive) return;
      sc.size();
      place();
      scope.resized(cv, () => {
        sc.size();
        place();
      });
      if (scope.still) {
        sc.draw(DUR);
        go.classList.add("arrived");
        return;
      }
      const seen = scope.seen(
        cv,
        (entries) => {
          if (!entries[0].isIntersecting) return;
          seen.disconnect();
          play();
        },
        { threshold: 0.55 },
      );
    });
}
