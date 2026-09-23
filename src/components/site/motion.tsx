import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Scroll reveal: any element with data-reveal fades/slides in once.   */
/* Mounted once in the root; re-scans after every route change.        */
/* ------------------------------------------------------------------ */

let io: IntersectionObserver | null = null;
let mo: MutationObserver | null = null;

function reveal(el: Element) {
  el.setAttribute("data-in", "");
}

function scan() {
  document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => {
    // Anything already inside the viewport is shown straight away, so content
    // never depends on the observer firing (hidden tabs, prerender, etc).
    if (el.getBoundingClientRect().top < window.innerHeight * 1.1) reveal(el);
    else io?.observe(el);
  });
}

function ensureObservers() {
  if (typeof IntersectionObserver === "undefined") {
    document.querySelectorAll("[data-reveal]").forEach(reveal);
    return;
  }
  io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          reveal(e.target);
          io?.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  // Started only after a page has mounted (i.e. after hydration), so React
  // never sees DOM we changed while it was still hydrating.
  mo ??= (() => {
    const m = new MutationObserver(scan);
    m.observe(document.body, { childList: true, subtree: true });
    return m;
  })();
}

/**
 * Call from every page component. Runs after that page has hydrated, marks
 * in-view elements immediately and observes the rest.
 */
export function useReveal() {
  useEffect(() => {
    ensureObservers();
    scan();
  }, []);
}

/* ------------------------------------------------------------------ */
/* Count-up number for stats                                            */
/* ------------------------------------------------------------------ */

export function CountUp({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  const target = m ? Number(m[2]) : 0;
  useEffect(() => {
    const el = ref.current;
    if (!el || !target) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  if (!m) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className}>
      {m[1]}
      {n}
      {m[3]}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee                                                              */
/* ------------------------------------------------------------------ */

export function Marquee({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("marquee", className)}>
      <div className="marquee-track">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Drifting node network for dark heroes                                */
/* ------------------------------------------------------------------ */

const NODES = [
  [8, 22],
  [20, 62],
  [31, 18],
  [44, 48],
  [56, 14],
  [63, 72],
  [72, 36],
  [84, 58],
  [92, 20],
  [38, 86],
  [78, 88],
  [14, 90],
];
const LINKS: [number, number][] = [
  [0, 1],
  [0, 2],
  [2, 3],
  [1, 3],
  [3, 4],
  [3, 6],
  [4, 6],
  [6, 7],
  [5, 7],
  [6, 8],
  [3, 5],
  [9, 5],
  [7, 10],
  [1, 11],
  [9, 11],
];

export function NetworkBg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden
    >
      <g stroke="#2ed3e6" strokeOpacity="0.22" strokeWidth="0.15" fill="none">
        {LINKS.map(([a, b], i) => (
          <line
            key={i}
            x1={NODES[a][0]}
            y1={NODES[a][1]}
            x2={NODES[b][0]}
            y2={NODES[b][1]}
            className="flow-line"
            style={{ animationDuration: `${3 + (i % 4)}s` }}
          />
        ))}
      </g>
      {NODES.map(([x, y], i) => (
        <g
          key={i}
          className="drift"
          style={
            {
              "--dx": `${(i % 3) - 1}px`,
              "--dy": `${((i + 1) % 3) - 1}px`,
              "--t": `${7 + (i % 5)}s`,
            } as CSSProperties
          }
        >
          <circle
            cx={x}
            cy={y}
            r={i % 4 === 0 ? 0.9 : 0.55}
            fill="#2ed3e6"
            fillOpacity={i % 4 === 0 ? 0.9 : 0.55}
          />
          {i % 4 === 0 && (
            <circle cx={x} cy={y} r="2" fill="none" stroke="#2ed3e6" strokeWidth="0.15">
              <animate attributeName="r" values="1;3.2;1" dur="3.5s" repeatCount="indefinite" />
              <animate
                attributeName="stroke-opacity"
                values="0.5;0;0.5"
                dur="3.5s"
                repeatCount="indefinite"
              />
            </circle>
          )}
        </g>
      ))}
      {LINKS.slice(0, 6).map(([a, b], i) => (
        <circle key={`m${i}`} r="0.45" fill="#ffffff" fillOpacity="0.9">
          <animateMotion
            dur={`${5 + i}s`}
            repeatCount="indefinite"
            path={`M${NODES[a][0]} ${NODES[a][1]} L${NODES[b][0]} ${NODES[b][1]}`}
          />
        </circle>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Mouse parallax tilt wrapper                                          */
/* ------------------------------------------------------------------ */

export function Tilt({
  children,
  className,
  max = 6,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={cn(
        "transition-transform duration-300 ease-out will-change-transform [transform-style:preserve-3d]",
        className,
      )}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}
