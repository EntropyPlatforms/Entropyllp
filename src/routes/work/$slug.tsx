import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Calendar, Layers, Monitor, Users } from "lucide-react";

import { AvatarStack, PageHeader } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/Cta";
import { Footer } from "@/components/site/Footer";
import { WorkMock } from "@/components/site/Mockup";
import { useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { CheckItem, Chip, Eyebrow, Hand } from "@/components/site/ui";
import { nextWork, workBySlug } from "@/lib/site";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const cs = workBySlug(params.slug);
    if (!cs) throw notFound();
    return { cs, next: nextWork(params.slug) };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.cs.client} — Confidous work` },
      { name: "description", content: loaderData?.cs.summary },
    ],
  }),
  component: CaseStudyPage,
});

function CaseStudyPage() {
  useReveal();
  const { cs, next } = Route.useLoaderData();
  const meta = [
    { Icon: Layers, k: "Services", v: cs.services },
    { Icon: Calendar, k: "Timeline", v: cs.timeline },
    { Icon: Users, k: "Team", v: cs.team },
    { Icon: Monitor, k: "Platform", v: cs.platform },
  ];

  return (
    <div className="min-h-screen bg-bone">
      <Nav />
      <PageHeader
        crumbs={[{ label: "Work", to: "/work" }, { label: cs.client }]}
        eyebrow={`${cs.client} — ${cs.sector}`}
        title={cs.headline}
        text={cs.intro}
        right={
          <div className="w-full rounded-2xl border border-line-dark bg-graphite p-2 lg:w-80">
            {meta.map(({ Icon, k, v }) => (
              <div
                key={k}
                className="flex items-center gap-3 border-b border-line-dark px-3 py-3 last:border-0"
              >
                <Icon className="h-4 w-4 text-lilac" />
                <span className="w-20 text-xs text-muted-dark">{k}</span>
                <span className="text-sm">{v}</span>
              </div>
            ))}
          </div>
        }
      />

      <section className="container-x -mt-2 pt-2">
        <div className="rounded-3xl bg-haze p-4 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:items-center">
            <div>
              <div className="font-display text-[28px] font-bold">{cs.client}</div>
              <p className="accent-serif mt-2 text-xl text-night/80">{cs.pull}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cs.tags.map((t) => (
                  <Chip key={t} tone="outline">
                    {t}
                  </Chip>
                ))}
              </div>
            </div>
            <WorkMock kind={cs.mock} className="h-72 bg-white/60 sm:h-80" />
          </div>
        </div>

        {/* Highlights strip */}
        <div className="mt-6 grid divide-y divide-line rounded-2xl border border-line bg-white/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {cs.highlights.map((h) => (
            <div key={h} className="p-6 text-center">
              <div className="font-display text-xl font-bold">{h}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="container-x py-14">
        <div className="grid gap-8 border-b border-line pb-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow n="01">The challenge</Eyebrow>
            <h2 className="mt-3 text-[28px] sm:text-[34px]">
              {cs.kind === "product" ? "The gap we saw." : "Where things stood."}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-night/80">{cs.challenge}</p>
          </div>
          <div className="border-line lg:border-l lg:pl-8">
            <p className="accent-serif text-[26px] leading-snug text-night">“{cs.pull}”</p>
            <span className="mt-3 block h-0.5 w-10 bg-flare" />
          </div>
        </div>

        <div className="grid gap-8 border-b border-line py-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow n="02">What we did</Eyebrow>
            <h2 className="mt-3 text-[28px] sm:text-[34px]">{cs.didTitle}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-night/80">{cs.did}</p>
          </div>
          <ul className="space-y-2.5 border-line lg:border-l lg:pl-8">
            {cs.didList.map((d) => (
              <CheckItem key={d}>{d}</CheckItem>
            ))}
          </ul>
        </div>

        <div className="grid gap-4 py-12 md:grid-cols-2">
          <div className="rounded-3xl bg-haze p-4">
            <div className="eyebrow mb-3 text-night/60">Platform</div>
            <WorkMock kind={cs.mock} className="h-64 bg-white/60" />
          </div>
          <div className="rounded-3xl bg-haze p-4">
            <div className="eyebrow mb-3 text-night/60">Stack</div>
            <div className="flex h-64 flex-wrap content-center gap-2 rounded-xl bg-white/60 p-6">
              {cs.stack.map((t) => (
                <Chip key={t} tone="night" className="text-sm">
                  {t}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-8 border-t border-line pt-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow n="03">The outcome</Eyebrow>
            <h2 className="mt-3 text-[28px] sm:text-[34px]">{cs.outcomeTitle}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-night/80">{cs.outcome}</p>
          </div>
          <ul className="space-y-2.5 border-line lg:border-l lg:pl-8">
            {cs.outcomeList.map((d) => (
              <CheckItem key={d}>{d}</CheckItem>
            ))}
          </ul>
        </div>

        {/* Founder note */}
        <div className="mt-12 rounded-3xl bg-haze p-8 text-center">
          <p className="accent-serif mx-auto max-w-2xl text-[22px] leading-snug text-night sm:text-[26px]">
            “Every engagement is led by a founder — the same people who scoped it are the ones who
            ship it.”
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            <AvatarStack dark={false} size="h-8 w-8" />
            <div className="text-left text-sm">
              <div className="font-semibold">Kartik & Agraney</div>
              <div className="text-muted-light">Founders, Confidous</div>
            </div>
          </div>
        </div>

        {/* Next */}
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="group mt-6 grid items-center gap-6 rounded-3xl bg-night p-6 text-bone transition hover:bg-graphite md:grid-cols-[1fr_1.2fr_auto]"
        >
          <div>
            <span className="eyebrow text-lilac">Next project</span>
            <div className="mt-2 font-display text-[28px] font-bold">{next.client}</div>
            <p className="mt-1 text-sm text-muted-dark">{next.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 border-b border-flare pb-0.5 text-sm">
              View case study <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
          <WorkMock kind={next.mock} compact className="h-44 bg-graphite" />
          <div className="flex items-center gap-6">
            <Hand className="text-[26px]">{next.pull}</Hand>
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-dark transition group-hover:border-flare">
              <ArrowRight className="h-5 w-5" />
            </span>
          </div>
        </Link>
      </section>

      <CtaBand
        eyebrow="Let's build together"
        title="Want results like this?"
        text="Tell us about your idea. We'll get back within one working day."
        secondary="none"
      />
      <Footer />
    </div>
  );
}
