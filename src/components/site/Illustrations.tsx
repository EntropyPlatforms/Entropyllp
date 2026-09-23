import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Hero bento tiles                                                     */
/* ------------------------------------------------------------------ */

export function HeroTiles({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-3", className)}>
      {/* Strategy */}
      <div
        data-reveal
        className="hover-lift flex items-start justify-between rounded-2xl border border-line-dark bg-graphite p-5"
      >
        <div className="flex-1">
          <div className="font-display text-lg font-bold text-bone">Strategy</div>
          <div className="mt-3 space-y-2">
            {[
              ["Assess", "w-[52%]"],
              ["Roadmap", "w-[70%]"],
              ["Deploy", "w-[88%]"],
            ].map(([l, w], i) => (
              <div key={l} className="flex items-center gap-3">
                <span className="w-16 text-xs text-muted-dark">{l}</span>
                <span
                  className={cn("grow-x h-2.5 rounded-full bg-lilac", w)}
                  style={{ animationDelay: `${300 + i * 250}ms` }}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="ml-4 flex flex-col items-end gap-3 border-l border-line-dark pl-4">
          <span className="eyebrow text-muted-dark">01</span>
          <span className="eyebrow text-right leading-relaxed text-lilac">
            Ideas
            <br />
            to
            <br />
            impact
          </span>
        </div>
      </div>
      {/* Automation */}
      <div
        data-reveal
        style={{ "--d": "120ms" } as React.CSSProperties}
        className="hover-lift flex items-start justify-between rounded-2xl bg-lilac p-5 text-night"
      >
        <div className="flex-1">
          <div className="font-display text-lg font-bold">Automation</div>
          <div className="mt-2 space-y-1 text-xs text-night/75">
            <div>Capture</div>
            <div>Process</div>
            <div>Report</div>
          </div>
        </div>
        <Funnel animated className="mx-4 h-16 w-24 text-night" />
        <div className="flex flex-col items-end gap-3 border-l border-night/20 pl-4">
          <span className="eyebrow">02</span>
          <span className="eyebrow text-right leading-relaxed text-night/70">
            Less
            <br />
            manual
            <br />
            work
          </span>
        </div>
      </div>
      {/* Code */}
      <div
        data-reveal
        style={{ "--d": "240ms" } as React.CSSProperties}
        className="hover-lift rounded-2xl border border-line-dark bg-graphite p-5"
      >
        <div className="flex items-center justify-between">
          <div className="font-display text-lg font-bold text-bone">Code</div>
          <span className="eyebrow text-muted-dark">03</span>
        </div>
        <div className="mt-3 flex items-end justify-between gap-4">
          <CodeLines caret />
          <DeployedChip className="anim-pop pulse-ring" style={{ animationDelay: "900ms" }} />
        </div>
      </div>
    </div>
  );
}

export function CodeLines({
  light = false,
  lines,
  caret = false,
}: {
  light?: boolean;
  lines?: string[][];
  caret?: boolean;
}) {
  const rows = lines ?? [
    ["const", " product ", "=", " new ", "Solution", "();"],
    ["product", ".", "build", "();"],
    ["product", ".", "deploy", "();"],
    ["// real users. real impact."],
  ];
  return (
    <pre
      className={cn("font-mono text-[11px] leading-5", light ? "text-night/80" : "text-bone/80")}
    >
      {rows.map((r, i) => (
        <div key={i} className={cn(caret && i === rows.length - 1 && "caret")}>
          {r.map((t, j) => (
            <span
              key={j}
              className={cn(
                t.trim() === "const" && "text-lilac",
                (t === "build" || t === "deploy" || t === "Solution") && "text-[#7fb0ff]",
                t.startsWith("//") && "text-muted-dark italic",
              )}
            >
              {t}
            </span>
          ))}
        </div>
      ))}
    </pre>
  );
}

export function DeployedChip({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      style={style}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-lilac px-3 py-1 text-xs font-medium text-night",
        className,
      )}
    >
      Deployed <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  );
}

export function Funnel({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  const rows = [
    [0, 0, 120, 16],
    [15, 22, 90, 16],
    [30, 44, 60, 16],
    [45, 66, 30, 14],
  ];
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden>
      {rows.map(([x, y, w, h], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height={h}
          rx="2"
          fill="currentColor"
          className={cn(animated && "bar-pulse")}
          style={animated ? { animationDelay: `${i * 300}ms` } : undefined}
        />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Service corner glyphs                                                */
/* ------------------------------------------------------------------ */

export function ServiceGlyph({
  kind,
  className,
}: {
  kind: "compass" | "sparkle" | "terminal" | "megaphone";
  className?: string;
}) {
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 1.5,
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (kind === "compass")
    return (
      <svg viewBox="0 0 96 96" className={className} aria-hidden>
        <circle cx="48" cy="48" r="38" {...stroke} />
        <circle cx="48" cy="48" r="30" {...stroke} strokeDasharray="2 5" />
        <path d="M48 12v8M48 76v8M12 48h8M76 48h8" {...stroke} />
        <g className="origin-center transition-transform duration-[900ms] ease-out group-hover:rotate-[360deg]">
          <path d="M58 38 52 54 38 58 44 42Z" fill="#1f5be0" />
          <path d="M58 38 44 42 48 48Z" fill="#071a3f" />
        </g>
      </svg>
    );
  if (kind === "megaphone")
    return (
      <svg viewBox="0 0 96 96" className={className} aria-hidden>
        <path d="M16 40h14l26-16v48L30 56H16z" {...stroke} />
        <path d="M22 56v14h10" {...stroke} />
        <path
          d="M66 36c6 6 6 18 0 24M74 28c10 10 10 30 0 40M82 20c14 14 14 42 0 56"
          stroke="#1f5be0"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          className="origin-left transition-transform duration-500 group-hover:scale-110 group-hover:animate-pulse"
        />
      </svg>
    );
  if (kind === "terminal")
    return (
      <svg viewBox="0 0 96 96" className={className} aria-hidden>
        <rect x="14" y="20" width="68" height="56" rx="8" {...stroke} />
        <path d="M28 40l10 8-10 8M46 58h16" {...stroke} />
        <circle cx="70" cy="66" r="3" fill="#1f5be0" className="bar-pulse" />
      </svg>
    );
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden>
      <circle cx="48" cy="48" r="10" {...stroke} />
      <circle cx="20" cy="30" r="6" {...stroke} />
      <circle cx="76" cy="30" r="6" {...stroke} />
      <circle cx="20" cy="70" r="6" {...stroke} />
      <circle cx="76" cy="70" r="6" {...stroke} />
      <path d="M26 33l14 9M70 33l-14 9M26 67l14-9M70 67l-14-9" {...stroke} />
      <path d="M48 20v-8M48 84v-8" {...stroke} />
      <circle cx="48" cy="48" r="4" fill="#1f5be0" className="bar-pulse" />
      <circle cx="48" cy="48" r="7" fill="none" stroke="#1f5be0" strokeWidth="1">
        <animate attributeName="r" values="5;14;5" dur="2.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0;0.8" dur="2.6s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Service illustrations (overview rows + detail hero)                  */
/* ------------------------------------------------------------------ */

const AGENT_PATHS = ["M60 40 L160 75", "M60 110 L160 75", "M160 75 L260 40", "M160 75 L260 110"];

export function ServiceArt({
  kind,
  className,
}: {
  kind: "roadmap" | "agents" | "code" | "funnel";
  className?: string;
}) {
  if (kind === "roadmap")
    return (
      <div className={cn("rounded-2xl bg-haze p-6", className)}>
        <div className="eyebrow text-night/70">Ideas to a roadmap</div>
        <div className="mt-5 flex items-center gap-4">
          <div className="grid grid-cols-2 gap-2">
            {["Vendor portal", "OEE", "Forecast", "Quality"].map((n, i) => (
              <div
                key={n}
                style={{ animationDelay: `${i * 700}ms` }}
                className={cn(
                  "anim-float h-12 w-16 rounded-md bg-lilac/70 p-1.5 text-[9px] font-medium text-night/80 shadow-sm",
                  i % 2 ? "rotate-2" : "-rotate-2",
                )}
              >
                {n}
              </div>
            ))}
          </div>
          <span className="flow-h h-px w-6 text-night" />
          <div className="flex-1 rounded-lg border border-night/20 bg-white p-3">
            <div className="space-y-2">
              {[
                ["Q1", "w-1/3"],
                ["Q2", "w-2/3"],
                ["Q3", "w-full"],
              ].map(([q, w], i) => (
                <div key={q} className="flex items-center gap-2">
                  <span className="w-5 text-[9px] text-night/60">{q}</span>
                  <span
                    className={cn("grow-x h-2 rounded-full bg-night", w)}
                    style={{ animationDelay: `${400 + i * 300}ms` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="eyebrow mt-5 flex justify-between text-night/60">
          <span>Uncover</span>
          <span>→</span>
          <span>Prioritise</span>
          <span>→</span>
          <span>Plan</span>
          <span>→</span>
          <span>Build</span>
        </div>
      </div>
    );
  if (kind === "funnel")
    return (
      <div className={cn("rounded-2xl bg-haze p-6", className)}>
        <div className="eyebrow text-night/70">Awareness to revenue</div>
        <div className="mt-5 flex items-center gap-5">
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className={cn("h-2.5 w-2.5 rounded-full", i % 3 === 0 ? "bg-night" : "bg-lilac")}
              />
            ))}
          </div>
          <span className="flow-h h-px w-6 text-night" />
          <Funnel animated className="h-20 w-28 text-night" />
          <div className="ml-auto space-y-2 rounded-lg border border-night/20 bg-white px-3 py-2">
            {[
              ["↑ 3.2x", "Pipeline"],
              ["↑ 45%", "Activation"],
              ["↑ 2.8x", "Revenue"],
            ].map(([v, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <span className="font-display text-sm font-bold text-night">{v}</span>
                <span className="text-[9px] text-night/60">{l}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="eyebrow mt-5 flex justify-between text-night/60">
          <span>Attract</span>
          <span>→</span>
          <span>Convert</span>
          <span>→</span>
          <span>Retain</span>
          <span>→</span>
          <span>Grow</span>
        </div>
      </div>
    );
  if (kind === "code")
    return (
      <div className={cn("rounded-2xl bg-haze p-6", className)}>
        <div className="eyebrow text-night/70">Ideas to production</div>
        <div className="mt-5 flex items-stretch gap-4">
          <div className="flex-1 rounded-xl bg-night p-4">
            <CodeLines
              lines={[
                ["const", " product ", "=", " await ", "build", "();"],
                ["const", " users ", "=", " await ", "scale", "();"],
                ["const", " impact ", "=", " await ", "repeat", "();"],
                ["// with confidous"],
              ]}
            />
            <DeployedChip
              className="anim-pop pulse-ring mt-3"
              style={{ animationDelay: "700ms" }}
            />
          </div>
          <div className="w-24 rounded-2xl border-4 border-night bg-white p-2">
            <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-night/30" />
            <div className="h-10 rounded bg-lilac/70" />
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded bg-night/20" />
              <div className="h-1.5 w-3/4 rounded bg-night/20" />
              <div className="h-1.5 w-1/2 rounded bg-night/20" />
            </div>
          </div>
        </div>
      </div>
    );
  // agents
  return (
    <div className={cn("rounded-2xl bg-haze p-6", className)}>
      <div className="eyebrow text-night/70">Agents in the loop</div>
      <div className="relative mt-4">
        <svg viewBox="0 0 320 150" className="w-full" aria-hidden>
          <g stroke="#071a3f" strokeOpacity="0.55" strokeWidth="1.2" fill="none">
            {AGENT_PATHS.map((d) => (
              <path key={d} d={d} className="flow-line" />
            ))}
          </g>
          {AGENT_PATHS.map((d, i) => (
            <circle key={d} r="3" fill="#1f5be0">
              <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={d} />
            </circle>
          ))}
          <rect x="106" y="50" width="108" height="50" rx="25" fill="#1f5be0" opacity="0.25">
            <animate
              attributeName="opacity"
              values="0.35;0;0.35"
              dur="2.4s"
              repeatCount="indefinite"
            />
            <animate attributeName="x" values="112;100;112" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="y" values="56;44;56" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="width" values="96;120;96" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="height" values="38;62;38" dur="2.4s" repeatCount="indefinite" />
          </rect>
          {[
            [60, 40, "Calls"],
            [60, 110, "Documents"],
            [260, 40, "Database"],
            [260, 110, "Dashboard"],
          ].map(([x, y, l]) => (
            <g key={String(l)}>
              <rect
                x={Number(x) - 40}
                y={Number(y) - 14}
                width="80"
                height="28"
                rx="14"
                fill="#fff"
                stroke="#071a3f"
                strokeWidth="1"
              />
              <text
                x={x}
                y={Number(y) + 4}
                textAnchor="middle"
                fontSize="10"
                fontFamily="Inter, sans-serif"
                fill="#071a3f"
              >
                {l}
              </text>
            </g>
          ))}
          <rect x="112" y="56" width="96" height="38" rx="19" fill="#1f5be0" />
          <text
            x="160"
            y="80"
            textAnchor="middle"
            fontSize="11"
            fontWeight="600"
            fontFamily="Space Grotesk, sans-serif"
            fill="#ffffff"
          >
            AI Agent
          </text>
        </svg>
      </div>
      <div className="eyebrow mt-2 flex justify-between text-night/60">
        <span>Listen</span>
        <span>→</span>
        <span>Reason</span>
        <span>→</span>
        <span>Act</span>
        <span>→</span>
        <span>Record</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Insight art                                                          */
/* ------------------------------------------------------------------ */

export function InsightArt({ kind, className }: { kind: string; className?: string }) {
  const s = { stroke: "#071a3f", strokeWidth: 1.5, fill: "none" };
  return (
    <div className={cn("flex items-center justify-center rounded-xl bg-haze", className)}>
      <svg viewBox="0 0 240 140" className="h-full w-full p-4" aria-hidden>
        {kind === "planes" && (
          <>
            <path d="M20 110c30 0 40-60 80-60" {...s} />
            <path d="M90 30l50 20v60l-50-20z" fill="#071a3f" />
            <path d="M120 40l50 20v60l-50-20z" {...s} fill="#e6eefb" />
            <path d="M150 25l50 20v60l-50-20z" fill="#1f5be0" />
            <path d="M205 40l10-8" {...s} />
          </>
        )}
        {kind === "mountains" && (
          <>
            <circle cx="180" cy="36" r="10" fill="#1f5be0" />
            <path d="M10 120 70 50l40 45 30-30 40 55z" fill="#071a3f" />
            <path d="M60 120l50-55 35 40 25-25 40 40" {...s} />
          </>
        )}
        {kind === "code" && (
          <>
            <rect x="60" y="30" width="120" height="80" rx="6" fill="#071a3f" />
            <rect x="80" y="20" width="120" height="80" rx="6" {...s} fill="#fff" />
            <text x="95" y="48" fontFamily="monospace" fontSize="12" fill="#071a3f">
              // build
            </text>
            <text x="95" y="66" fontFamily="monospace" fontSize="12" fill="#071a3f">
              // ship
            </text>
            <text x="95" y="84" fontFamily="monospace" fontSize="12" fill="#071a3f">
              // iterate
            </text>
          </>
        )}
        {kind === "circles" && (
          <>
            <circle cx="95" cy="70" r="45" {...s} />
            <circle cx="145" cy="70" r="45" {...s} />
            <path d="M120 33a45 45 0 0 1 0 74a45 45 0 0 1 0-74z" fill="#1f5be0" />
          </>
        )}
        {kind === "steps" && (
          <>
            {[0, 1, 2, 3].map((i) => (
              <rect
                key={i}
                x={40 + i * 40}
                y={100 - i * 22}
                width="36"
                height={22 + i * 22}
                {...s}
                fill={i === 3 ? "#071a3f" : "#fff"}
              />
            ))}
            <path d="M196 34v-16M196 18l16 6-16 6" {...s} stroke="#1f5be0" />
          </>
        )}
        {kind === "phone" && (
          <>
            <rect x="95" y="15" width="50" height="110" rx="10" {...s} fill="#fff" />
            <rect x="103" y="30" width="34" height="8" rx="4" fill="#e6eefb" />
            <rect x="103" y="44" width="34" height="8" rx="4" fill="#071a3f" />
            <rect x="103" y="58" width="34" height="8" rx="4" fill="#e6eefb" />
            <ellipse cx="120" cy="70" rx="60" ry="16" {...s} strokeDasharray="4 4" />
            <circle cx="60" cy="72" r="5" fill="#1f5be0" />
          </>
        )}
        {kind === "road" && (
          <>
            <circle cx="180" cy="40" r="16" fill="#1f5be0" />
            <path d="M0 130c60-10 90-60 240-70" {...s} strokeWidth="10" stroke="#071a3f" />
            <path
              d="M0 130c60-10 90-60 240-70"
              stroke="#fff"
              strokeWidth="1.5"
              strokeDasharray="6 8"
              fill="none"
            />
          </>
        )}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 404 art                                                              */
/* ------------------------------------------------------------------ */

export function NotFoundArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 900 320" className={className} aria-hidden>
      <defs>
        <pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M60 0H0V60" fill="none" stroke="#071a3f" strokeOpacity="0.08" />
        </pattern>
      </defs>
      <rect width="900" height="320" fill="url(#g)" />
      <text
        x="450"
        y="230"
        textAnchor="middle"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="280"
        fill="none"
        stroke="#071a3f"
        strokeWidth="2"
      >
        404
      </text>
      <path d="M40 200c60 0 60-70 120-70h60" fill="none" stroke="#071a3f" strokeWidth="2" />
      <circle cx="40" cy="200" r="5" fill="#071a3f" />
      <text
        x="40"
        y="180"
        fontSize="11"
        letterSpacing="2"
        fontFamily="Space Grotesk"
        fill="#071a3f"
      >
        IDEA
      </text>
      <path d="M220 130H760" fill="none" stroke="#071a3f" strokeWidth="2" />
      <circle r="5" fill="#1f5be0">
        <animateMotion dur="4s" repeatCount="indefinite" path="M40 200c60 0 60-70 120-70h60 H760" />
      </circle>
      <circle r="5" fill="#1f5be0">
        <animateMotion dur="4s" repeatCount="indefinite" path="M40 200c60 0 60-70 120-70h60 H760" />
      </circle>
      <path
        d="M760 130H860"
        fill="none"
        stroke="#071a3f"
        strokeWidth="2"
        strokeDasharray="6 6"
        strokeOpacity="0.5"
      />
      {[
        [300, "PLAN"],
        [500, "BUILD"],
        [700, "LAUNCH"],
      ].map(([x, l]) => (
        <g key={String(l)}>
          <circle cx={x} cy="130" r="9" fill="#e6eefb" stroke="#071a3f" strokeWidth="2" />
          <text
            x={x}
            y="108"
            textAnchor="middle"
            fontSize="11"
            letterSpacing="2"
            fontFamily="Space Grotesk"
            fill="#071a3f"
          >
            {l}
          </text>
        </g>
      ))}
      <circle
        cx="860"
        cy="130"
        r="9"
        fill="none"
        stroke="#071a3f"
        strokeWidth="2"
        strokeDasharray="4 3"
        strokeOpacity="0.5"
      />
    </svg>
  );
}
