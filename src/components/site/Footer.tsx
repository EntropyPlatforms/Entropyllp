import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Logo } from "./Logo";
import {
  ADDRESS,
  EMAIL,
  INSTAGRAM,
  TEAM,
  PHONE,
  PHONE_DISPLAY,
  SERVICES,
  WHATSAPP,
} from "@/lib/site";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-night text-bone">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label="Confidous home">
            <Logo tone="dark" size="lg" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-dark">
            A founder-led studio for AI strategy, automation and software — built for manufacturers
            and enterprises.
          </p>
          <p className="mt-5 flex items-start gap-2 text-sm text-muted-dark">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {ADDRESS}
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold">Services</div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-dark">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-bone">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold">Studio</div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-dark">
            <li>
              <Link to="/work" className="hover:text-bone">
                Work
              </Link>
            </li>
            <li>
              <Link to="/how-we-work" className="hover:text-bone">
                How we work
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-bone">
                About
              </Link>
            </li>
            <li>
              <Link to="/insights" className="hover:text-bone">
                Insights
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-bone">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold">Contact</div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-dark">
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2.5 hover:text-bone">
                <Mail className="h-4 w-4" /> {EMAIL}
              </a>
            </li>
            <li>
              <a href={`tel:+91${PHONE}`} className="flex items-center gap-2.5 hover:text-bone">
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-bone"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </li>
            {TEAM.map((t) => (
              <li key={t.slug}>
                <a
                  href={t.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 hover:text-bone"
                >
                  <Linkedin className="h-4 w-4" /> {t.first} on LinkedIn
                </a>
              </li>
            ))}
            <li>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-bone"
              >
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line-dark">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-muted-dark">
          <span>© {year} Confidous</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-bone">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-bone">
              Terms
            </Link>
            <span>Made in Delhi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FooterMinimal() {
  return (
    <footer className="bg-night text-bone">
      <div className="container-x flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex items-center gap-4">
          <Logo tone="dark" size="sm" />
          <span className="text-sm text-muted-dark">A founder-led studio for what's next.</span>
        </div>
        <div className="flex gap-6 text-xs text-muted-dark">
          <Link to="/privacy" className="hover:text-bone">
            Privacy
          </Link>
          <Link to="/terms" className="hover:text-bone">
            Terms
          </Link>
          <span>Made in Delhi, India</span>
        </div>
      </div>
    </footer>
  );
}
