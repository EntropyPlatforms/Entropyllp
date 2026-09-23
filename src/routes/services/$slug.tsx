import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  Cloud,
  Database,
  Lightbulb,
  Monitor,
  Shield,
  Smartphone,
  Sparkles,
  BarChart3,
  Workflow,
  Bot,
  Eye,
  Megaphone,
  Search,
  Target,
  Zap,
  LayoutDashboard,
} from "lucide-react";

import {
  AvatarStack,
  HTimeline,
  LeadCard,
  PageHeader,
  ToolChips,
  WorkCardWide,
} from "@/components/site/blocks";
import { CtaBand } from "@/components/site/Cta";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { ServiceArt } from "@/components/site/Illustrations";
import { useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { ButtonLink, Hand, SectionHead, TextLink } from "@/components/site/ui";
import { ROI_CLAIMS, serviceBySlug, workBySlug } from "@/lib/site";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = serviceBySlug(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.service.title} — Confidous` },
      { name: "description", content: loaderData?.service.heroSub },
    ],
  }),
  component: ServicePage,
});

const ICONS = [
  Lightbulb,
  Database,
  Sparkles,
  Monitor,
  Smartphone,
  Cloud,
  BarChart3,
  Workflow,
  Bot,
  Eye,
  Megaphone,
  Search,
  Target,
  Zap,
  LayoutDashboard,
  Shield,
];

function ServicePage() {
  useReveal();
  const { service: s } = Route.useLoaderData();
  const related = workBySlug(s.relatedWork)!;
  const isConsulting = s.slug === "ai-strategy-consulting";

  return (
    <div className="min-h-screen bg-bone">
      <Nav />
      <PageHeader
        crumbs={[{ label: "Services", to: "/services" }, { label: s.title }]}
        eyebrow={`${s.index} — ${s.title}`}
        title={s.tagline}
        text={s.heroSub}
        right={
          <div className="relative">
            <ServiceArt kind={s.illustration} className="lg:w-[460px]" />
            <Hand className="absolute -right-2 -top-6 rotate-6 text-[26px]">
              {"Ideas\nto impact."}
            </Hand>
          </div>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/contact" size="lg" arrow>
            Start a project
          </ButtonLink>
          <ButtonLink to="/work" size="lg" variant="outline-dark">
            See related work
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
      </PageHeader>

      {/* Problems */}
      <section className="container-x py-16">
        <SectionHead
          n="01"
          eyebrow="Problems we solve"
          title="Common challenges. Clear solutions."
          right="We've seen these before."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {s.problems.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <div
                key={p.title}
                data-reveal
                style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
                className="hover-lift rounded-2xl border border-line bg-haze/70 p-6"
              >
                <Icon className="h-6 w-6" />
                <div className="mt-4 font-display text-lg font-bold leading-snug">{p.title}</div>
                <p className="mt-2 text-sm text-muted-light">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* What you get */}
      <section className="container-x pb-16">
        <SectionHead
          n="02"
          eyebrow="What you get"
          title={isConsulting ? "From assessment to a clear plan." : "End-to-end, not just code."}
          right="Built for real-world outcomes."
        />
        <div className="mt-8 grid gap-x-10 md:grid-cols-2">
          {s.whatYouGet.map((w, i) => {
            const Icon = ICONS[(i + 3) % ICONS.length];
            return (
              <div
                key={w.title}
                data-reveal
                style={{ "--d": `${(i % 2) * 100}ms` } as React.CSSProperties}
                className="flex gap-4 border-b border-line py-5"
              >
                <span className="eyebrow pt-1 text-muted-light">0{i + 1}</span>
                <Icon className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <div className="font-display text-base font-bold">{w.title}</div>
                  <div className="text-sm text-muted-light">{w.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="container-x pb-16">
        <SectionHead
          n="03"
          eyebrow="How an engagement runs"
          title="A clear process, from day one."
          right="Disciplined. Transparent. Collaborative."
        />
        <div className="mt-8">
          <HTimeline steps={s.process} />
        </div>
      </section>

      {isConsulting && (
        <section className="container-x pb-16">
          <SectionHead
            n="04"
            eyebrow="ROI & business impact"
            title="Outcomes we plan for."
            right="Investment → Automation → Intelligence → Growth"
          />
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {ROI_CLAIMS.map(([k, v]) => (
              <div key={v} className="rounded-2xl border border-line bg-white/70 p-6">
                <div className="font-display text-[36px] font-bold leading-none">{k}</div>
                <div className="mt-2 text-sm text-muted-light">{v}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-light">
            Typical ranges from our transformation engagements; every proposal includes a business
            case specific to you.
          </p>
        </section>
      )}

      {/* Tools + Lead */}
      <section className="container-x grid gap-12 pb-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <SectionHead
            n={isConsulting ? "05" : "04"}
            eyebrow={s.toolsLabel}
            title="Modern tools. Real results."
            right="Technology serves the business."
          />
          <ToolChips tools={s.tools} className="mt-6" />
          <div className="mt-12">
            <SectionHead
              n={isConsulting ? "06" : "05"}
              eyebrow="Related work"
              title="From idea to real users."
            />
            <WorkCardWide cs={related} className="mt-6" />
          </div>
        </div>
        <div>
          <SectionHead
            n={isConsulting ? "07" : "06"}
            eyebrow="Who leads this"
            title="Built by founders."
          />
          <div className="mt-6">
            <LeadCard slug={s.lead} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x pb-16">
        <SectionHead
          n={isConsulting ? "08" : "07"}
          eyebrow="FAQ"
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
          <Faq items={s.faqs} />
        </div>
      </section>

      <CtaBand
        eyebrow="Ready to build?"
        title={s.ctaTitle}
        text="Tell us what you're working on. We'll get back within one working day."
        secondary="call"
      />
      <Footer />
    </div>
  );
}
