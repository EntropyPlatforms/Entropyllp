import { createFileRoute } from "@tanstack/react-router";
import { Check, FileText, MessageCircle, MessageSquare, Receipt } from "lucide-react";
import { z } from "zod";

import { WorkCardWide } from "@/components/site/blocks";
import { FooterMinimal } from "@/components/site/Footer";
import { useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { ButtonA, ButtonLink, TextLink } from "@/components/site/ui";
import { WHATSAPP, WORK } from "@/lib/site";

export const Route = createFileRoute("/contact/thanks")({
  validateSearch: z.object({ name: z.string().optional() }),
  head: () => ({
    meta: [{ title: "Brief received — Confidous" }, { name: "robots", content: "noindex" }],
  }),
  component: ThanksPage,
});

const STEPS = [
  {
    Icon: FileText,
    t: "We read your brief",
    d: "A founder goes through your submission in detail.",
  },
  {
    Icon: MessageSquare,
    t: "We reply with questions or a call slot",
    d: "We'll reach out (usually within one working day) to clarify a few things and share next steps.",
  },
  {
    Icon: Receipt,
    t: "You get a proposal within 3 days of the call",
    d: "A clear scope, timeline and pricing — no fluff.",
  },
];

function ThanksPage() {
  useReveal();
  const { name } = Route.useSearch();
  return (
    <div className="flex min-h-screen flex-col bg-bone">
      <Nav />
      <main className="container-x flex flex-1 flex-col items-center py-14 text-center">
        <div className="glow-soft relative flex h-40 w-40 items-center justify-center">
          <span className="relative flex h-28 w-28 items-center justify-center rounded-full bg-flare">
            <Check className="h-12 w-12 text-night" strokeWidth={3} />
          </span>
          <span className="absolute right-4 top-4 text-flare">///</span>
        </div>
        <h1 className="mt-4 text-[44px] sm:text-[60px]">
          Brief received<span className="text-flare">.</span>
        </h1>
        <p className="mt-3 max-w-xl text-lg text-night/80">
          Thanks{name ? `, ${name}` : ""}. A founder will reply within one working day — usually
          sooner.
        </p>

        <div className="mt-10 w-full max-w-4xl rounded-3xl border border-line bg-haze/60 p-8">
          <h2 className="text-[24px]">What happens next?</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.t} className="text-left">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-haze font-display text-sm font-bold">
                    0{i + 1}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-haze">
                    <s.Icon className="h-5 w-5" />
                  </span>
                  {i < 2 && (
                    <span className="hidden h-px flex-1 border-t border-dashed border-night/30 md:block" />
                  )}
                </div>
                <div className="mt-4 font-display text-base font-bold">{s.t}</div>
                <p className="mt-1 text-sm text-muted-light">{s.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/work" variant="outline-light" size="lg" arrow>
            Browse our work
          </ButtonLink>
          <ButtonA
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            variant="outline-light"
            size="lg"
            icon={<MessageCircle className="h-4 w-4 text-[#25D366]" />}
          >
            Chat on WhatsApp now
          </ButtonA>
        </div>

        <div className="mt-14 w-full max-w-5xl border-t border-line pt-8 text-left">
          <div className="flex items-end justify-between">
            <div>
              <span className="eyebrow text-muted-light">In the meantime</span>
              <h2 className="mt-2 text-[24px]">You might like these.</h2>
            </div>
            <TextLink to="/work">View all work</TextLink>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <WorkCardWide cs={WORK[2]} />
            <WorkCardWide cs={WORK[0]} />
          </div>
        </div>
      </main>
      <FooterMinimal />
    </div>
  );
}
