import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { AdvisorCard, AvatarStack, HTimeline, PartnerCard, StatsRow, WorkCard } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/Cta";
import { Footer } from "@/components/site/Footer";
import { HeroTiles, ServiceGlyph } from "@/components/site/Illustrations";
import { Marquee, NetworkBg, Tilt, useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { ButtonA, ButtonLink, Chip, Eyebrow, SectionHead, TextLink } from "@/components/site/ui";
import { ADVISORS, ADVISORS_INTRO, CLIENT_LOGOS, SERVICES, TEAM, WHATSAPP, WORK } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Confidous — AI strategy, automation & software for manufacturers and enterprises" },
      {
        name: "description",
        content:
          "Founder-led AI business transformation studio in Delhi. We help manufacturers and enterprises cut costs, automate workflows and ship intelligent products.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  useReveal();
  return (
    <div className="min-h-screen bg-bone">
      <Nav />
      <Hero />
      <Clients />
      <Services />
      <Work />
      <HowWeWork />
      <Founders />
      <Advisors />
      <Stats />
      <Promise />
      <CtaBand />
      <Footer />
      <MobileBar />
    </div>
  );
}

function Hero() {
  return (
    <section className="grid-night glow-hero relative overflow-hidden text-bone">
      <NetworkBg />
      <div className="container-x relative grid items-center gap-12 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-20">
        <div data-reveal>
          <Eyebrow tone="dark">AI · Automation · Software — Delhi, India</Eyebrow>
          <h1 className="mt-5 text-[44px] leading-[1] sm:text-[60px] lg:text-[72px]">
            AI strategy, automation and code — from the people who'd{" "}
            <span className="accent-serif text-lilac">build it themselves.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
            Confidous is a founder-led AI business transformation studio. We help manufacturers and
            enterprises cut costs, automate workflows and ship intelligent products — without
            handing you off to juniors.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/contact" size="lg" arrow>
              Start a project
            </ButtonLink>
            <ButtonLink to="/work" size="lg" variant="outline-dark">
              See our work
            </ButtonLink>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <AvatarStack />
            <p className="text-sm text-bone/70">
              Talk directly to a founder.
              <br />
              Reply within one working day.
            </p>
          </div>
        </div>
        <Tilt className="lg:max-w-md lg:justify-self-end">
          <HeroTiles />
        </Tilt>
      </div>
    </section>
  );
}

function Clients() {
  return (
    <section className="bg-night text-bone">
      <div className="container-x flex flex-col gap-6 border-t border-line-dark py-7 md:flex-row md:items-center">
        <span className="eyebrow shrink-0 text-muted-dark">Trusted by</span>
        <Marquee className="md:flex-1">
          {CLIENT_LOGOS.map((c) => (
            <span
              key={c.name}
              className={cn("mx-8 text-xl text-bone/55 transition-colors hover:text-bone", c.style)}
            >
              {c.name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="container-x py-20 lg:py-24">
      <SectionHead
        n="01"
        eyebrow="What we do"
        title="Four ways we plug into your team."
        right="Strategy meets execution"
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {SERVICES.map((s, i) => {
          const dark = s.tileTone === "night";
          return (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              data-reveal
              style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
              className={cn(
                "group hover-lift relative flex min-h-[260px] flex-col overflow-hidden rounded-3xl p-7",
                s.tileTone === "haze" && "bg-haze",
                s.tileTone === "bone" && "border border-line bg-white/60",
                dark && "bg-night text-bone",
              )}
            >
              <span className={cn("eyebrow", dark ? "text-lilac" : "text-flare")}>{s.index}</span>
              <h3 className="mt-3 pr-16 text-[22px] sm:pr-28 sm:text-[24px]">{s.title}</h3>
              <p
                className={cn(
                  "mt-2 max-w-sm pr-14 text-sm sm:pr-0",
                  dark ? "text-bone/70" : "text-muted-light",
                )}
              >
                {s.short}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <Chip key={t} tone={dark ? "outline-dark" : "outline"} className="text-[11px]">
                    {t}
                  </Chip>
                ))}
              </div>
              <span
                className={cn(
                  "mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium",
                  dark ? "text-bone" : "text-night",
                )}
              >
                Explore{" "}
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
              <ServiceGlyph
                kind={s.glyph}
                className={cn(
                  "absolute right-5 top-5 h-14 w-14 transition-transform duration-500 group-hover:scale-110 sm:right-6 sm:top-6 sm:h-24 sm:w-24",
                  dark ? "text-bone" : "text-night",
                )}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function Work() {
  const featured = [WORK[0], WORK[2], WORK[5]];
  return (
    <section className="container-x pb-20 lg:pb-24">
      <SectionHead
        n="02"
        eyebrow="Selected work"
        title="Work we're proud of."
        right={
          <TextLink to="/work" className="eyebrow border-0 pb-0">
            View all work
          </TextLink>
        }
      />
      <div className="mt-10 grid gap-4 lg:grid-cols-4">
        <div data-reveal className="lg:col-span-2">
          <WorkCard cs={featured[0]} size="lg" className="h-full" />
        </div>
        <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
          <WorkCard cs={featured[1]} size="sm" className="h-full" />
        </div>
        <div data-reveal style={{ "--d": "240ms" } as React.CSSProperties}>
          <WorkCard cs={featured[2]} size="sm" className="h-full" />
        </div>
      </div>
    </section>
  );
}

function HowWeWork() {
  return (
    <section className="grid-night text-bone">
      <div className="container-x py-20 lg:py-24">
        <SectionHead
          n="03"
          eyebrow="How we work"
          tone="dark"
          title="A founder on every engagement. No hand-offs."
          right="Clear steps. Real progress."
        />
        <div className="mt-12">
          <HTimeline
            tone="dark"
            steps={[
              {
                title: "Discover",
                meta: "1–2 weeks",
                bullets: ["Understand your goals, users and operations."],
              },
              {
                title: "Define",
                meta: "Roadmap & scope",
                bullets: ["Turn insights into a clear plan with milestones."],
              },
              {
                title: "Build",
                meta: "Ship in sprints",
                bullets: ["Design, develop and iterate with you, not in a silo."],
              },
              {
                title: "Grow",
                meta: "Launch & iterate",
                bullets: ["Measure, learn and scale what works."],
              },
            ]}
          />
        </div>
        <div className="eyebrow mt-12 text-muted-dark">Engagement models</div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            ["Sprint (fixed scope)", "Perfect for well-defined projects and quick wins."],
            ["Retainer (monthly)", "Ongoing support for product, automation or growth."],
            ["Transformation partner", "Strategy to support, with a founder accountable."],
          ].map(([t, d]) => (
            <Link
              key={t}
              to="/how-we-work"
              data-reveal
              className="hover-lift group flex items-center justify-between gap-4 rounded-2xl border border-line-dark bg-graphite p-6 hover:border-lilac/60"
            >
              <div>
                <div className="font-display text-lg font-bold">{t}</div>
                <div className="mt-1 text-sm text-muted-dark">{d}</div>
              </div>
              <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-6 text-right">
          <TextLink to="/how-we-work" tone="flare">
            How we work in detail
          </TextLink>
        </div>
      </div>
    </section>
  );
}

function Founders() {
  return (
    <section className="container-x py-20 lg:py-24">
      <SectionHead
        n="04"
        eyebrow="The founders"
        title="Two founders. One table."
        right="Builders. Operators. Founders."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((p) => (
          <PartnerCard key={p.slug} p={p} />
        ))}
        <div
          data-reveal
          style={{ "--d": "200ms" } as React.CSSProperties}
          className="flex flex-col justify-between rounded-3xl bg-night p-7 text-bone md:col-span-2"
        >
          <div>
            <Eyebrow tone="dark">Founder-led, always</Eyebrow>
            <h3 className="mt-4 text-[28px] leading-tight">
              You talk to the people doing the work — from the first call to launch.
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-dark">
              No account managers, no juniors rotated through your project. Kartik leads strategy
              and analytics; Agraney leads product and AI engineering. Between them: BITS Mesra, IIT
              Madras and IIIT Delhi, two proprietary AI products, and 30+ clients across 15+
              industries.
            </p>
          </div>
          <TextLink to="/about" tone="dark" className="mt-6 self-start">
            Meet the founders
          </TextLink>
        </div>
      </div>
    </section>
  );
}

function Advisors() {
  return (
    <section className="container-x pb-20 lg:pb-24">
      <SectionHead
        n="05"
        eyebrow="Leadership & advisory"
        title="Decades of industry experience, on your side."
        right="Entropy LLP · HCL · Samsung R&D"
      />
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-light">{ADVISORS_INTRO}</p>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {ADVISORS.map((a, i) => (
          <AdvisorCard key={a.slug} a={a} index={i} />
        ))}
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="container-x border-t border-line py-6">
      <StatsRow />
    </section>
  );
}

function Promise() {
  return (
    <section className="bg-haze">
      <div data-reveal className="container-x py-16 text-center">
        <span className="eyebrow text-night/60">Our promise</span>
        <p className="accent-serif mx-auto mt-5 max-w-3xl text-[26px] leading-snug text-night sm:text-[34px]">
          “We don't sell software. We build intelligent business systems that help organisations
          reduce costs, increase productivity, make faster decisions and scale with confidence.”
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <AvatarStack dark={false} size="h-8 w-8" />
          <div className="text-left text-sm">
            <div className="font-semibold">Kartik & Agraney</div>
            <div className="text-muted-light">Founders, Confidous</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-line-dark bg-night p-3 lg:hidden">
      <ButtonA
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        variant="outline-dark"
        icon={<MessageCircle className="h-4 w-4 text-[#25D366]" />}
      >
        WhatsApp
      </ButtonA>
      <ButtonLink to="/contact">Start a project</ButtonLink>
    </div>
  );
}
