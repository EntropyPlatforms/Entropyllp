// The small pieces of arithmetic every scene is built from.

export type Rgb = [number, number, number];

export const clamp = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
/** How far t has got from a to b, held to 0..1. */
export const part = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Ease out: quick start, gentle stop. */
export const out = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
/** Ease in and out, gently. */
export const soft = (t: number) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
/** Ease in and out, firmly. */
export const inOut = (t: number) => {
  t = clamp(t);
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
};

/** A repeatable stream of numbers in 0..1, so a scene looks the same on every visit. */
export const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/** Sets a canvas font and its tracking; older browsers have no letter-spacing on a canvas and draw without it. */
export const setType = (g: CanvasRenderingContext2D, font: string, spacing = "0px") => {
  g.font = font;
  if ("letterSpacing" in g) g.letterSpacing = spacing;
};
