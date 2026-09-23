import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Compass,
  Code2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  TrendingUp,
  Upload,
} from "lucide-react";
import { useState } from "react";
import { z } from "zod";

import { AvatarStack } from "@/components/site/blocks";
import { FooterMinimal } from "@/components/site/Footer";
import { useReveal } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { Button, Hand } from "@/components/site/ui";
import { submitBrief } from "@/lib/api/brief.functions";
import { ADDRESS, EMAIL, PHONE, PHONE_DISPLAY, SERVICES, WHATSAPP } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact/")({
  validateSearch: z.object({ with: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Start a project — Confidous" },
      {
        name: "description",
        content:
          "Tell us what you're building. A founder reads every brief and replies within one working day.",
      },
    ],
  }),
  component: ContactPage,
});

const STAGES = ["Idea", "Pre-launch", "Launched", "Scaling", "Enterprise"];
const BUDGETS = ["Under ₹5L", "₹5–15L", "₹15–40L", "₹40L+", "Not sure"];
const TIMELINES = ["ASAP", "1–3 months", "3+ months"];
const SOURCES = ["Referral", "LinkedIn", "Google search", "Instagram", "Event", "Other"];
const SERVICE_ICONS = {
  "ai-strategy-consulting": Compass,
  "ai-solutions-automation": Sparkles,
  "enterprise-software": Code2,
  "marketing-growth": TrendingUp,
} as const;

const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-flare focus:ring-2 focus:ring-flare/30";

function ContactPage() {
  useReveal();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [services, setServices] = useState<string[]>([]);
  const [stage, setStage] = useState("");
  const [brief, setBrief] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [source, setSource] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const toggle = (s: string) =>
    setServices((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]));
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const next = () => {
    setError(null);
    if (step === 1) {
      if (services.length === 0) return setError("Pick at least one service.");
      if (!stage) return setError("Tell us what stage you're at.");
    }
    if (step === 2 && brief.trim().length < 10)
      return setError("A few lines about the project help us prepare.");
    setStep((s) => s + 1);
  };

  const submit = async () => {
    setError(null);
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!emailValid) return setError("Please enter a valid email address.");
    if (!consent) return setError("Please confirm we can contact you about this enquiry.");
    setBusy(true);
    try {
      const res = await submitBrief({
        data: {
          services,
          stage,
          brief,
          budget,
          timeline,
          name,
          email,
          phone,
          company,
          source,
          consent: true,
        },
      });
      if (!res.ok) throw new Error("send failed");
      navigate({ to: "/contact/thanks", search: { name: name.split(" ")[0] } });
    } catch {
      setError(
        "Something went wrong sending your brief. Email us at " + EMAIL + " or WhatsApp us.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-bone">
      <Nav />
      <div className="grid flex-1 content-start lg:grid-cols-[5fr_7fr] lg:content-stretch">
        {/* Left */}
        <aside className="grid-night relative text-bone">
          <div className="sticky top-[72px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
            <span className="eyebrow text-lilac">Start a project</span>
            <h1 className="mt-4 text-[40px] leading-[1.02] sm:text-[52px]">
              Tell us what you're building.
            </h1>
            <p className="mt-4 max-w-sm text-base text-bone/75 sm:text-lg">
              A founder reads every brief and replies within one working day.
            </p>
            <ul className="mt-8 space-y-4 border-y border-line-dark py-6">
              {[
                { Icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
                { Icon: Phone, label: PHONE_DISPLAY, href: `tel:+91${PHONE}` },
                { Icon: MessageCircle, label: "WhatsApp us", href: WHATSAPP, green: true },
                { Icon: MapPin, label: ADDRESS },
              ].map(({ Icon, label, href, green }) => (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="flex items-center gap-4 text-[15px] hover:text-lilac"
                    >
                      <span
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-full",
                          green ? "bg-[#25D366] text-white" : "border border-line-dark",
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className={cn(green && "text-lilac")}>{label}</span>
                    </a>
                  ) : (
                    <span className="flex items-center gap-4 text-[15px]">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line-dark">
                        <Icon className="h-4 w-4" />
                      </span>
                      {label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center justify-between rounded-2xl border border-line-dark bg-graphite p-5">
              <div className="flex items-center gap-4">
                <AvatarStack size="h-12 w-12" />
                <p className="font-display text-base font-bold leading-snug">
                  You'll hear from one of us —<br />
                  not a sales rep.
                </p>
              </div>
              <span className="text-lilac">///</span>
            </div>
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent("Book a 20-min intro")}`}
              className="mt-4 flex items-center gap-4 rounded-2xl bg-haze p-5 text-night transition hover:-translate-y-0.5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                <Calendar className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="eyebrow text-night/60">Prefer a call?</span>
                <span className="block font-display text-lg font-bold">Book a 20-min intro.</span>
                <span className="block text-sm text-muted-light">
                  Tell us a bit, and find the right next step together.
                </span>
              </span>
              <ArrowRight className="h-5 w-5" />
            </a>
            <Hand className="mt-6 block text-[28px]">{"Ideas\nbuild better\ntogether."}</Hand>
          </div>
        </aside>

        {/* Right — form */}
        <main className="px-4 py-8 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-white/60 p-5 sm:p-8">
            <div className="text-sm font-semibold">Step {step} of 3</div>
            <div className="mt-3 grid grid-cols-3 items-center gap-2">
              {["What you need", "About the project", "Your details"].map((l, i) => {
                const n = i + 1;
                return (
                  <div key={l} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold",
                          n < step && "border-lilac bg-lilac text-night",
                          n === step && "border-flare bg-flare text-white",
                          n > step && "border-line text-muted-light",
                        )}
                      >
                        {n < step ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : n}
                      </span>
                      {i < 2 && (
                        <span className={cn("h-px flex-1", n < step ? "bg-lilac" : "bg-line")} />
                      )}
                    </div>
                    <span
                      className={cn(
                        "text-xs",
                        n === step ? "font-semibold text-night" : "text-muted-light",
                      )}
                    >
                      {l}
                    </span>
                  </div>
                );
              })}
            </div>

            {step === 1 && (
              <div className="mt-8">
                <h2 className="text-[26px]">What do you need help with?</h2>
                <p className="mt-1 text-sm text-muted-light">Select all that apply.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {SERVICES.map((s) => {
                    const Icon = SERVICE_ICONS[s.slug];
                    const on = services.includes(s.title);
                    return (
                      <button
                        key={s.slug}
                        type="button"
                        onClick={() => toggle(s.title)}
                        className={cn(
                          "relative rounded-2xl border p-5 text-left transition",
                          on ? "border-flare bg-white" : "border-line bg-white/60 hover:bg-haze/50",
                        )}
                      >
                        <span
                          className={cn(
                            "absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border",
                            on ? "border-flare bg-flare text-white" : "border-line",
                          )}
                        >
                          {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                        </span>
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-haze">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="mt-4 block font-display text-lg font-bold">{s.title}</span>
                        <span className="mt-1 block text-sm text-muted-light">{s.short}</span>
                      </button>
                    );
                  })}
                </div>
                <h2 className="mt-8 text-[26px]">What stage are you at?</h2>
                <p className="mt-1 text-sm text-muted-light">Helps us tailor our approach.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {STAGES.map((st) => (
                    <ChipButton key={st} on={stage === st} onClick={() => setStage(st)}>
                      {st}
                    </ChipButton>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="mt-8">
                <h2 className="text-[26px]">Tell us about your project.</h2>
                <p className="mt-1 text-sm text-muted-light">
                  A few lines are enough to get started.
                </p>
                <textarea
                  value={brief}
                  onChange={(e) => setBrief(e.target.value.slice(0, 1000))}
                  rows={5}
                  placeholder="What are you building? What's the goal?"
                  className={cn(inputCls, "mt-4")}
                />
                <div className="text-right text-xs text-muted-light">{brief.length}/1000</div>
                <div className="mt-4 text-sm font-medium">What's your estimated budget?</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {BUDGETS.map((b) => (
                    <ChipButton key={b} on={budget === b} onClick={() => setBudget(b)}>
                      {b}
                    </ChipButton>
                  ))}
                </div>
                <div className="mt-5 text-sm font-medium">When do you want to get started?</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TIMELINES.map((t) => (
                    <ChipButton key={t} on={timeline === t} onClick={() => setTimeline(t)}>
                      {t}
                    </ChipButton>
                  ))}
                </div>
                <div className="mt-5 text-sm font-medium">
                  Attach any relevant files{" "}
                  <span className="font-normal text-muted-light">(optional)</span>
                </div>
                <label className="mt-2 flex cursor-pointer items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-white/50 px-4 py-6 text-sm text-muted-light">
                  <Upload className="h-4 w-4" />
                  <span>
                    Drop files here or click to upload
                    <span className="block text-xs">
                      PDF, PPT, DOC, JPG up to 10MB — or email them after submitting
                    </span>
                  </span>
                  <input type="file" className="hidden" multiple />
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="mt-8">
                <h2 className="text-[26px]">Your details.</h2>
                <p className="mt-1 text-sm text-muted-light">So we know who to get back to.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Full name">
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={inputCls}
                    />
                  </Field>
                  <Field
                    label="Work email"
                    error={email && !emailValid ? "Please enter a valid email address" : undefined}
                  >
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={cn(inputCls, email && !emailValid && "border-flare")}
                    />
                  </Field>
                  <Field label="Phone number">
                    <div className="flex">
                      <span className="flex items-center rounded-l-xl border border-r-0 border-line bg-bone px-3 text-sm">
                        +91
                      </span>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 43210"
                        className={cn(inputCls, "rounded-l-none")}
                      />
                    </div>
                  </Field>
                  <Field label="Company name">
                    <input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your company"
                      className={inputCls}
                    />
                  </Field>
                </div>
                <Field label="How did you hear about us?" className="mt-4">
                  <select
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Select an option</option>
                    {SOURCES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <label className="mt-5 flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-flare"
                  />
                  I agree to be contacted by Confidous about my enquiry.
                </label>
              </div>
            )}

            {error && (
              <p className="mt-5 rounded-xl bg-flare/10 px-4 py-3 text-sm text-[#b8341a]">
                {error}
              </p>
            )}

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
              <Button
                variant="outline-light"
                size="lg"
                onClick={() => setStep((s) => s - 1)}
                disabled={step === 1}
                icon={<ArrowLeft className="h-4 w-4" />}
              >
                Back
              </Button>
              {step < 3 ? (
                <Button size="lg" arrow onClick={next}>
                  Continue
                </Button>
              ) : (
                <Button size="lg" arrow onClick={submit} disabled={busy}>
                  {busy ? "Sending…" : "Send brief"}
                </Button>
              )}
            </div>
          </div>
        </main>
      </div>
      <FooterMinimal />
    </div>
  );
}

function ChipButton({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition",
        on
          ? "border-flare bg-flare/10 text-night"
          : "border-line bg-white/60 text-night hover:bg-haze/60",
      )}
    >
      {children}
    </button>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-[#b8341a]">{error}</span>}
    </label>
  );
}
