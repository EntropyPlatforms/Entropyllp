import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Lightbulb,
  Megaphone,
  Code2,
  Users,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import logo from "@/assets/confidous-logo.asset.json";
import hero from "@/assets/hero.jpg";
import pooja from "@/assets/pooja.jpg";
import kartik from "@/assets/kartik.jpg";
import adarsh from "@/assets/adarsh.jpg";
import agraney from "@/assets/agraney.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Confidous — Product Consultancy, Marketing & Software Development" },
      {
        name: "description",
        content:
          "Confidous is a freelancing studio for product consultancy, marketing and software development. Strategy, growth and engineering, built by founders for founders.",
      },
      { property: "og:title", content: "Confidous — Build with confidence" },
      {
        property: "og:description",
        content:
          "Product consultancy, marketing and software development for ambitious teams.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: Home,
});

const PHONE = "9412229666";
const WHATSAPP = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi Confidous, I'd like to discuss a project.",
)}`;
const EMAIL = "teamconfidous@gmail.com";

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Trusted />
      <Services />
      <Why />
      <Team />
      <Contact />
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#services", label: "Services" },
    { href: "#why", label: "Why us" },
    { href: "#team", label: "Team" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-background/80 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 h-18 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <img src={logo.url} alt="Confidous" className="h-11 w-11 rounded-lg object-cover" />
          <span className="font-serif text-2xl text-brand-deep">confidous</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-foreground/80">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-brand transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-brand text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-brand-deep transition-colors"
        >
          Work with us <ArrowRight className="w-4 h-4" />
        </a>
        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-foreground mb-1.5" />
          <span className="block w-6 h-0.5 bg-foreground mb-1.5" />
          <span className="block w-4 h-0.5 bg-foreground" />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border/60 px-5 py-4 space-y-3 bg-background">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-foreground/80"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-2 rounded-full bg-brand text-primary-foreground px-5 py-2.5 text-sm"
          >
            Work with us <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt=""
          width={1920}
          height={1280}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>
      <div className="relative max-w-7xl mx-auto px-5 lg:px-10 pt-28 pb-32 lg:pt-40 lg:pb-44">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-ember/90">
            <Sparkles className="w-3.5 h-3.5" /> Confidous Studio
          </span>
          <h1 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-white">
            Product strategy, growth & software — built for{" "}
            <span className="italic-serif text-ember">ambitious</span> teams.
          </h1>
          <p className="mt-7 text-lg text-white/80 max-w-2xl">
            A freelancing studio for product consultancy, marketing and software
            development. We partner with founders to shape the product, sharpen
            the story, and ship the code.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-ember-gradient text-accent-foreground px-7 py-3.5 font-medium shadow-ember hover:opacity-95 transition"
            >
              Start a project <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 text-white px-7 py-3.5 font-medium hover:bg-white/10 transition"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
          </div>
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
            {[
              ["Product", "Consultancy"],
              ["Growth", "Marketing"],
              ["Software", "Development"],
              ["Founder", "Mindset"],
            ].map(([a, b]) => (
              <div key={a} className="text-white/80 text-sm">
                <div className="text-ember font-medium">{a}</div>
                <div>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Trusted() {
  const clients = [
    { name: "Accofyn", tag: "Consulting LLP", font: "font-sans font-semibold" },
    { name: "Tata Motors", tag: "Enterprise", font: "font-sans font-bold tracking-tight" },
    {
      name: "Gupta & Malhotra Associates",
      tag: "Legal Advisory",
      font: "font-serif italic",
    },
    { name: "Inor Fresh", tag: "Fresh Food & Dairy", font: "font-sans font-semibold" },
  ];
  return (
    <section className="bg-background border-b border-border/60">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-14">
        <p className="text-center text-xs tracking-[0.25em] uppercase text-muted-foreground">
          Trusted by teams we're proud of
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {clients.map((c) => (
            <div
              key={c.name}
              className="rounded-2xl border border-border/70 bg-card px-6 py-7 text-center hover:shadow-soft transition"
            >
              <div className={`text-xl text-brand-deep ${c.font}`}>{c.name}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                {c.tag}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    {
      icon: Lightbulb,
      title: "Product Consultancy",
      desc: "Discovery, roadmaps and 0→1 product strategy. We help you decide what to build — and what not to.",
      points: ["Product discovery & research", "Roadmap & MVP scoping", "UX audits & design sprints"],
    },
    {
      icon: Megaphone,
      title: "Marketing & Growth",
      desc: "Positioning, brand and full-funnel growth for founders who want to be heard, not noisy.",
      points: ["Brand & positioning", "Performance & content marketing", "GTM & launch playbooks"],
    },
    {
      icon: Code2,
      title: "Software Development",
      desc: "Senior engineers shipping production-ready web, mobile and AI products end-to-end.",
      points: ["Web & mobile applications", "AI features & integrations", "Cloud, APIs & dashboards"],
    },
    {
      icon: Users,
      title: "Fractional Leadership",
      desc: "Bring in a Co-founder, CPO or CMO on demand — without the full-time overhead.",
      points: ["Fractional CPO / CMO", "Founding team support", "Investor & pitch readiness"],
    },
  ];
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs tracking-[0.25em] uppercase text-ember">What we do</span>
          <h2 className="mt-4 text-4xl sm:text-5xl text-brand-deep">
            One studio. Four ways to <span className="italic-serif text-brand">move faster</span>.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            From idea to launch and beyond — we plug in where you need us most.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-2 gap-5">
          {items.map(({ icon: Icon, title, desc, points }) => (
            <div
              key={title}
              className="group rounded-3xl bg-card border border-border/70 p-8 hover:shadow-soft hover:-translate-y-0.5 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-brand/10 text-brand flex items-center justify-center group-hover:bg-brand group-hover:text-primary-foreground transition">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="mt-6 text-2xl text-brand-deep">{title}</h3>
              <p className="mt-3 text-muted-foreground">{desc}</p>
              <ul className="mt-5 space-y-2">
                {points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="w-4 h-4 text-ember mt-0.5 shrink-0" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  const stats = [
    ["10+", "Years combined experience"],
    ["30+", "Products shipped"],
    ["3", "Founding partners, hands-on"],
    ["100%", "Conflict-free engagements"],
  ];
  return (
    <section id="why" className="relative bg-brand-deep text-white py-24 lg:py-28 overflow-hidden">
      <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-ember/20 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs tracking-[0.25em] uppercase text-ember">Why Confidous</span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-tight">
            Founder-grade thinking. <br />
            <span className="italic-serif text-ember">Operator-grade</span> execution.
          </h2>
          <p className="mt-5 text-white/75 text-lg max-w-xl">
            We're not an agency rotating juniors through your account. Every
            engagement is led by a partner — the same people building their own
            companies, applying that lens to yours.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-5">
          {stats.map(([k, v]) => (
            <div
              key={v}
              className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur"
            >
              <div className="font-serif text-5xl text-ember">{k}</div>
              <div className="mt-2 text-white/70 text-sm">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  const team = [
    {
      name: "Pooja Sharma",
      role: "Co-founder & CPO",
      bio: "Leads product strategy and consultancy — from discovery to launch.",
      img: pooja,
    },
    {
      name: "Kartik Sharma",
      role: "Co-founder & CTO",
      bio: "Heads engineering across web, mobile and AI-powered products.",
      img: kartik,
    },
    {
      name: "Adarsh Mishra",
      role: "Chief Marketing Officer",
      bio: "Builds brand and growth engines for founders and challenger brands.",
      img: adarsh,
    },
    {
      name: "Agraney Tripathy",
      role: "Partner and Deputy CTO",
      bio: "Drives engineering execution, architecture and team scale alongside the CTO.",
      img: agraney,
    },
  ];
  return (
    <section id="team" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs tracking-[0.25em] uppercase text-ember">The partners</span>
          <h2 className="mt-4 text-4xl sm:text-5xl text-brand-deep">
            Three founders, <span className="italic-serif text-brand">one table</span>.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            You talk directly with the people doing the work.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {team.map((m) => (
            <div
              key={m.name}
              className="group rounded-3xl overflow-hidden bg-card border border-border/70 hover:shadow-soft transition"
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  width={768}
                  height={960}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                />
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-widest text-ember">{m.role}</div>
                <h3 className="mt-2 text-2xl text-brand-deep">{m.name}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `Hi Confidous,%0D%0A%0D%0A${encodeURIComponent(
      message,
    )}%0D%0A%0D%0A— ${encodeURIComponent(name)}%0D%0A${encodeURIComponent(
      phone,
    )}%0D%0A${encodeURIComponent(email)}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `New enquiry from ${name}`,
    )}&body=${body}`;
    setSent(true);
    form.reset();
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-secondary/60">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <span className="text-xs tracking-[0.25em] uppercase text-ember">Get in touch</span>
          <h2 className="mt-4 text-4xl sm:text-5xl text-brand-deep">
            Let's build something <span className="italic-serif text-brand">worth talking about</span>.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Tell us about your product, your stage and where you'd like a partner.
            We reply within one working day.
          </p>
          <div className="mt-8 space-y-4 text-foreground/85">
            <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 hover:text-brand">
              <Mail className="w-5 h-5 text-brand mt-0.5" />
              <span>{EMAIL}</span>
            </a>
            <a href={`tel:+91${PHONE}`} className="flex items-start gap-3 hover:text-brand">
              <Phone className="w-5 h-5 text-brand mt-0.5" />
              <span>+91 {PHONE}</span>
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 hover:text-brand"
            >
              <MessageCircle className="w-5 h-5 text-brand mt-0.5" />
              <span>WhatsApp us directly</span>
            </a>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand mt-0.5" />
              <span>B-240, PD Vihar, Delhi, India</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3 rounded-3xl bg-card border border-border/70 p-8 lg:p-10 shadow-soft"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your name" name="name" required placeholder="Pooja Sharma" />
            <Field label="Email" name="email" type="email" required placeholder="you@company.com" />
            <Field label="Phone" name="phone" placeholder="+91 …" />
            <Field label="Company" name="company" placeholder="Optional" />
          </div>
          <div className="mt-5">
            <label className="block text-sm font-medium text-foreground/80 mb-2">
              How can we help?
            </label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="A short brief about your product, stage and what you're looking for…"
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              By submitting, you agree to be contacted about your enquiry.
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-brand text-primary-foreground px-7 py-3 font-medium hover:bg-brand-deep transition"
            >
              Send enquiry <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {sent && (
            <p className="mt-4 text-sm text-brand">
              Thanks! Your email app should have opened — or just WhatsApp us.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground/80 mb-2">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </label>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-deep text-white/80">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo.url} alt="Confidous" className="h-10 w-10 rounded-lg" />
            <span className="font-serif text-2xl text-white">confidous</span>
          </div>
          <p className="mt-4 text-sm max-w-xs">
            A freelancing studio for product, marketing and software — built by founders.
          </p>
        </div>
        <div className="text-sm">
          <div className="text-white font-medium mb-3">Studio</div>
          <ul className="space-y-2">
            <li><a href="#services" className="hover:text-ember">Services</a></li>
            <li><a href="#team" className="hover:text-ember">Team</a></li>
            <li><a href="#contact" className="hover:text-ember">Contact</a></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="text-white font-medium mb-3">Reach us</div>
          <ul className="space-y-2">
            <li>B-240, PD Vihar, Delhi</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-ember">{EMAIL}</a></li>
            <li><a href={`tel:+91${PHONE}`} className="hover:text-ember">+91 {PHONE}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 text-xs flex flex-wrap justify-between gap-3">
          <span>© {new Date().getFullYear()} Confidous. All rights reserved.</span>
          <span>Made with care in Delhi.</span>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white pl-4 pr-5 py-3 shadow-ember hover:scale-[1.03] transition"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-medium">WhatsApp</span>
    </a>
  );
}
