import { Link } from "@tanstack/react-router";
import { ArrowRight, Linkedin, Mail } from "lucide-react";
import type { ReactNode } from "react";

import { WorkMock } from "./Mockup";
import { CountUp, NetworkBg } from "./motion";
import { Avatar, Chip, Eyebrow, Hand, TextLink } from "./ui";
import agraney from "@/assets/agraney.jpg";
import kartik from "@/assets/kartik.jpg";
import { STATS, TEAM, type Advisor, type CaseStudy, type Partner } from "@/lib/site";
import { cn } from "@/lib/utils";

export const PHOTOS: Record<Partner["slug"], string> = { kartik, agraney };

/* ------------------------------------------------------------------ */
/* Inner page header (dark)                                             */
/* ------------------------------------------------------------------ */

export function PageHeader({
  crumbs,
  eyebrow,
  title,
  text,
  right,
  className,
  children,
}: {
  crumbs?: { label: string; to?: string }[];
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  right?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn("grid-night relative overflow-hidden text-bone", className)}>
      <NetworkBg className="opacity-70" />
      <div className="container-x relative grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-16">
        <div data-reveal>
          {crumbs && (
            <nav className="mb-5 flex items-center gap-2 text-xs text-muted-dark">
              {crumbs.map((c, i) => (
                <span key={c.label} className="flex items-center gap-2">
                  {c.to ? (
                    <Link to={c.to} className="hover:text-bone">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-bone/80">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span>/</span>}
                </span>
              ))}
            </nav>
          )}
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-[40px] sm:text-[52px] lg:text-[60px]">{title}</h1>
          {text && (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
              {text}
            </p>
          )}
          {children}
        </div>
        {right && (
          <div
            data-reveal
            style={{ "--d": "150ms" } as React.CSSProperties}
            className="lg:justify-self-end"
          >
            {right}
          </div>
        )}
      </div>
    </section>
  );
}

/** Handwritten note + vertical rule + eyebrow list, used on the right of page headers. */
export function HeaderNote({ note, items }: { note: string; items: string[] }) {
  return (
    <div className="flex items-center gap-6">
      <Hand className="max-w-[10rem] rotate-[-6deg] text-[30px]">{note}</Hand>
      <div className="h-24 w-px bg-line-dark" />
      <ul className="eyebrow space-y-1.5 text-muted-dark">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
        <li className="pt-1 text-bone">—</li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Work cards                                                           */
/* ------------------------------------------------------------------ */

export function WorkCard({
  cs,
  size = "md",
  className,
}: {
  cs: CaseStudy;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: cs.slug }}
      className={cn(
        "group hover-lift flex flex-col overflow-hidden rounded-3xl border border-line bg-white/70 hover:border-flare/40",
        className,
      )}
    >
      <WorkMock
        kind={cs.mock}
        compact={size === "sm"}
        className={cn(
          "m-2 rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]",
          size === "lg" ? "h-64 sm:h-80" : "h-56",
        )}
      />
      <div className="flex flex-1 flex-col p-5 pt-3">
        <div className="font-display text-xl font-bold">{cs.client}</div>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {cs.tags.map((t) => (
            <Chip key={t} tone="outline" className="text-[11px]">
              {t}
            </Chip>
          ))}
        </div>
        <div className="mt-4 font-display text-[17px] font-bold leading-snug">{cs.headline}</div>
        <p className="mt-1.5 text-sm text-muted-light">{cs.summary}</p>
        <span className="mt-auto flex items-center justify-end pt-4 text-night transition group-hover:text-flare">
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function WorkCardWide({ cs, className }: { cs: CaseStudy; className?: string }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: cs.slug }}
      className={cn(
        "group grid overflow-hidden rounded-3xl border border-line bg-haze/60 p-3 sm:grid-cols-[1.2fr_1fr]",
        className,
      )}
    >
      <WorkMock kind={cs.mock} className="h-56 sm:h-64" />
      <div className="flex flex-col p-4 sm:p-6">
        <div className="eyebrow text-night/60">{cs.kicker}</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {cs.tags.map((t) => (
            <Chip key={t} tone="outline" className="text-[11px]">
              {t}
            </Chip>
          ))}
        </div>
        <div className="mt-4 font-display text-xl font-bold leading-snug">{cs.headline}</div>
        <p className="mt-2 text-sm text-muted-light">{cs.summary}</p>
        <span className="mt-auto pt-5">
          <span className="inline-flex items-center gap-1.5 border-b border-flare pb-0.5 text-sm font-medium group-hover:text-flare">
            Read case study <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Partners                                                             */
/* ------------------------------------------------------------------ */

export function PartnerCard({ p, className }: { p: Partner; className?: string }) {
  return (
    <div
      data-reveal
      className={cn("group hover-lift rounded-3xl border border-line bg-white/70 p-3", className)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-haze">
        <span className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-[45%] rounded-full bg-lilac/60" />
        <img
          src={PHOTOS[p.slug]}
          alt={p.name}
          className="relative h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex items-start justify-between gap-3 p-3 pb-2">
        <div>
          <div className="font-display text-lg font-bold">{p.name}</div>
          <div className="text-sm text-muted-light">{p.role}</div>
          <p className="mt-2 text-sm text-muted-light">{p.focus}</p>
        </div>
        <a
          href={p.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={`${p.name} on LinkedIn`}
          className="mt-1 text-night hover:text-flare"
        >
          <Linkedin className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

export function PartnerRow({ p }: { p: Partner }) {
  return (
    <div className="grid items-center gap-6 border-b border-line py-8 md:grid-cols-[180px_1.4fr_1fr]">
      <div className="relative aspect-[4/5] w-44 overflow-hidden rounded-2xl bg-haze md:w-auto">
        <span className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-[45%] rounded-full bg-lilac/60" />
        <img
          src={PHOTOS[p.slug]}
          alt={p.name}
          className="relative h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div>
        <div className="eyebrow text-flare">{p.role}</div>
        <h3 className="mt-2 text-[28px] sm:text-[32px]">{p.name}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-light">{p.bio}</p>
      </div>
      <div className="border-l border-line pl-6">
        <div className="text-xs text-muted-light">Focus areas</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.areas.map((a) => (
            <Chip key={a}>{a}</Chip>
          ))}
        </div>
        <div className="mt-4 text-sm text-muted-light">
          <span className="text-night">Education:</span> {p.education}
        </div>
        <div className="mt-4 flex items-center gap-4 text-sm">
          <a
            href={p.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.name} on LinkedIn`}
            className="text-night hover:text-flare"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${p.email}`}
            className="flex items-center gap-2 text-night hover:text-flare"
          >
            <Mail className="h-4 w-4" />
            <span className="underline decoration-flare underline-offset-4">{p.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function AdvisorCard({ a, index }: { a: Advisor; index: number }) {
  return (
    <div
      data-reveal
      style={{ "--d": `${index * 120}ms` } as React.CSSProperties}
      className="hover-lift flex flex-col rounded-3xl border border-line bg-white/70 p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-lilac/60 font-display text-lg font-bold text-night">
          {a.initials}
        </span>
        <div className="text-right">
          <div className="font-display text-[34px] font-bold leading-none">{a.years}</div>
          <div className="mt-1 text-xs text-muted-light">years of experience</div>
        </div>
      </div>
      {a.badge && (
        <span className="mt-5 self-start rounded-full bg-night px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-lilac">
          {a.badge}
        </span>
      )}
      <h3 className={cn("text-[26px] leading-tight", a.badge ? "mt-3" : "mt-5")}>{a.name}</h3>
      <div className="eyebrow mt-2 text-flare">{a.role}</div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {a.companies.map((c) => (
          <span
            key={c}
            className="rounded-md border border-night/15 bg-bone px-2.5 py-1 font-display text-sm font-bold"
          >
            {c}
          </span>
        ))}
      </div>
      <div className="mt-6 border-t border-line pt-5">
        <div className="text-xs text-muted-light">Professional experience</div>
        <ul className="mt-2 space-y-1 text-sm text-night">
          {a.experience.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </div>
      <div className="mt-5">
        <div className="text-xs text-muted-light">Core expertise</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {a.expertise.map((x) => (
            <Chip key={x}>{x}</Chip>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AvatarStack({ dark = true, size = "h-9 w-9" }: { dark?: boolean; size?: string }) {
  return (
    <div className="flex -space-x-2">
      {TEAM.map((p) => (
        <Avatar
          key={p.slug}
          src={PHOTOS[p.slug]}
          alt={p.name}
          className={cn(size, dark ? "ring-night" : "ring-bone")}
        />
      ))}
    </div>
  );
}

export function LeadCard({ slug, ctaLabel }: { slug: Partner["slug"]; ctaLabel?: string }) {
  const p = TEAM.find((t) => t.slug === slug)!;
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {TEAM.map((t) => (
          <div key={t.slug} className="rounded-2xl border border-line bg-white/70 p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-haze">
              <span className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-[45%] rounded-full bg-lilac/60" />
              <img
                src={PHOTOS[t.slug]}
                alt={t.name}
                className="relative h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <div className="flex items-start justify-between p-2 pb-1">
              <div>
                <div className="font-display text-sm font-bold">{t.name}</div>
                <div className="text-xs text-muted-light">{t.role}</div>
              </div>
              <a
                href={t.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t.name} on LinkedIn`}
                className="text-night hover:text-flare"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
      <p className="accent-serif mt-5 text-center text-lg text-night/80">“{p.quote}”</p>
      <div className="mt-3 text-center">
        <TextLink to="/contact" search={{ with: p.slug }}>
          {ctaLabel ?? `Book a call with ${p.first}`}
        </TextLink>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stats / timeline / tools                                             */
/* ------------------------------------------------------------------ */

export function StatsRow({
  tone = "light",
  stats = STATS,
}: {
  tone?: "light" | "dark";
  stats?: string[][];
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 lg:grid-cols-4",
        tone === "dark" ? "divide-line-dark" : "divide-line",
        "lg:divide-x",
      )}
    >
      {stats.map(([k, v], i) => (
        <div
          key={v}
          data-reveal
          style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
          className="px-2 py-4 lg:px-8 lg:first:pl-0"
        >
          <CountUp
            value={k}
            className={cn(
              "block font-display text-[44px] font-bold leading-none lg:text-[56px]",
              tone === "dark" ? "text-lilac" : "text-night",
            )}
          />
          <div className={cn("mt-2 text-sm", tone === "dark" ? "text-bone/80" : "text-night/80")}>
            {v}
          </div>
        </div>
      ))}
    </div>
  );
}

export function HTimeline({
  steps,
  tone = "light",
}: {
  steps: { title: string; meta?: string; bullets?: string[] }[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className="grid gap-6 md:grid-cols-4">
      {steps.map((s, i) => (
        <div
          key={s.title}
          data-reveal
          style={{ "--d": `${i * 140}ms` } as React.CSSProperties}
          className="relative"
        >
          <div className="flex items-center gap-3">
            <span
              style={{ animationDelay: `${i * 550}ms` }}
              className={cn(
                "pulse-ring flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-display text-xs font-bold",
                dark ? "border-lilac bg-night text-lilac" : "border-lilac bg-haze text-night",
              )}
            >
              0{i + 1}
            </span>
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "flow-h hidden h-px flex-1 md:block",
                  dark ? "text-lilac/70" : "text-night/40",
                )}
              />
            )}
          </div>
          <div className={cn("mt-3 font-display text-base font-bold", dark && "text-bone")}>
            {s.title}
          </div>
          {s.meta && (
            <div className={cn("text-sm", dark ? "text-lilac" : "text-flare")}>{s.meta}</div>
          )}
          {s.bullets && (
            <ul
              className={cn("mt-2 space-y-1 text-sm", dark ? "text-bone/70" : "text-muted-light")}
            >
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span>•</span>
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export function ToolChips({ tools, className }: { tools: string[]; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {tools.map((t) => (
        <span
          key={t}
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-white/70 px-3 py-2 text-sm font-medium"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-night font-display text-[10px] font-bold text-bone">
            {t.slice(0, 1)}
          </span>
          {t}
        </span>
      ))}
    </div>
  );
}
