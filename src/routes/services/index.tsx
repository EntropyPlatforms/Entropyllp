import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Compass, Code2, Sparkles, TrendingUp, Users } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/Cta";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { ServiceArt } from "@/components/site/Illustrations";
import { useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { CheckItem, Chip, SectionHead, TextLink } from "@/components/site/ui";
import { INDUSTRIES, SERVICES, SERVICES_FAQS, VALUE_CHAIN } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Confidous" },
      {
        name: "description",
        content:
          "AI strategy & consulting, AI solutions & automation, enterprise software, and marketing & growth. Hire us for one, or let us run the whole path from idea to growth.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  useReveal();
  const [active, setActive] = useState(0);
  return (
    <div className="min-h-screen bg-bone">
      <Nav />
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
        eyebrow="Services"
        title="Plug us in where you need us most."
        text="Four disciplines, one studio. Hire us for one, or let us run the whole path from assessment to growth."
        right={
          <Link
            to="/contact"
            className="block max-w-sm rounded-2xl bg-haze p-6 text-night transition hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between">
              <span className="eyebrow text-night/60">Not sure where to start?</span>
              <Calendar className="h-5 w-5" />
            </div>
            <div className="mt-2 font-display text-xl font-bold">Book a 20-min call →</div>
            <p className="mt-1 text-sm text-muted-light">
              A founder will help you find the right starting point, no commitment.
            </p>
          </Link>
        }
      />

      {/* Segmented control */}
      <div className="container-x pt-8">
        <div className="grid grid-cols-2 gap-1 rounded-full border border-line bg-white/60 p-1 md:grid-cols-4">
          {SERVICES.map((s, i) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full px-4 py-2.5 text-center text-sm font-medium transition",
                active === i ? "bg-flare text-white" : "text-night/80 hover:bg-haze",
              )}
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Rows */}
      <section className="container-x">
        {SERVICES.map((s) => (
          <div
            key={s.slug}
            id={s.slug}
            data-reveal
            className="grid scroll-mt-24 items-center gap-10 border-b border-line py-14 lg:grid-cols-[1fr_1fr_1.1fr]"
          >
            <div>
              <span className="eyebrow text-flare">{s.index} —</span>
              <h2 className="mt-2 text-[36px] sm:text-[44px]">{s.title}</h2>
              <p className="mt-4 max-w-sm text-base text-night/85">{s.description}</p>
              <p className="mt-3 text-sm text-muted-light">Best for: {s.bestFor}</p>
              <TextLink to="/services/$slug" params={{ slug: s.slug }} className="mt-6">
                Explore {s.title}
              </TextLink>
            </div>
            <ul className="space-y-3 border-line lg:border-l lg:pl-8">
              {s.deliverables.map((d) => (
                <CheckItem key={d}>{d}</CheckItem>
              ))}
            </ul>
            <ServiceArt kind={s.illustration} />
          </div>
        ))}
      </section>

      {/* Combined */}
      <section className="grid-night text-bone">
        <div className="container-x py-16 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow text-lilac">Work better together</span>
              <h2 className="mt-3 text-[32px] sm:text-[40px]">Most clients use two or more.</h2>
            </div>
            <p className="text-sm text-bone/80">
              One team, one context, no hand-offs between agencies.
            </p>
          </div>
          <div className="mt-10">
            <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
              {[
                { Icon: Compass, t: "Strategy", d: "Assess & roadmap" },
                null,
                { Icon: Sparkles, t: "AI & Automation", d: "Agents, analytics, workflows" },
                null,
                { Icon: Code2, t: "Software", d: "Build & integrate" },
              ].map((n, i) =>
                n ? (
                  <div
                    key={n.t}
                    data-reveal
                    style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
                    className="hover-lift group flex items-center gap-3 rounded-2xl border border-line-dark bg-graphite p-4 hover:border-lilac/60"
                  >
                    <span
                      className="pulse-ring flex h-10 w-10 items-center justify-center rounded-full bg-night"
                      style={{ animationDelay: `${i * 500}ms` }}
                    >
                      <n.Icon className="h-5 w-5 text-lilac transition-transform duration-500 group-hover:rotate-12" />
                    </span>
                    <div>
                      <div className="font-display text-base font-bold">{n.t}</div>
                      <div className="text-xs text-muted-dark">{n.d}</div>
                    </div>
                  </div>
                ) : (
                  <span key={i} className="flow-h hidden h-px w-10 text-lilac md:block" />
                ),
              )}
            </div>
            <div className="mx-auto flex justify-center">
              <span className="flow-v hidden h-6 w-px text-lilac md:block" />
            </div>
            <div
              data-reveal
              style={{ "--d": "360ms" } as React.CSSProperties}
              className="hover-lift mx-auto flex max-w-2xl items-center gap-3 rounded-2xl border border-dashed border-line-dark p-4 hover:border-lilac/60"
            >
              <TrendingUp className="h-6 w-6 text-lilac" />
              <div>
                <div className="font-display text-base font-bold">Marketing & Growth</div>
                <div className="text-xs text-muted-dark">
                  Be found, convert and keep publishing — across the journey
                </div>
              </div>
              <span className="ml-auto hidden font-hand text-xl text-lilac sm:block">
                Stronger together.
              </span>
            </div>
          </div>

          {/* Value chain */}
          <div className="mt-12 border-t border-line-dark pt-8">
            <div className="eyebrow text-muted-dark">
              Manufacturing value chain — where automation fits
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {VALUE_CHAIN.map((v, i) => (
                <span
                  key={v}
                  data-reveal
                  style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
                  className="flex items-center gap-2"
                >
                  <Chip
                    tone="outline-dark"
                    className="transition-colors hover:border-lilac hover:text-lilac"
                  >
                    {v}
                  </Chip>
                  {i < VALUE_CHAIN.length - 1 && <span className="flow-h h-px w-5 text-lilac/70" />}
                </span>
              ))}
            </div>
            <div className="eyebrow mt-8 text-muted-dark">Industries we work in</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {INDUSTRIES.map((v) => (
                <Chip key={v} tone="lilac">
                  {v}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x py-16 lg:py-20">
        <SectionHead
          eyebrow="Common questions"
          title="Frequently asked questions."
          right={
            <span className="flex flex-col items-end gap-1">
              <span>Still have questions?</span>
              <TextLink to="/contact" className="eyebrow border-b pb-0">
                Get in touch
              </TextLink>
            </span>
          }
        />
        <div className="mt-8">
          <Faq items={SERVICES_FAQS} />
        </div>
        <div className="mt-8 flex items-center gap-3 text-sm text-muted-light">
          <Users className="h-4 w-4" /> Every engagement is led by a founder.
        </div>
      </section>

      <CtaBand />
      <Footer />
    </div>
  );
}
