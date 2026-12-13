import { clamp, mix, out, part, seeded, setType, soft } from "./math";
import type { Scope } from "./scope";
import {
  INK,
  L,
  LIGHT,
  NAVY,
  PAPER,
  ROYAL,
  SILVER,
  TH,
  blend,
  btLogo,
  canDraw,
  modules,
  rgb,
  rr,
  truck,
  type Module,
} from "./truck";

// How the BharatTruck section opens: a truck rolls up to the BharatTruck line, is read into modules and records as
// it crosses, and becomes the tracked dot on its route. The stage holds still while the scroll drives it.
// Skipped with reduced motion and on very short screens; the section then starts at its heading.

// what BharatTruck reads off the truck: where on the truck it is read from, and which side the label sits
const TAGS = [
  { ax: 470, ay: -150, up: true, row: 0, text: "MH 04 · 32 ft" },
  { ax: 190, ay: -198, up: true, row: 1, text: "Pharma cartons · 14 t" },
  { ax: 330, ay: -50, up: false, row: 0, text: "E-way bill · valid 2 days" },
  { ax: 92, ay: -27, up: false, row: 1, text: "58 km/h · NH-753F" },
];
const CAPS = [
  ["On the road", "A truck leaves Bhiwandi with 14 tonnes, and a folder of paper."],
  ["Digitised", "BharatTruck reads the truck, its load and its papers as it rolls."],
  ["On one screen", "From there the whole trip is tracked, from booking to paid."],
];
const FONTS = [
  "600 30px Jost",
  '500 12px "Geist Mono"',
  '400 12px "Geist Mono"',
  "700 16px Geist",
  "600 13px Geist",
  "500 12px Geist",
  "400 12px Geist",
];

type Cell = Module & { r: number; r2: number };

function scene(cv: HTMLCanvasElement, g: CanvasRenderingContext2D) {
  let W = 0;
  let H = 0;
  let k = 1;
  let Lk = L;
  let gx = 0;
  let G = 0;
  let x0 = 0;
  let x1 = 0;
  let cells: Cell[] = [];
  let dots: CanvasPattern | null = null;
  let shown: number | null = null;
  // the paper that follows a truck around today: loose sheets in its wake
  const rnd = seeded(4041);
  const SHEETS = Array.from({ length: 9 }, () => ({
    x: -24 - rnd() * 170,
    y: -24 - rnd() * 150,
    s: 15 + rnd() * 9,
    p: rnd() * 6.3,
    q: rnd() * 6.3,
    d: rnd() < 0.5 ? 1 : -1,
  }));

  const build = () => {
    const pick = seeded(90210);
    cells = modules(k, 4, 0.82).map((m) => ({ ...m, r: pick(), r2: pick() }));
    const dc = document.createElement("canvas");
    dc.width = dc.height = 24;
    const dg = dc.getContext("2d");
    if (!dg) return;
    dg.fillStyle = "#C6CED9";
    dg.beginPath();
    dg.arc(12, 12, 1.4, 0, 7);
    dg.fill();
    dots = g.createPattern(dc, "repeat");
  };
  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    k = Math.min(Math.max(210, Math.min(520, W * 0.4)) / L, (H * 0.3) / TH);
    Lk = L * k;
    const m = W * 0.03;
    gx = Math.round(Math.min(W * 0.5, W - Lk - m * 2 - 4));
    G = Math.round(H * 0.66);
    // the truck's rear end: waiting before the line, and clear of it
    x0 = gx - m - Lk;
    x1 = gx + m;
    build();
    draw(shown ?? -1);
  };
  const wrap = (text: string, max: number) => {
    const lines: string[] = [];
    let line = "";
    for (const w of text.split(" ")) {
      const t = line ? line + " " + w : w;
      if (line && g.measureText(t).width > max) {
        lines.push(line);
        line = w;
      } else line = t;
    }
    lines.push(line);
    return lines;
  };

  const draw = (v: number) => {
    shown = v;
    const p = clamp(v);
    const enter = part(v, -1, 0);
    const t = part(p, 0.02, 0.6);
    // rear end of the truck
    const xr = p <= 0 ? mix(-Lk - 60, x0, out(enter)) : mix(x0, x1, mix(t, soft(t), 0.7));
    const rolled = xr + Lk + 60;
    const ang = rolled / (27 * k);
    const sweep = soft(part(p, 0.62, 0.74));
    const gate = mix(gx, -30, sweep);
    const gateA = 1 - part(p, 0.7, 0.74);
    const mm = soft(part(p, 0.68, 0.86)); // road into route, truck into dot
    const P = [
      [0.16 * W, G + 0.03 * H],
      [0.36 * W, G - 0.02 * H],
      [0.52 * W, G - 0.3 * H],
      [0.84 * W, G - 0.33 * H],
    ];
    const bez = (u: number) => {
      const a = 1 - u;
      return [0, 1].map(
        (i) =>
          a * a * a * P[0][i] +
          3 * a * a * u * P[1][i] +
          3 * a * u * u * P[2][i] +
          u * u * u * P[3][i],
      );
    };
    const at = bez(0.46);
    const dot = [mix(x1 + Lk / 2, at[0], mm), mix(G - 95 * k, at[1], mm)];

    g.globalAlpha = 1;
    g.fillStyle = PAPER;
    g.fillRect(0, 0, W, H);
    // the digital side of the line is the dotted sheet
    if (dots) {
      g.save();
      g.beginPath();
      g.rect(Math.max(0, gate), 0, W, H);
      g.clip();
      g.fillStyle = dots;
      g.fillRect(0, 0, W, H);
      g.restore();
    }

    // the road, which becomes the route
    const path = () => {
      g.beginPath();
      for (let i = 0; i <= 64; i++) {
        const u = i / 64;
        const b = bez(u);
        const x = mix(-10 + u * (W + 20), b[0], mm);
        const y = mix(G, b[1], mm);
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
    };
    g.lineCap = "round";
    g.lineJoin = "round";
    if (mm === 0) {
      g.save();
      g.beginPath();
      g.rect(0, 0, Math.max(0, gate), H);
      g.clip();
      path();
      g.strokeStyle = "#A9B4C4";
      g.lineWidth = 1.5;
      g.stroke();
      g.restore();
      g.save();
      g.beginPath();
      g.rect(Math.max(0, gate), 0, W, H);
      g.clip();
      path();
      g.strokeStyle = rgb(ROYAL, 0.75);
      g.lineWidth = 1.5;
      g.setLineDash([6, 6]);
      g.stroke();
      g.restore();
    } else {
      path();
      g.strokeStyle = rgb(ROYAL, 0.16 * mm);
      g.lineWidth = 13;
      g.stroke();
      path();
      g.strokeStyle = rgb(ROYAL, mix(0.75, 1, mm));
      g.lineWidth = mix(1.5, 4, mm);
      g.stroke();
    }

    // the physical truck and its paper, on the near side of the line
    if (gate > xr - 200 * k) {
      g.save();
      g.beginPath();
      g.rect(0, 0, Math.max(0, gate), H);
      g.clip();
      g.fillStyle = rgb(NAVY, 0.1);
      g.beginPath();
      g.ellipse(xr + Lk / 2, G + 4 * k, Lk * 0.5, 7 * k, 0, 0, 7);
      g.fill();
      SHEETS.forEach((s) => {
        const x = xr + (s.x + 14 * Math.sin(rolled * 0.011 + s.p)) * k;
        const y = G + (s.y + 12 * Math.sin(rolled * 0.017 + s.q)) * k;
        const a = part(gate - x, 0, 34 * k);
        if (a <= 0) return;
        g.save();
        g.translate(x, y);
        g.rotate(s.p + s.d * rolled * 0.006);
        g.globalAlpha = a;
        g.fillStyle = "#fff";
        g.strokeStyle = "#A9B4C4";
        g.lineWidth = 1;
        g.fillRect((-s.s * k) / 2, -s.s * k * 0.65, s.s * k, s.s * k * 1.3);
        g.strokeRect((-s.s * k) / 2, -s.s * k * 0.65, s.s * k, s.s * k * 1.3);
        g.restore();
      });
      g.translate(xr, G);
      g.scale(k, k);
      truck(g, ang);
      g.restore();
    }

    // the part of the truck that has crossed the line: modules, royal, each settling as it comes through
    const R = rgb(ROYAL);
    const Lt = rgb(LIGHT);
    for (const c of cells) {
      let x = xr + c.x;
      if (x <= gate) continue;
      const q = part(x - gate, 0, 50 * k);
      const loose = (1 - q) * (1 - q);
      let y = G + c.y + (c.r - 0.5) * 16 * k * loose;
      let s = c.s * (1 + 0.7 * loose);
      let a = 0.78 + 0.22 * c.r2;
      if (mm > 0) {
        const tm = out(part(mm * 1.35 - c.r2 * 0.35, 0, 1));
        x = mix(x, dot[0], tm);
        y = mix(y, dot[1], tm);
        s *= 1 - tm * 0.8;
        a *= 1 - part(tm, 0.8, 1);
        if (a <= 0) continue;
      }
      g.globalAlpha = a;
      g.fillStyle =
        q >= 1
          ? c.light
            ? Lt
            : R
          : rgb(blend(c.light ? SILVER : NAVY, c.light ? LIGHT : ROYAL, q * 1.5));
      g.fillRect(x - s / 2, y - s / 2, s, s);
    }
    g.globalAlpha = 1;

    // the line itself, under the BharatTruck mark
    const mx = Math.max(20, (W - 1240) / 2 + 32);
    const cfs = Math.max(21, Math.min(34, W * 0.026));
    const capBottom = 70 + cfs * (W < 600 ? 3.6 : 2.4);
    const top0 = G - TH * k - 138;
    const top = mix(top0, Math.max(top0, capBottom + 16), part(p, 0.62, 0.65));
    const mark = 1 - part(p, 0.62, 0.65);
    if (gateA > 0) {
      g.globalAlpha = gateA;
      g.fillStyle = rgb(ROYAL, 0.07);
      g.fillRect(gate, top, 16, G + 96 - top);
      g.fillStyle = R;
      g.fillRect(gate - 0.75, top, 1.5, G + 96 - top);
      if (mark > 0) {
        g.globalAlpha = gateA * mark;
        btLogo(g, gate - 14, top0 - 38, 28);
      }
      g.globalAlpha = 1;
    }

    // what was read, attached to where it was read from
    const fade = 1 - part(p, 0.62, 0.68);
    const fs = W < 600 ? 10.5 : 12;
    if (fade > 0) {
      setType(g, `500 ${fs}px "Geist Mono", monospace`);
      g.textBaseline = "middle";
      g.textAlign = "left";
      TAGS.forEach((tg) => {
        const ax = xr + tg.ax * k;
        const ay = G + tg.ay * k;
        const a = part(ax - gx - 10 * k, 0, 36 * k) * fade;
        if (a <= 0) return;
        const bw = g.measureText(tg.text).width + 33;
        const bh = 24;
        const bx = Math.min(W - 8 - bw, Math.max(8, ax - bw / 2));
        const by =
          (tg.up ? G - TH * k - 30 - bh - tg.row * 30 : G + 22 + tg.row * 30) +
          (1 - a) * (tg.up ? 6 : -6);
        const lx = Math.min(bx + bw - 8, Math.max(bx + 8, ax));
        g.globalAlpha = a;
        g.strokeStyle = rgb(ROYAL, 0.7);
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(ax, ay);
        g.lineTo(lx, tg.up ? by + bh : by);
        g.stroke();
        g.fillStyle = R;
        g.fillRect(ax - 3, ay - 3, 6, 6);
        g.fillStyle = "#fff";
        rr(g, bx, by, bw, bh, 5);
        g.fill();
        g.strokeStyle = "#D0D7E0";
        g.stroke();
        g.fillStyle = R;
        g.fillRect(bx + 10, by + bh / 2 - 3, 6, 6);
        g.fillStyle = INK;
        g.fillText(tg.text, bx + 23, by + bh / 2 + 0.5);
      });
      g.globalAlpha = 1;
    }

    // the trip on the map: the two ends, the truck as a dot, and its card
    if (mm > 0) {
      const ends = part(mm, 0.6, 1);
      const stops: Array<[number[], string, string, number]> = [
        [bez(0), "A", "Bhiwandi", 30],
        [bez(1), "B", "Nagpur", -26],
      ];
      stops.forEach(([pt, letter, name, off]) => {
        g.globalAlpha = ends;
        g.fillStyle = INK;
        g.beginPath();
        g.arc(pt[0], pt[1], 12, 0, 7);
        g.fill();
        g.fillStyle = "#fff";
        setType(g, "700 12px Geist, sans-serif");
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(letter, pt[0], pt[1] + 0.5);
        g.fillStyle = INK;
        setType(g, "600 13px Geist, sans-serif");
        g.fillText(name, pt[0], pt[1] + off);
      });
      g.globalAlpha = part(mm, 0.15, 0.6);
      g.fillStyle = rgb(ROYAL, 0.2);
      g.beginPath();
      g.arc(dot[0], dot[1], 16, 0, 7);
      g.fill();
      g.fillStyle = "#fff";
      g.beginPath();
      g.arc(dot[0], dot[1], 8.5, 0, 7);
      g.fill();
      g.fillStyle = R;
      g.beginPath();
      g.arc(dot[0], dot[1], 5.5, 0, 7);
      g.fill();
      g.globalAlpha = 1;
    }
    const card = out(part(p, 0.84, 0.94));
    if (card > 0) {
      const cw = Math.min(280, W - 24);
      const ch = 126;
      const cx = Math.min(W - 12 - cw, Math.max(12, at[0] + 30));
      const cy = (W >= 700 ? at[1] + 30 : bez(0)[1] + 52) + (1 - card) * 12;
      g.globalAlpha = card;
      g.save();
      g.shadowColor = rgb(NAVY, 0.2);
      g.shadowBlur = 34;
      g.shadowOffsetY = 16;
      g.fillStyle = "#fff";
      rr(g, cx, cy, cw, ch, 8);
      g.fill();
      g.restore();
      g.strokeStyle = "#D0D7E0";
      g.lineWidth = 1;
      rr(g, cx, cy, cw, ch, 8);
      g.stroke();
      g.textAlign = "left";
      g.textBaseline = "alphabetic";
      g.fillStyle = "#6B7280";
      setType(g, "500 10.5px Geist, sans-serif", ".06em");
      g.fillText("LOAD · BT-2481", cx + 16, cy + 26);
      g.fillStyle = "#111827";
      setType(g, "700 16px Geist, sans-serif");
      g.fillText("Bhiwandi → Nagpur", cx + 16, cy + 48);
      setType(g, "500 11.5px Geist, sans-serif");
      const cwid = g.measureText("In transit").width + 18;
      g.fillStyle = "#DBEAFE";
      rr(g, cx + cw - 16 - cwid, cy + 14, cwid, 22, 11);
      g.fill();
      g.fillStyle = "#1E40AF";
      g.fillText("In transit", cx + cw - 16 - cwid + 9, cy + 29);
      const bwid = (cw - 32 - 18) / 4;
      for (let i = 0; i < 4; i++) {
        g.fillStyle = i < 1 ? R : "#E5E7EB";
        rr(g, cx + 16 + i * (bwid + 6), cy + 66, bwid, 6, 3);
        g.fill();
        if (i === 1) {
          g.fillStyle = R;
          rr(g, cx + 16 + i * (bwid + 6), cy + 66, bwid * 0.55, 6, 3);
          g.fill();
        }
      }
      g.fillStyle = "#6B7280";
      setType(g, "400 12px Geist, sans-serif");
      g.fillText("46% covered · ETA tomorrow, 11:30", cx + 16, cy + 100);
      g.globalAlpha = 1;
    }

    // one line of words per stage, where a heading would sit
    [
      1 - part(p, 0.12, 0.17),
      part(p, 0.19, 0.24) * (1 - part(p, 0.58, 0.63)),
      part(p, 0.66, 0.72),
    ].forEach((a, i) => {
      if (a <= 0) return;
      g.globalAlpha = a;
      g.textAlign = "left";
      g.textBaseline = "alphabetic";
      const y0 = 52 + (1 - a) * 8;
      g.fillStyle = "#5B6A80";
      setType(g, '400 12px "Geist Mono", monospace', ".16em");
      g.fillText(CAPS[i][0].toUpperCase(), mx, y0);
      g.fillStyle = INK;
      setType(g, `600 ${cfs}px Jost, sans-serif`, "-.01em");
      wrap(CAPS[i][1], Math.min(W - mx * 2, cfs * 15)).forEach((ln, n) =>
        g.fillText(ln, mx, y0 + 18 + cfs * (1 + n * 1.16)),
      );
    });
    g.globalAlpha = 1;
    setType(g, g.font);
  };

  return {
    draw,
    size,
    get shown() {
      return shown ?? -1;
    },
  };
}

export function truckScene(scope: Scope, nav: HTMLElement) {
  const cv = scope.find<HTMLCanvasElement>("#btScene");
  const track = cv?.closest<HTMLElement>(".bt-track");
  const pin = track?.firstElementChild as HTMLElement | null | undefined;
  const section = scope.find("#bharattruck");
  const g = cv?.getContext("2d");
  if (!cv || !track || !pin || !section || !g) return;
  if (!canDraw() || scope.still || window.innerHeight < 520) return;
  track.classList.add("on");
  section.classList.add("has-scene");
  const sc = scene(cv, g);

  // -1..0 as the stage scrolls up into place, 0..1 across the pinned stretch (finished a little before it lets go)
  const want = () => {
    const top = track.getBoundingClientRect().top - nav.offsetHeight;
    const run = track.offsetHeight - pin.offsetHeight;
    return top > 0
      ? -clamp(top / (window.innerHeight - nav.offsetHeight))
      : part(-top / run, 0, 0.93);
  };
  let running = false;
  let last = 0;
  const step = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const to = want();
    const next = sc.shown + (to - sc.shown) * (1 - Math.exp(-dt * 6));
    if (Math.abs(to - next) < 0.0015) {
      sc.draw(to);
      running = false;
      return;
    }
    sc.draw(next);
    scope.frame(step);
  };
  const move = () => {
    if (running) return;
    running = true;
    last = performance.now();
    scope.frame(step);
  };
  scope.cleanup(() => {
    window.removeEventListener("scroll", move);
    track.classList.remove("on");
    section.classList.remove("has-scene");
  });

  Promise.all(FONTS.map((f) => document.fonts.load(f)))
    .catch(() => {})
    .then(() => {
      if (!scope.alive) return;
      sc.size();
      sc.draw(want());
      scope.resized(cv, () => {
        sc.size();
        sc.draw(want());
      });
      scope.seen(
        track,
        (entries) => {
          if (entries[0].isIntersecting) {
            window.addEventListener("scroll", move, { passive: true });
            move();
          } else window.removeEventListener("scroll", move);
        },
        { rootMargin: "100% 0px" },
      );
    });
}
