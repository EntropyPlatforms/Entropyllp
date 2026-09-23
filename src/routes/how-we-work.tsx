import { createFileRoute } from "@tanstack/react-router";
import {
  Code2,
  FileText,
  Infinity as InfinityIcon,
  Lock,
  Phone,
  Rocket,
  Shield,
  Users,
  Zap,
} from "lucide-react";

import { HeaderNote, PageHeader, ToolChips } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/Cta";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { ButtonLink, CheckItem, SectionHead } from "@/components/site/ui";
import { COLLAB_TOOLS, EXPECTATIONS, HOW_FAQS, MODELS, PROCESS } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/how-we-work")({
  head: () => ({
    meta: [
      { title: "How we work — Confidous" },
      {
        name: "description",
        content:
          "Clear scope, senior people, weekly progress you can see. Here's exactly what working with Confidous looks like — before you sign anything.",
      },
    ],
  }),
  component: HowPage,
});

const ICON = {
  phone: Phone,
  file: FileText,
  users: Users,
  code: Code2,
  rocket: Rocket,
  zap: Zap,
  lock: Lock,
  shield: Shield,
  infinity: InfinityIcon,
} as const;

function HowPage() {
  useReveal();
  return (
    <div className="min-h-screen bg-bone">
      <Nav />
      <PageHeader
        eyebrow="How we work"
        title="Clear scope. Senior people. Weekly progress you can see."
        text="Here's exactly what working with us looks like — before you sign anything."
        right={
          <HeaderNote
            note={"Same people\nfrom first call\nto launch."}
            items={["Ideas", "Strategy", "Execution", "Growth"]}
          />
        }
      />

      {/* Process — vertical timeline */}
      <section className="container-x py-16">
        <SectionHead
          n="01"
          eyebrow="Our process"
          title="From conversation to long-term impact."
          right="A simple process. Real progress."
        />
        <div className="relative mt-10">
          <span className="flow-v grow-y absolute left-4 top-0 h-full w-px text-flare/70 md:left-1/2" />
          <div className="space-y-6">
            {PROCESS.map((p, i) => {
              const Icon = ICON[p.icon];
              const left = i % 2 === 0;
              return (
                <div
                  key={p.n}
                  className={cn(
                    "relative grid items-center md:grid-cols-2",
                    left ? "" : "md:[&>*:first-child]:col-start-2",
                  )}
                >
                  <div
                    data-reveal
                    style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
                    className={cn("ml-12 md:ml-0", left ? "md:mr-12" : "md:ml-12")}
                  >
                    <div className="hover-lift flex gap-4 rounded-2xl bg-haze p-5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-display text-base font-bold">{p.title}</div>
                        <p className="mt-1 text-sm text-muted-light">{p.desc}</p>
                      </div>
                    </div>
                  </div>
                  <span
                    style={{ animationDelay: `${i * 450}ms` }}
                    className="pulse-ring-blue absolute left-4 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-flare font-display text-xs font-bold text-white md:left-1/2"
                  >
                    {p.n}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Models */}
      <section className="container-x pb-16">
        <SectionHead
          n="02"
          eyebrow="Engagement models"
          title="Choose the way you want to work."
          right="Same commitment. Different ways to work together."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {MODELS.map((m, i) => (
            <div
              key={m.name}
              data-reveal
              style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
              className={cn(
                "hover-lift flex flex-col rounded-3xl p-7",
                m.highlight ? "bg-night text-bone" : "bg-haze",
              )}
            >
              <div className="flex items-center justify-between">
                <div className="font-display text-2xl font-bold">{m.name}</div>
                {m.highlight && (
                  <span className="rounded-full bg-lilac px-3 py-1 text-xs font-medium text-night">
                    Most common
                  </span>
                )}
              </div>
              <div
                className={cn("mt-1 text-sm", m.highlight ? "text-muted-dark" : "text-muted-light")}
              >
                {m.sub}
              </div>
              <div className="mt-5 font-display text-lg font-bold">{m.price}</div>
              <ul className="mt-5 space-y-2.5">
                {m.items.map((i) => (
                  <CheckItem key={i} tone={m.highlight ? "dark" : "light"}>
                    {i}
                  </CheckItem>
                ))}
              </ul>
              <ButtonLink
                to="/contact"
                variant={m.highlight ? "primary" : "outline-light"}
                arrow
                className="mt-8"
              >
                Discuss this model
              </ButtonLink>
            </div>
          ))}
        </div>
      </section>

      {/* Expectations */}
      <section className="container-x pb-16">
        <SectionHead
          n="03"
          eyebrow="What you can expect from us"
          title="A better way to work together."
          right="Transparent. Collaborative. No surprises."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EXPECTATIONS.map((e) => {
            const Icon = ICON[e.icon];
            return (
              <div
                key={e.title}
                data-reveal
                className="hover-lift flex items-center gap-4 rounded-2xl border border-line bg-white/60 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-haze">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-base font-bold">{e.title}</div>
                  <div className="text-sm text-muted-light">{e.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tools */}
      <section className="container-x pb-16">
        <SectionHead n="04" eyebrow="Tools we collaborate in" title="The tools we use." />
        <ToolChips tools={COLLAB_TOOLS} className="mt-6" />
      </section>

      {/* FAQ */}
      <section className="container-x pb-16">
        <SectionHead
          n="05"
          eyebrow="Frequently asked questions"
          title="Quick answers."
          right="Still have questions? We're happy to help."
        />
        <div className="mt-8">
          <Faq items={HOW_FAQS} columns={2} defaultOpen={null} />
        </div>
      </section>

      <CtaBand
        eyebrow="Ready to get started?"
        title="Let's build something great."
        text="Tell us about your idea. We'll get back within one working day."
        secondary="none"
      />
      <Footer />
    </div>
  );
}
