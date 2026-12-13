import { clamp, type Rgb } from "./math";

// The truck that the two BharatTruck scenes share, and the pieces they both draw with.

export const NAVY: Rgb = [8, 28, 58];
export const ROYAL: Rgb = [37, 99, 235];
export const LIGHT: Rgb = [147, 180, 247];
export const SILVER: Rgb = [203, 213, 225];
export const PAPER = "#ECEFF3";
export const INK = "#081C3A";

/** The truck in its own units: length and height. Its origin is the ground under its rear end. */
export const L = 520;
export const TH = 200;

export const blend = (a: Rgb, b: Rgb, t: number) =>
  a.map((v, i) => Math.round(v + (b[i] - v) * clamp(t))) as Rgb;
export const rgb = (c: Rgb, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

/** Starts a rounded-rectangle path; the caller fills or strokes it. */
export const rr = (
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
};

/** The scenes need rounded rectangles on a canvas; a browser without them keeps the plain page. */
export const canDraw = () =>
  typeof CanvasRenderingContext2D !== "undefined" &&
  "roundRect" in CanvasRenderingContext2D.prototype;

function wheel(c: CanvasRenderingContext2D, x: number, y: number, r: number, ang: number) {
  c.fillStyle = "#0A1630";
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
  c.fillStyle = rgb(SILVER);
  c.beginPath();
  c.arc(x, y, r * 0.58, 0, 7);
  c.fill();
  c.fillStyle = "#0A1630";
  for (let i = 0; i < 5; i++) {
    const a = ang + (i * Math.PI * 2) / 5;
    c.beginPath();
    c.arc(x + Math.cos(a) * r * 0.36, y + Math.sin(a) * r * 0.36, r * 0.1, 0, 7);
    c.fill();
  }
  c.beginPath();
  c.arc(x, y, r * 0.15, 0, 7);
  c.fill();
}

/** A 32 ft container truck, flat-nosed, seen from the side and heading right. ang turns its wheels. */
export function truck(c: CanvasRenderingContext2D, ang: number) {
  // container
  c.fillStyle = INK;
  rr(c, 8, -198, 366, 142, 6);
  c.fill();
  c.fillStyle = "rgba(255,255,255,.07)";
  for (let x = 28; x < 366; x += 20) c.fillRect(x, -190, 2, 126);
  c.fillStyle = rgb(SILVER);
  c.fillRect(8, -92, 366, 4);
  // chassis and fuel tank
  c.fillStyle = "#16294A";
  c.fillRect(14, -56, 486, 12);
  c.fillStyle = "#31445F";
  rr(c, 214, -46, 92, 24, 6);
  c.fill();
  // cab
  c.fillStyle = INK;
  c.beginPath();
  c.moveTo(384, -44);
  c.lineTo(384, -170);
  c.quadraticCurveTo(384, -180, 394, -180);
  c.lineTo(458, -180);
  c.quadraticCurveTo(474, -180, 481, -166);
  c.lineTo(500, -116);
  c.quadraticCurveTo(504, -106, 504, -96);
  c.lineTo(504, -44);
  c.closePath();
  c.fill();
  // windscreen and side window
  c.fillStyle = rgb(SILVER);
  c.beginPath();
  c.moveTo(440, -168);
  c.lineTo(462, -168);
  c.quadraticCurveTo(469, -168, 472, -161);
  c.lineTo(489, -118);
  c.lineTo(440, -118);
  c.closePath();
  c.fill();
  c.fillStyle = rgb(SILVER, 0.5);
  rr(c, 396, -168, 34, 50, 4);
  c.fill();
  c.fillStyle = "rgba(255,255,255,.18)";
  c.fillRect(435, -112, 1.5, 62);
  c.fillRect(446, -104, 14, 3);
  // headlight and bumper
  c.fillStyle = rgb(SILVER);
  rr(c, 496, -86, 8, 13, 2);
  c.fill();
  c.fillStyle = "#31445F";
  rr(c, 488, -58, 22, 14, 3);
  c.fill();
  for (const x of [92, 152, 440]) wheel(c, x, -27, 27, ang);
}

let cabin: Path2D | undefined;

/** The BharatTruck app mark, s pixels square, with its top-left corner at x, y. */
export function btLogo(c: CanvasRenderingContext2D, x: number, y: number, s: number) {
  cabin ??= new Path2D("M296 236h64l52 56v24h-116z");
  c.save();
  c.translate(x, y);
  c.scale(s / 512, s / 512);
  c.fillStyle = "#2563eb";
  rr(c, 0, 0, 512, 512, 112);
  c.fill();
  c.fillStyle = "#fff";
  rr(c, 96, 196, 200, 120, 14);
  c.fill();
  c.fill(cabin);
  for (const wx of [168, 360]) {
    c.fillStyle = "#1e3a8a";
    c.beginPath();
    c.arc(wx, 340, 34, 0, 7);
    c.fill();
    c.fillStyle = "#fff";
    c.beginPath();
    c.arc(wx, 340, 16, 0, 7);
    c.fill();
  }
  c.restore();
}

/** One square module of the truck: where it sits relative to the truck's origin, its side, and whether it is a pale part. */
export type Module = { x: number; y: number; s: number; light: boolean };

/**
 * The truck broken into square modules, sampled from a drawing of it at scale k. Each module's side follows how much
 * of its cell the truck covers; fill is the side of a fully covered one, as a share of the cell.
 */
export function modules(k: number, minCell: number, fill: number): Module[] {
  const pad = 6;
  const o = document.createElement("canvas");
  o.width = Math.ceil((L + pad * 2) * k);
  o.height = Math.ceil((TH + pad * 2) * k);
  const c = o.getContext("2d", { willReadFrequently: true });
  if (!c || !o.width || !o.height) return [];
  c.translate(pad * k, (TH + pad) * k);
  c.scale(k, k);
  truck(c, 0);
  const d = c.getImageData(0, 0, o.width, o.height).data;
  const cell = Math.max(minCell, Math.round(6.5 * k));
  const cells: Module[] = [];
  for (let cy = 0; cy + cell <= o.height; cy += cell)
    for (let cx = 0; cx + cell <= o.width; cx += cell) {
      let a = 0;
      let l = 0;
      for (let y = cy; y < cy + cell; y++)
        for (let x = cx; x < cx + cell; x++) {
          const i = (y * o.width + x) * 4;
          const al = d[i + 3] / 255;
          a += al;
          l += (al * (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11)) / 255;
        }
      const cov = a / (cell * cell);
      if (cov < 0.28) continue;
      cells.push({
        x: cx + cell / 2 - pad * k,
        y: cy + cell / 2 - (TH + pad) * k,
        s: cell * fill * Math.sqrt(cov),
        light: l / a > 0.5,
      });
    }
  return cells;
}
