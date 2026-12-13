import { clamp, inOut, mix, out, part, seeded, type Rgb } from "./math";
import type { Scope } from "./scope";

// The opening animation: hundreds of small silver squares drift at random, are measured, thinned out and sorted,
// turning royal blue and then navy as they lock into the E of the mark and the letters beside it; the pieces close
// up into the solid logo, the line is set under it, and the mark travels to the navigation while the navy hero
// rises under it.
//
// It plays only when the wrapper carries .intro, which the inline script in <Landing> sets before first paint
// (top of the page, motion allowed). Any tap, key or scroll ends it at once, and it gives up if the font is slow,
// so it never stands between a reader and the page.

const SILVER: Rgb = [203, 213, 225];
const ROYAL: Rgb = [37, 99, 235];
const NAVY: Rgb = [8, 28, 58];
const WHITE: Rgb = [255, 255, 255];
const DRIFT: Rgb = [168, 182, 203];
const INK = "#081C3A";
const STAGES = ["CHAOS", "ANALYSIS", "ORDER"];
// the mark in its own units: x, y, width, resting tilt in degrees, column (0 silver, 1 royal, 2 navy squares, 3 navy bars)
const MARK = [
  [0, 1, 28, -11, 0],
  [0, 39, 28, 9, 0],
  [0, 77, 28, -7, 0],
  [38, 1, 28, 8, 1],
  [38, 39, 28, -6, 1],
  [38, 77, 28, 5, 1],
  [76, 0, 28, 0, 2],
  [76, 38, 28, 0, 2],
  [76, 76, 28, 0, 2],
  [110, 0, 66, 0, 3],
  [110, 38, 58, 0, 3],
  [110, 76, 66, 0, 3],
];
const STOPS = ["pointerdown", "keydown", "wheel", "touchmove", "resize"];

const blend = (a: Rgb, b: Rgb, t: number) => a.map((v, i) => v + (b[i] - v) * t) as Rgb;
const rgb = (c: Rgb) => "rgb(" + c.map(Math.round).join(",") + ")";

/** One drifting square. Those with keep end up in the logo; the rest are the noise that drops out. */
type Bit = {
  sx: number;
  sy: number;
  sr: number;
  ph: number;
  d: number;
  keep: boolean;
  x: number;
  y: number;
  side: number;
  full: [number, number] | null;
  tilt: number;
  col: number;
  del: number;
};

export function intro(scope: Scope, nav: HTMLElement) {
  const { root } = scope;
  const box = scope.find("#intro");
  const logo = nav.querySelector<SVGElement>(".wordmark .mark");
  if (!root.classList.contains("intro") || !box || !logo) return;
  const cv = box.querySelector("canvas");
  const g = cv?.getContext("2d");
  let raf = 0;
  let over = false;

  const end = (skipped: boolean) => {
    if (over) return;
    over = true;
    cancelAnimationFrame(raf);
    STOPS.forEach((e) => scope.off(window, e, skip));
    box.hidden = true;
    if (skipped) root.classList.remove("intro");
    else {
      root.classList.add("intro-go");
      scope.later(() => root.classList.remove("intro", "intro-go"), 2800);
    }
  };
  const skip = () => end(true);
  box.hidden = false;
  STOPS.forEach((e) => scope.on(window, e, skip, { passive: true }));
  // leaving the page mid-way just stops the drawing; the classes go with the wrapper
  scope.cleanup(() => {
    over = true;
    cancelAnimationFrame(raf);
  });
  if (window.scrollY > 4 || !cv || !g || !document.fonts) return end(true);

  const play = () => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr;
    cv.height = H * dpr;
    const native = "letterSpacing" in g;
    // text with tracking; browsers without canvas letter-spacing get it one letter at a time
    const type = (c: CanvasRenderingContext2D, font: string, spacing: number) => {
      c.font = font;
      if (native) c.letterSpacing = spacing + "px";
      c.textAlign = "left";
      c.textBaseline = "alphabetic";
    };
    const width = (c: CanvasRenderingContext2D, str: string, spacing: number) =>
      native
        ? c.measureText(str).width
        : [...str].reduce((w, ch) => w + c.measureText(ch).width + spacing, 0);
    const put = (
      c: CanvasRenderingContext2D,
      str: string,
      x: number,
      y: number,
      spacing: number,
    ) => {
      if (native) return c.fillText(str, x, y);
      for (const ch of str) {
        c.fillText(ch, x, y);
        x += c.measureText(ch).width + spacing;
      }
    };
    // the lockup, in mark units scaled by k0: the E, "ntropy" on its baseline, a small tracked "LLP" at the descender line
    const k0 = Math.min(0.84, (W * 0.86) / 704);
    const fs = 142 * k0;
    const nameFont = "600 " + fs + "px Jost";
    const llpPx = Math.max(9, 22.6 * k0);
    const llpFont = "600 " + llpPx + "px Jost";
    type(g, nameFont, -2 * k0);
    const nameW = width(g, "ntropy", -2 * k0);
    type(g, llpFont, llpPx * 0.2);
    const llpW = width(g, "LLP", llpPx * 0.2) - llpPx * 0.2;
    const llpX = 190 * k0 + nameW + 16 * k0;
    const total = llpX + llpW;
    const X0 = Math.round((W - total) / 2);
    const Y0 = Math.round((H - 140 * k0 - 44) / 2 - H * 0.02);
    const base = Y0 + 104 * k0;
    // where the mark comes to rest: the real one in the navigation
    const lr = logo.getBoundingClientRect();
    const kn = lr.height / 120;
    const NX = lr.left + 8 * kn;
    const NY = lr.top + 8 * kn;
    const navH = nav.offsetHeight;

    const rnd = seeded(20260712);
    const loose = Math.max(3.5, 6.4 * Math.sqrt(k0)); // side of a square while it is adrift
    const spot = () => ({
      sx: 12 + rnd() * (W - 24),
      sy: 12 + rnd() * Math.max(60, H - 116),
      sr: (rnd() - 0.5) * 3,
      ph: rnd() * 6.28,
      d: rnd(),
    });
    const bits: Bit[] = [];
    const place = (
      x: number,
      y: number,
      side: number,
      full: [number, number] | null,
      tilt: number,
      col: number,
    ) =>
      bits.push({
        ...spot(),
        keep: true,
        x,
        y,
        side,
        full,
        tilt,
        col,
        del: 0.7 * clamp((x - X0) / total) + 0.3 * rnd(),
      });
    // the mark: every module is a small grid of squares, tilted with it, so the pieces close up into the solid module
    MARK.forEach(([mx, my, mw, deg, col]) => {
      const n = Math.round(mw / 7);
      const cw = mw / n;
      const a = (deg * Math.PI) / 180;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < n; i++) {
          const lx = (i + 0.5) * cw - mw / 2;
          const ly = (j + 0.5) * 7 - 14;
          place(
            X0 + (mx + mw / 2 + lx * cos - ly * sin) * k0,
            Y0 + (my + 14 + lx * sin + ly * cos) * k0,
            5.4 * k0,
            [cw * k0, 7 * k0],
            a,
            col,
          );
        }
    });
    // the letters: one square per cell of a regular grid, sized by how much of the cell the letter covers
    const cell = Math.max(3, Math.round(7 * k0));
    const up = Math.ceil(fs);
    const o = document.createElement("canvas");
    o.width = Math.ceil(nameW) + cell * 2;
    o.height = Math.ceil(fs * 1.45);
    const oc = o.getContext("2d", { willReadFrequently: true });
    if (!oc) return end(true);
    type(oc, nameFont, -2 * k0);
    oc.fillStyle = "#000";
    put(oc, "ntropy", cell, up, -2 * k0);
    const px = oc.getImageData(0, 0, o.width, o.height).data;
    for (let y = 0; y + cell <= o.height; y += cell)
      for (let x = 0; x + cell <= o.width; x += cell) {
        let sum = 0;
        for (let j = 0; j < cell; j++)
          for (let i = 0; i < cell; i++) sum += px[((y + j) * o.width + x + i) * 4 + 3];
        const cov = sum / (255 * cell * cell);
        if (cov >= 0.24)
          place(
            X0 + 190 * k0 - cell + x + cell / 2,
            base - up + y + cell / 2,
            cell * 0.8 * Math.sqrt(cov),
            null,
            0,
            2,
          );
      }
    for (let i = W < 700 ? 70 : 140; i--;)
      bits.push({
        ...spot(),
        keep: false,
        x: 0,
        y: 0,
        side: 0,
        full: null,
        tilt: 0,
        col: 0,
        del: 0,
      });
    // the dotted paper of the brand sheet
    const tile = document.createElement("canvas");
    tile.width = tile.height = Math.round(24 * dpr);
    const tg = tile.getContext("2d");
    if (!tg) return end(true);
    tg.fillStyle = "#D5DAE2";
    tg.beginPath();
    tg.arc(tile.width / 2, tile.height / 2, 1.4 * dpr, 0, 6.2832);
    tg.fill();
    const paper = g.createPattern(tile, "repeat");
    const square = (
      x: number,
      y: number,
      w: number,
      h: number,
      rot: number,
      color: string,
      a: number,
    ) => {
      const c = Math.cos(rot) * dpr;
      const n = Math.sin(rot) * dpr;
      g.setTransform(c, n, -n, c, x * dpr, y * dpr);
      g.globalAlpha = a;
      g.fillStyle = color;
      g.fillRect(-w / 2, -h / 2, w, h);
    };

    const draw = (t: number) => {
      // how much of the uncertainty is gone: quick start, a pause while things lock, then done
      const p =
        t < 0.5
          ? 0
          : t < 1.4
            ? 0.42 * out(part(t, 0.5, 1.4))
            : t < 2.5
              ? 0.42 + 0.58 * inOut(part(t, 1.4, 2.5))
              : 1;
      const stage = t < 1.15 ? 0 : t < 2.4 ? 1 : 2;
      const measure = part(t, 0.5, 1.1);
      const reduce = part(t, 1.0, 1.6);
      const lock = part(t, 1.2, 2.45);
      const close = out(part(t, 2.45, 2.8)); // the pieces grow until each module is solid
      const solid = out(part(t, 2.5, 2.85)); // the letters turn solid as their squares fade
      const bitsOut = 1 - part(t, 2.65, 2.95);
      const llp = out(part(t, 2.7, 3.1));
      const line = out(part(t, 2.8, 3.25));
      const leave = part(t, 3.3, 3.6); // the name, the line, the count and the paper fade
      const go = inOut(part(t, 3.35, 4.0)); // the mark travels to the navigation
      const rise = inOut(part(t, 3.6, 4.15)); // the navy hero rises to the navigation's edge
      const wipeY = H - (H - navH) * rise;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalAlpha = 1;
      g.fillStyle = "#fff";
      g.fillRect(0, 0, cv.width, cv.height);
      if (leave < 1 && paper) {
        g.globalAlpha = 1 - leave;
        g.fillStyle = paper;
        g.fillRect(0, 0, cv.width, cv.height);
        g.globalAlpha = 1;
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (rise > 0) {
        g.fillStyle = INK;
        g.fillRect(0, wipeY, W, H - wipeY);
      }

      if (t < 2.95)
        bits.forEach((b) => {
          const lit = out((measure - b.d * 0.6) / 0.4);
          let a = out(part(t, 0.1 + b.d * 0.5, 0.6 + b.d * 0.5)) * (0.3 + 0.7 * lit);
          let w = loose;
          let h = loose;
          let c = DRIFT;
          // adrift
          let x = b.sx + Math.sin(t * 0.9 + b.ph) * 7;
          let y = b.sy + Math.cos(t * 0.8 + b.ph) * 7;
          let rot = b.sr + Math.sin(t * 0.7 + b.ph) * 0.3;
          if (!b.keep) {
            const gone = out((reduce - b.d * 0.5) / 0.5);
            a *= 1 - gone;
            w = h = loose * (1 - 0.5 * gone);
          } else {
            const q = inOut((lock - b.del * 0.55) / 0.45); // sorted from left to right
            x = mix(x, b.x, q);
            y = mix(y, b.y, q);
            rot = mix(rot, b.tilt, q);
            if (b.full) {
              w = mix(mix(loose, b.side, q), b.full[0], close);
              h = mix(mix(loose, b.side, q), b.full[1], close);
              if (t >= 2.85) return;
            } else {
              w = h = mix(loose, b.side, q);
              a *= bitsOut;
            }
            c =
              b.col === 0
                ? blend(DRIFT, SILVER, q)
                : b.col === 1
                  ? blend(DRIFT, ROYAL, part(q, 0.15, 0.7))
                  : blend(blend(DRIFT, ROYAL, part(q, 0.1, 0.5)), NAVY, part(q, 0.6, 1));
          }
          if (a >= 0.01) square(x, y, w, h, rot, rgb(c), a);
        });
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.globalAlpha = 1;

      if (t >= 2.85) {
        // the solid mark: on white above the rising edge, on navy below it
        const k = mix(k0, kn, go);
        const ox = mix(X0, NX, go);
        const oy = mix(Y0, NY, go);
        const mark = (onNavy: boolean) =>
          MARK.forEach(([mx, my, mw, deg, col]) =>
            square(
              ox + (mx + mw / 2) * k,
              oy + (my + 14) * k,
              mw * k,
              28 * k,
              (deg * Math.PI) / 180,
              rgb(col === 0 ? SILVER : col === 1 ? ROYAL : onNavy ? WHITE : NAVY),
              onNavy && col === 0 ? 0.5 : 1,
            ),
          );
        g.save();
        g.beginPath();
        g.rect(0, 0, W, wipeY);
        g.clip();
        mark(false);
        g.restore();
        if (rise > 0) {
          g.save();
          g.setTransform(dpr, 0, 0, dpr, 0, 0);
          g.beginPath();
          g.rect(0, wipeY, W, H - wipeY);
          g.clip();
          mark(true);
          g.restore();
        }
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.globalAlpha = 1;
      }
      if (leave >= 1) return;
      const fade = 1 - leave;
      if (solid > 0) {
        g.globalAlpha = solid * fade;
        g.fillStyle = INK;
        type(g, nameFont, -2 * k0);
        put(g, "ntropy", X0 + 190 * k0, base, -2 * k0);
      }
      if (llp > 0) {
        g.globalAlpha = llp * fade;
        g.fillStyle = rgb(ROYAL);
        type(g, llpFont, llpPx * 0.2);
        put(g, "LLP", X0 + llpX, base + 27.6 * k0, llpPx * 0.2);
      }
      if (line > 0) {
        // the line under the name, between two rules
        const y = Y0 + 140 * k0 + 36;
        type(g, "500 15px Jost", 0.3);
        g.textAlign = "center";
        const half = g.measureText("Uncertainty, quantified").width / 2 + 14;
        g.globalAlpha = line * fade;
        g.fillStyle = "#4D5B70";
        g.fillText("Uncertainty, quantified", W / 2, y);
        g.fillStyle = rgb(SILVER);
        g.fillRect(W / 2 - half - 34 * line, y - 5.5, 34 * line, 1);
        g.fillRect(W / 2 + half, y - 5.5, 34 * line, 1);
      }
      const ui = out(part(t, 0.4, 0.8)) * fade;
      if (ui > 0) {
        type(g, '500 11px "Geist Mono", ui-monospace, monospace', 1.8);
        g.textAlign = "center";
        g.globalAlpha = ui;
        g.fillStyle = "#6B7A90";
        g.fillText(STAGES[stage], W / 2, H - 66);
        g.fillStyle = INK;
        g.fillText(
          "UNCERTAINTY " + String(Math.round((1 - p) * 100)).padStart(3, "0") + "%",
          W / 2,
          H - 44,
        );
      }
      g.globalAlpha = 1;
    };
    // time only advances while frames are being drawn, so a tab opened in the background plays from the start
    let t = 0;
    let last = 0;
    const frame = (now: number) => {
      if (over) return;
      if (last) t += Math.min((now - last) / 1000, 0.1);
      last = now;
      draw(t);
      if (t >= 4.15) return end(false);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  };

  const fonts = Promise.all([
    document.fonts.load("600 100px Jost"),
    document.fonts.load("500 15px Jost"),
    document.fonts.load('500 11px "Geist Mono"'),
  ]).then(
    (f) => f[0].length > 0,
    () => false,
  );
  const slow = new Promise<boolean>((resolve) => window.setTimeout(resolve, 1500, false));
  Promise.race([fonts, slow]).then((ok) => {
    if (over) return;
    if (ok) play();
    else end(true);
  });
}
