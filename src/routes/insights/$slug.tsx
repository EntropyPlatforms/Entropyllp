import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Facebook, Lightbulb, Link2, Linkedin, Mail, Twitter } from "lucide-react";

import { PHOTOS } from "@/components/site/blocks";
import { Footer } from "@/components/site/Footer";
import { InsightArt } from "@/components/site/Illustrations";
import { useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { Avatar, ButtonLink, Chip, TextLink } from "@/components/site/ui";
import { INSIGHTS, insightBySlug, partnerBySlug } from "@/lib/site";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const post = insightBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.post.title} — Confidous Insights` },
      { name: "description", content: loaderData?.post.excerpt },
    ],
  }),
  component: ArticlePage,
});

function ArticlePage() {
  useReveal();
  const { post } = Route.useLoaderData();
  const author = partnerBySlug(post.author);
  const related = INSIGHTS.filter((i) => i.slug !== post.slug).slice(0, 3);
  const toc = [...post.sections.map((s) => s.heading), "Related insights"];

  return (
    <div className="min-h-screen bg-bone">
      <Nav />
      <div className="container-x grid gap-10 py-10 lg:grid-cols-[180px_minmax(0,720px)_180px] lg:justify-center">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="eyebrow text-muted-light">On this page</div>
            <ul className="mt-3 space-y-2 border-l border-line text-sm">
              {toc.map((h, i) => (
                <li
                  key={h}
                  className={
                    i === 0
                      ? "-ml-px border-l-2 border-flare pl-4 font-medium"
                      : "pl-4 text-muted-light"
                  }
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <article className="min-w-0">
          <Chip tone="lilac" className="text-[10px] uppercase tracking-wider">
            {post.category}
          </Chip>
          <h1 className="mt-4 text-[36px] leading-[1.05] sm:text-[48px]">{post.title}</h1>
          <p className="mt-4 text-lg text-muted-light">{post.excerpt}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-line pb-6 text-sm">
            <span className="flex items-center gap-2.5">
              <Avatar src={PHOTOS[author.slug]} alt={author.name} className="h-9 w-9 ring-bone" />
              <span>
                <span className="block font-semibold">{author.name}</span>
                <span className="text-muted-light">{author.role}</span>
              </span>
            </span>
            <span className="h-4 w-px bg-line" />
            <span className="text-muted-light">{post.date}</span>
            <span className="h-4 w-px bg-line" />
            <span className="text-muted-light">{post.read}</span>
          </div>
          <InsightArt kind={post.art} className="mt-6 h-64" />

          {post.sections.map((s) => (
            <section key={s.heading} className="mt-8">
              <h2 className="text-[26px]">{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="mt-3 text-[17px] leading-relaxed text-night/85">
                  {p}
                </p>
              ))}
              {s.quote && (
                <blockquote className="accent-serif my-6 border-l-2 border-lilac pl-5 text-[24px] leading-snug text-night">
                  “{s.quote}”
                </blockquote>
              )}
              {s.code && (
                <pre className="mt-5 overflow-x-auto rounded-2xl bg-night p-5 font-mono text-[13px] leading-6 text-bone/85">
                  <span className="mb-2 flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-flare" />
                    <span className="h-2.5 w-2.5 rounded-full bg-lilac" />
                    <span className="h-2.5 w-2.5 rounded-full bg-bone/30" />
                  </span>
                  {s.code}
                </pre>
              )}
              {s.takeaway && (
                <div className="mt-5 flex gap-4 rounded-2xl bg-haze p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                    <Lightbulb className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-display text-sm font-bold">Key takeaway</div>
                    <p className="mt-1 text-sm text-night/80">{s.takeaway}</p>
                  </div>
                </div>
              )}
            </section>
          ))}

          <div className="mt-10 grid gap-4 rounded-2xl border border-line bg-white/60 p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center">
            <Avatar src={PHOTOS[author.slug]} alt={author.name} className="h-14 w-14 ring-bone" />
            <div>
              <div className="text-xs text-muted-light">Written by</div>
              <div className="font-display text-base font-bold">{author.name}</div>
              <div className="text-sm text-muted-light">
                {author.role}, Confidous · {author.focus}
              </div>
            </div>
            <div className="flex gap-3 text-night">
              <a
                href={author.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${author.name} on LinkedIn`}
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a href={`mailto:${author.email}`} aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <section className="mt-10">
            <div className="flex items-end justify-between">
              <h2 className="text-[24px]">Related insights</h2>
              <TextLink to="/insights">View all insights</TextLink>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to="/insights/$slug"
                  params={{ slug: r.slug }}
                  className="rounded-2xl border border-line bg-white/60 p-3 transition hover:-translate-y-0.5"
                >
                  <InsightArt kind={r.art} className="h-20" />
                  <Chip tone="lilac" className="mt-3 text-[10px] uppercase tracking-wider">
                    {r.category}
                  </Chip>
                  <div className="mt-2 text-sm font-semibold leading-snug">{r.title}</div>
                  <div className="mt-1 text-xs text-muted-light">{r.read}</div>
                </Link>
              ))}
            </div>
          </section>

          <div className="mt-10 flex flex-col gap-4 rounded-3xl bg-night p-6 text-bone sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="eyebrow text-lilac">Need help with this?</span>
              <div className="mt-1 font-display text-[24px] font-bold">Talk to a founder.</div>
            </div>
            <p className="max-w-xs text-sm text-muted-dark">
              Get practical advice on your AI, automation or engineering challenges — no obligation,
              just a conversation.
            </p>
            <ButtonLink to="/contact" arrow>
              Start a project
            </ButtonLink>
          </div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="eyebrow text-muted-light">Share this article</div>
            <ul className="mt-3 space-y-3 text-sm">
              {[
                { Icon: Linkedin, l: "LinkedIn" },
                { Icon: Twitter, l: "Twitter / X" },
                { Icon: Facebook, l: "Facebook" },
                { Icon: Link2, l: "Copy link" },
              ].map(({ Icon, l }) => (
                <li key={l}>
                  <button
                    onClick={() => navigator.clipboard?.writeText(window.location.href)}
                    className="flex items-center gap-3 text-night hover:text-flare"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-haze">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <Footer />
    </div>
  );
}
