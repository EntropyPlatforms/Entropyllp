import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import { useState } from "react";

import { HeaderNote, PHOTOS } from "@/components/site/blocks";
import { Footer } from "@/components/site/Footer";
import { InsightArt } from "@/components/site/Illustrations";
import { useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { Avatar, Button, Chip } from "@/components/site/ui";
import { INSIGHTS, partnerBySlug } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/insights/")({
  head: () => ({
    meta: [
      { title: "Insights — Confidous" },
      {
        name: "description",
        content:
          "Practical writing on AI, automation and engineering for manufacturers and founders.",
      },
    ],
  }),
  component: InsightsPage,
});

const CATS = ["All", "Product", "Growth", "Engineering", "Founders"] as const;

function InsightsPage() {
  useReveal();
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const featured = INSIGHTS.find((i) => i.featured)!;
  const rest = INSIGHTS.filter((i) => i !== featured && (cat === "All" || i.category === cat));

  return (
    <div className="min-h-screen bg-bone">
      <Nav />
      <section className="grid-night text-bone">
        <div className="container-x flex flex-col justify-between gap-8 py-14 lg:flex-row lg:items-center lg:py-16">
          <div>
            <span className="eyebrow text-lilac">Insights</span>
            <h1 className="mt-4 text-[40px] sm:text-[56px]">
              Notes from the operator's desk<span className="text-flare">.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-bone/75">
              Practical writing on AI, automation and engineering for manufacturers and founders.
            </p>
          </div>
          <HeaderNote note={"Ideas\nbuild\nbetter\ntomorrow."} items={[]} />
        </div>
      </section>

      <section className="container-x py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium",
                  cat === c
                    ? "border-night bg-night text-bone"
                    : "border-line bg-white/60 hover:bg-haze",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="text-right text-sm text-muted-light">
            Real experience.
            <br />
            No theory for theory's sake.
          </p>
        </div>

        {(cat === "All" || featured.category === cat) && (
          <Link
            to="/insights/$slug"
            params={{ slug: featured.slug }}
            className="group mt-6 grid gap-6 rounded-3xl border border-line bg-white/60 p-3 md:grid-cols-2"
          >
            <InsightArt kind={featured.art} className="h-56 md:h-full" />
            <div className="flex flex-col p-4">
              <span className="eyebrow flex items-center gap-2 text-flare">
                <span className="h-1.5 w-1.5 rounded-full bg-flare" /> Featured{" "}
                <span className="text-muted-light">| {featured.category}</span>
              </span>
              <h2 className="mt-3 text-[28px] sm:text-[34px]">{featured.title}</h2>
              <p className="mt-3 text-sm text-muted-light">{featured.excerpt}</p>
              <div className="mt-auto flex items-center justify-between pt-6">
                <Author slug={featured.author} />
                <span className="flex items-center gap-4 text-sm text-muted-light">
                  {featured.read}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition group-hover:border-flare">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              </div>
            </div>
          </Link>
        )}

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {rest.map((i) => (
            <Link
              key={i.slug}
              to="/insights/$slug"
              params={{ slug: i.slug }}
              className="flex flex-col rounded-3xl border border-line bg-white/60 p-3 transition hover:-translate-y-0.5"
            >
              <InsightArt kind={i.art} className="h-40" />
              <div className="flex flex-1 flex-col p-3">
                <Chip tone="lilac" className="self-start text-[10px] uppercase tracking-wider">
                  {i.category}
                </Chip>
                <h3 className="mt-3 text-[20px] leading-snug">{i.title}</h3>
                <p className="mt-2 text-sm text-muted-light">{i.excerpt}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <Author slug={i.author} />
                  <span className="text-right text-xs text-muted-light">
                    {i.date}
                    <br />
                    {i.read}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-x pb-12">
        <div className="grid items-center gap-6 rounded-3xl bg-night p-8 text-bone lg:grid-cols-2">
          <div>
            <span className="eyebrow text-lilac">Stay in the loop</span>
            <h2 className="mt-2 text-[30px]">One useful email a month.</h2>
            <p className="mt-2 text-sm text-muted-dark">
              Short essays, frameworks and lessons from building real things.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const email = new FormData(e.currentTarget).get("email");
              window.location.href = `mailto:info@confidous.co.in?subject=${encodeURIComponent("Subscribe to Insights")}&body=${encodeURIComponent(`Please add ${email} to the Insights list.`)}`;
            }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <label className="flex flex-1 items-center gap-2 rounded-full border border-line-dark bg-graphite px-4">
              <Mail className="h-4 w-4 text-muted-dark" />
              <input
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-dark"
              />
            </label>
            <Button type="submit" size="lg" arrow>
              Subscribe
            </Button>
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function Author({ slug }: { slug: "kartik" | "agraney" }) {
  const p = partnerBySlug(slug);
  return (
    <span className="flex items-center gap-2.5">
      <Avatar src={PHOTOS[slug]} alt={p.name} className="h-8 w-8 ring-bone" />
      <span className="text-xs">
        <span className="block font-semibold">{p.name}</span>
        <span className="text-muted-light">{p.role}</span>
      </span>
    </span>
  );
}
