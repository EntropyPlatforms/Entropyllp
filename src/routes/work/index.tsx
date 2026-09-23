import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { HeaderNote, PageHeader, WorkCard } from "@/components/site/blocks";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { ButtonLink } from "@/components/site/ui";
import { WORK, type WorkCategory } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Confidous" },
      {
        name: "description",
        content:
          "AI quotation engines, voice agents, manufacturing digital transformation, marketing automation and our own products, DataLens and SportLens.",
      },
    ],
  }),
  component: WorkPage,
});

const FILTERS: ("All" | WorkCategory)[] = [
  "All",
  "AI",
  "Software",
  "Automation",
  "Marketing",
  "Products",
];

function WorkPage() {
  useReveal();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const items = filter === "All" ? WORK : WORK.filter((w) => w.categories.includes(filter));

  return (
    <div className="min-h-screen bg-bone">
      <Nav />
      <PageHeader
        eyebrow="Selected work"
        title="Products, brands and platforms we've helped build."
        text="A few engagements we can talk about. Many more under NDA — ask us on a call."
        right={
          <HeaderNote
            note={"Real ideas.\nReal outcomes."}
            items={["Strategy", "Design", "Build", "Grow"]}
          />
        }
      />

      <section className="container-x py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  filter === f
                    ? "border-night bg-night text-bone"
                    : "border-line bg-white/60 text-night hover:bg-haze",
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="text-sm text-muted-light">{items.length} projects</span>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {items.map((cs, i) => (
            <div
              key={cs.slug}
              data-reveal
              style={{ "--d": `${(i % 2) * 120}ms` } as React.CSSProperties}
            >
              <WorkCard cs={cs} className="h-full" />
            </div>
          ))}
        </div>
      </section>

      <section className="grid-night text-bone">
        <div className="container-x flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="eyebrow text-lilac">Under NDA</span>
            <h2 className="mt-3 text-[32px] sm:text-[40px]">Most of our work is under NDA.</h2>
            <p className="mt-2 text-bone/75">
              We're happy to walk you through relevant projects privately.
            </p>
          </div>
          <div className="flex items-center gap-8">
            <ButtonLink to="/contact" variant="lilac" size="lg" arrow>
              Book a walkthrough
            </ButtonLink>
            <div className="hidden h-16 w-px bg-line-dark lg:block" />
            <span className="eyebrow hidden leading-loose text-muted-dark lg:block">
              Same
              <br />
              discipline.
              <br />
              Different
              <br />
              stories.
            </span>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
