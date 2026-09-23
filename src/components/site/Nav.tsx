import { Link, useRouterState } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  X,
  Youtube,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { Logo } from "./Logo";
import { ButtonLink, Hand } from "./ui";
import {
  EMAIL,
  INSTAGRAM,
  TEAM,
  NAV_LINKS,
  PHONE,
  PHONE_DISPLAY,
  SERVICES,
  WHATSAPP,
} from "@/lib/site";
import { cn } from "@/lib/utils";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(true);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (to: string) => pathname === to || pathname.startsWith(to + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-line-dark bg-night/95 text-bone backdrop-blur">
      <div className="container-x flex h-[72px] items-center justify-between">
        <Link to="/" aria-label="Confidous home" className="shrink-0">
          <Logo tone="dark" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <div key={l.to} className="group relative">
              <Link
                to={l.to}
                className={cn(
                  "relative inline-flex items-center gap-1 py-2 text-sm text-bone/85 transition-colors hover:text-bone",
                  isActive(l.to) &&
                    "text-bone after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:bg-flare",
                )}
              >
                {l.label}
                {"children" in l && l.children && (
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                )}
              </Link>
              {"children" in l && l.children && (
                <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <div className="w-72 rounded-2xl border border-line-dark bg-graphite p-2 shadow-2xl">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-night"
                      >
                        <span className="eyebrow mt-1 text-lilac">{s.index}</span>
                        <span>
                          <span className="block text-sm font-medium text-bone">{s.title}</span>
                          <span className="block text-xs text-muted-dark">{s.short}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:+91${PHONE}`}
            className="text-sm text-bone underline decoration-bone/40 underline-offset-4 hover:decoration-flare"
          >
            {PHONE_DISPLAY}
          </a>
          <ButtonLink to="/contact" arrow>
            Start a project
          </ButtonLink>
        </div>

        <button
          className="-mr-2 p-2 lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <span className="mb-1.5 block h-0.5 w-6 bg-bone" />
          <span className="mb-1.5 block h-0.5 w-6 bg-bone" />
          <span className="block h-0.5 w-6 bg-bone" />
        </button>
      </div>

      {/* Mobile drawer — portalled to <body>: the sticky/blurred header would
          otherwise become the containing block and clip a fixed drawer. */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-night text-bone lg:hidden">
            <div className="container-x flex h-[72px] items-center justify-between border-b border-line-dark">
              <Logo tone="dark" />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 p-2">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="container-x flex-1 pt-4">
              <div className="border-b border-line-dark py-4">
                <button
                  className="flex w-full items-center justify-between"
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  <span className="flex items-center gap-5">
                    <span className="eyebrow text-muted-dark">01</span>
                    <span className="font-display text-[26px] font-bold">Services</span>
                  </span>
                  {servicesOpen ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </button>
                {servicesOpen && (
                  <ul className="mt-3 space-y-3 pl-14">
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to="/services/$slug"
                          params={{ slug: s.slug }}
                          className="text-base text-bone/85"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {NAV_LINKS.filter((l) => !("children" in l && l.children)).map((l, i) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="flex items-center justify-between border-b border-line-dark py-5"
                >
                  <span className="flex items-center gap-5">
                    <span className="eyebrow text-muted-dark">0{i + 2}</span>
                    <span className="font-display text-[26px] font-bold">{l.label}</span>
                  </span>
                  <ChevronDown className="h-5 w-5 opacity-60" />
                </Link>
              ))}

              <div className="flex items-end justify-between py-8">
                <Hand className="text-[30px]">{"Ideas\nbuild\nbetter\ntomorrow."}</Hand>
                <span className="eyebrow max-w-[9rem] text-right text-muted-dark">
                  A founder-led studio for what's next.
                </span>
              </div>

              <ButtonLink to="/contact" size="lg" arrow className="w-full">
                Start a project
              </ButtonLink>

              <ul className="mt-6 space-y-4 text-[15px]">
                <li>
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line-dark">
                      <Mail className="h-4 w-4" />
                    </span>
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a href={`tel:+91${PHONE}`} className="flex items-center gap-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line-dark">
                      <Phone className="h-4 w-4" />
                    </span>
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    WhatsApp us
                  </a>
                </li>
              </ul>
              <div className="flex gap-3 py-8">
                {[
                  ...TEAM.map((t) => ({
                    href: t.linkedin,
                    Icon: Linkedin,
                    label: `${t.first} on LinkedIn`,
                  })),
                  { href: INSTAGRAM, Icon: Instagram, label: "Instagram" },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line-dark"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </nav>
          </div>,
          document.body,
        )}
    </header>
  );
}
