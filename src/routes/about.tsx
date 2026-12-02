import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageSquare, Rocket, Shield, Users } from "lucide-react";

import { AdvisorCard, PartnerRow, StatsRow } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/Cta";
import { Footer } from "@/components/site/Footer";
import { NetworkBg, useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { Eyebrow, Hand, SectionHead } from "@/components/site/ui";
import { ADDRESS, ADVISORS, ADVISORS_INTRO, TEAM } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Confidous" },
      {
        name: "description",
        content:
          "Confidous is a Delhi-based, founder-led AI business transformation studio. Two founders across strategy, analytics and AI engineering — on every engagement.",
      },
    ],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  {
    n: "01",
    Icon: Users,
    t: "Founders, not account managers.",
    d: "You work directly with the people who care about the outcome, not layers of middle management.",
  },
  {
    n: "02",
    Icon: MessageSquare,
    t: "Honest over agreeable — we'll tell you when not to build.",
    d: "If something doesn't make sense, we'll say it. Your success matters more than a project.",
  },
  {
    n: "03",
    Icon: Rocket,
    t: "Ship small, learn fast.",
    d: "We believe in momentum, real feedback and iterative growth over perfection and delays.",
  },
  {
    n: "04",
    Icon: Shield,
    t: "Conflict-free — we never work with your direct competitor during an engagement.",
    d: "Your trust is everything. We keep it that way.",
  },
];

function AboutPage() {
  useReveal();
  return (
    <div className="min-h-screen bg-bone">
      <Nav />

      <section className="grid-night relative overflow-hidden text-bone">
        <NetworkBg className="opacity-70" />
        <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-[1.2fr_1fr] lg:py-20">
          <div data-reveal>
            <Eyebrow tone="dark">About Confidous</Eyebrow>
            <h1 className="mt-5 text-[40px] leading-[1.02] sm:text-[52px] lg:text-[60px]">
              We're founders who consult — not consultants who've{" "}
              <span className="accent-serif text-lilac">never built.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
              Confidous is a Delhi-based AI business transformation studio run by two founders
              across strategy, analytics and AI engineering.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
              Every engagement is led by a founder — the same people building our own AI products,
              DataLens and SportLens, applying that lens to your business.
            </p>
          </div>
          <div className="relative rounded-3xl border border-line-dark bg-graphite p-8">
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Ideas", "People"],
                ["Products", "Progress"],
              ].map((r) => (
                <div key={r[0]} className="contents">
                  {r.map((w) => (
                    <div
                      key={w}
                      className="rounded-xl border border-line-dark p-4 font-display text-lg font-bold"
                    >
                      {w}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-night p-4">
              <span className="font-display text-sm font-bold uppercase tracking-widest text-lilac">
                Good products · brighter tomorrows
              </span>
              <Hand className="text-[24px]">A brighter tomorrow, together.</Hand>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <SectionHead
          n="01"
          eyebrow="What we believe"
          title="Principles that guide our work."
          right="Same values. Different problems."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <div
              key={p.n}
              data-reveal
              className="hover-lift flex gap-5 rounded-2xl border border-line bg-white/60 p-6"
            >
              <span className="eyebrow pt-1 text-muted-light">{p.n}</span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-haze">
                <p.Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-base font-bold leading-snug">{p.t}</div>
                <p className="mt-1.5 text-sm text-muted-light">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x pb-16">
        <SectionHead
          n="02"
          eyebrow="The founders"
          title="Two founders. One table."
          right="Builders. Operators. Founders."
        />
        <div className="mt-4">
          {TEAM.map((p) => (
            <PartnerRow key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <section className="container-x pb-16">
        <SectionHead
          n="03"
          eyebrow="Leadership & advisory"
          title="Our Leadership & Advisory Team."
          right="Entropy LLP · HCL · Samsung R&D"
        />
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-light">
          {ADVISORS_INTRO}
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {ADVISORS.map((a, i) => (
            <AdvisorCard key={a.slug} a={a} index={i} />
          ))}
        </div>
      </section>

      <section className="grid-night text-bone">
        <div className="container-x py-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="eyebrow text-lilac">04 — By the numbers</span>
            <span className="eyebrow text-muted-dark">A small team. A bigger tomorrow.</span>
          </div>
          <div className="mt-6">
            <StatsRow
              tone="dark"
              stats={[
                ["30+", "happy customers"],
                ["15+", "industries served"],
                ["2", "proprietary AI products"],
                ["Delhi ·", "working worldwide"],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <SectionHead n="05" eyebrow="Our studio" title="Where the work happens." />
        <div className="mt-6 grid gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="relative flex min-h-[260px] items-end overflow-hidden rounded-3xl bg-night p-8 text-bone">
            <div className="absolute inset-0 grid-night opacity-60" />
            <div className="relative">
              <Hand className="text-[30px]">{"Ideas\nBuild\nPeople"}</Hand>
              <p className="mt-3 max-w-sm text-sm text-muted-dark">
                A small studio in Delhi, working with plants, warehouses and founders across India
                and abroad.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-white/60 p-8">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5" />
              <div className="text-sm">
                {ADDRESS.split(", ").map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>
            </div>
            <div>
              <div className="my-6 h-px w-8 bg-night" />
              <p className="text-sm text-muted-light">
                Same space.
                <br />
                Bigger possibilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready to talk?"
        title="Meet us over a call."
        text="Tell us about your idea. We'll get back within one working day."
        secondary="none"
      />
      <Footer />
    </div>
  );
}
