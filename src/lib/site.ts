// Single source of truth for site content. Everything here comes from the
// Confidous catalogue, brochure and work-experience portfolio.

export const PHONE = "9412229666";
export const PHONE_DISPLAY = "+91 94122 29666";
export const PHONE_2 = "8920712165";
export const PHONE_2_DISPLAY = "+91 89207 12165";
export const EMAIL = "info@confidous.co.in";
export const ADDRESS = "B-240, PD Vihar, Delhi, India";
export const ADDRESS_SHORT = "B-240, PD Vihar, Delhi";
export const LINKEDIN = "https://www.linkedin.com/in/kartik-sharma-29a9b824a/"; // founder profile; no company page yet
export const INSTAGRAM = "https://www.instagram.com/confidous";
export const WHATSAPP = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi Confidous, I'd like to discuss a project.",
)}`;

export const NAV_LINKS = [
  { to: "/services", label: "Services", children: true },
  { to: "/work", label: "Work" },
  { to: "/how-we-work", label: "How we work" },
  { to: "/about", label: "About" },
  { to: "/insights", label: "Insights" },
] as const;

/* ------------------------------------------------------------------ */
/* Team                                                                */
/* ------------------------------------------------------------------ */

export type Partner = {
  slug: "kartik" | "agraney";
  name: string;
  first: string;
  role: string;
  focus: string;
  bio: string;
  education: string;
  areas: string[];
  email: string;
  linkedin: string;
  quote: string;
};

export const TEAM: Partner[] = [
  {
    slug: "kartik",
    name: "Kartik Sharma",
    first: "Kartik",
    role: "Founder",
    focus: "Product strategy, analytics & AI transformation roadmaps.",
    bio: "Kartik leads strategy, analytics and client transformation at Confidous. He works with manufacturing and enterprise leadership to turn operational data into decisions, and to plan AI adoption that pays for itself.",
    education: "BITS Mesra · IIT Madras (Data Science)",
    areas: ["Product Strategy", "Analytics & BI", "AI Roadmaps"],
    email: "kartik.sharma@confidous.co.in",
    linkedin: "https://www.linkedin.com/in/kartik-sharma-29a9b824a/",
    quote: "Good AI starts with a business problem, not a model.",
  },
  {
    slug: "agraney",
    name: "Agraney Tripathi",
    first: "Agraney",
    role: "Co-founder",
    focus: "Product & AI engineering — agents, platforms and automation.",
    bio: "Agraney leads product and AI engineering at Confidous. He builds the agents, platforms and automation pipelines behind our client work and our own products, DataLens and SportLens.",
    education: "IIIT Delhi",
    areas: ["AI Engineering", "Platform Engineering", "Automation"],
    email: "agraney.tripathi@confidous.co.in",
    linkedin: "https://www.linkedin.com/in/agraney-t-a15967179/",
    quote: "We care about building things that last — and the teams that can keep building them.",
  },
];

/* ------------------------------------------------------------------ */
/* Leadership & advisory                                               */
/* ------------------------------------------------------------------ */

export type Advisor = {
  slug: string;
  name: string;
  initials: string;
  role: string;
  badge?: string;
  years: string;
  headline: string;
  companies: string[];
  experience: string[];
  expertise: string[];
};

export const ADVISORS_INTRO =
  "At Confidous, we bring together experienced industry professionals and technology specialists to bridge the gap between complex business challenges and practical technology solutions.";

export const ADVISORS: Advisor[] = [
  {
    slug: "apurva-tripathi",
    name: "Apurva Tripathi",
    initials: "AT",
    role: "Chief Industry Consultant — Steel & Manufacturing",
    badge: "President – Uttam Strips",
    years: "20+",
    headline: "Former General Manager — Entropy LLP",
    companies: ["Uttam Strips", "Entropy LLP"],
    experience: ["Uttam Strips — President", "Entropy LLP — General Manager"],
    expertise: [
      "Steel and heavy manufacturing",
      "Industrial operations and process optimization",
      "Supply chain and inventory management",
      "Manufacturing strategy",
      "Industrial transformation and automation",
    ],
  },
  {
    slug: "piyush-upadhyay",
    name: "Piyush Upadhyay",
    initials: "PU",
    role: "Senior Engineering Advisor",
    years: "18+",
    headline: "HCL Technologies",
    companies: ["HCL Technologies"],
    experience: ["HCL — 18+ years of software engineering experience"],
    expertise: [
      "Software engineering",
      "Enterprise application architecture",
      "Technology strategy",
      "Software development and delivery",
    ],
  },
  {
    slug: "abhinav-tripathi",
    name: "Abhinav Tripathi",
    initials: "AT",
    role: "Senior AI & Technology Advisor",
    years: "16+",
    headline: "Samsung R&D · IndiGo · GST India · Integra Technologies",
    companies: ["Samsung R&D", "IndiGo", "GST India", "Integra Technologies"],
    experience: [
      "Samsung R&D Institute, Delhi",
      "IndiGo, Gurgaon",
      "GST (India) Pvt. Ltd.",
      "Integra Technologies Pvt. Ltd.",
    ],
    expertise: [
      "AI engineering and Generative AI",
      "Mobile application development",
      "Backend engineering",
      "Web development",
      "Research and development",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type ServiceSlug =
  "ai-strategy-consulting" | "ai-solutions-automation" | "enterprise-software" | "marketing-growth";

export type Service = {
  slug: ServiceSlug;
  index: string;
  title: string;
  short: string;
  tagline: string; // headline on detail page
  description: string;
  heroSub: string;
  bestFor: string;
  tags: string[];
  deliverables: string[];
  illustration: "roadmap" | "agents" | "code" | "funnel";
  glyph: "compass" | "sparkle" | "terminal" | "megaphone";
  problems: { title: string; desc: string }[];
  whatYouGet: { title: string; desc: string }[];
  process: { title: string; meta: string; bullets: string[] }[];
  toolsLabel: string;
  tools: string[];
  relatedWork: string; // case study slug
  lead: Partner["slug"];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  tileTone: "haze" | "bone" | "night";
};

export const SERVICES: Service[] = [
  {
    slug: "ai-strategy-consulting",
    index: "01",
    title: "AI Strategy & Consulting",
    short: "AI strategy, transformation roadmaps and process assessment.",
    tagline: "Decide where AI pays off — before you spend.",
    description: "We help you decide where AI and automation pay off — and what not to build.",
    heroSub:
      "Business-first consulting for manufacturers and enterprises: assess your operations, map the value chain, and build a transformation roadmap with measurable ROI.",
    bestFor: "manufacturers and enterprises starting or restarting their AI journey.",
    tags: ["Strategy", "Roadmap", "ROI"],
    deliverables: [
      "Operations & process assessment",
      "Value-chain opportunity map",
      "Digital transformation roadmap",
      "Technology & vendor advisory",
      "ROI model & business case",
    ],
    illustration: "roadmap",
    glyph: "compass",
    problems: [
      {
        title: "Rising costs and no clear place to start with AI.",
        desc: "We assess your operations and rank the opportunities by ROI, so you invest where it pays.",
      },
      {
        title: "Manual processes and data scattered across systems.",
        desc: "We map the value chain from procurement to customer service and show where automation fits.",
      },
      {
        title: "Slow decisions because leadership can't see the numbers.",
        desc: "We design the reporting and dashboards that give you real-time visibility.",
      },
    ],
    whatYouGet: [
      {
        title: "Operations assessment",
        desc: "Workflow analysis and bottleneck identification on the floor and in the office.",
      },
      {
        title: "Opportunity mapping",
        desc: "Automation and AI opportunities at every stage of your value chain.",
      },
      {
        title: "Transformation roadmap",
        desc: "A phased, prioritised plan with clear milestones and owners.",
      },
      {
        title: "Business case & ROI",
        desc: "Cost, productivity and reporting gains quantified before you commit.",
      },
      {
        title: "Technology advisory",
        desc: "Software architecture, vendor selection and investment evaluation with leadership.",
      },
      {
        title: "Process standardisation",
        desc: "Documented SOPs and digitised workflows that scale with you.",
      },
    ],
    process: [
      {
        title: "Listen",
        meta: "Week 1",
        bullets: ["Understand your goals", "Stakeholder interviews"],
      },
      {
        title: "Assess",
        meta: "Weeks 1–2",
        bullets: ["Process & data audit", "Identify bottlenecks"],
      },
      {
        title: "Decide",
        meta: "Roadmap workshop",
        bullets: ["Prioritise by ROI", "Define the phases"],
      },
      {
        title: "Hand-off or build with us",
        meta: "Ongoing",
        bullets: ["Share documentation", "Option to move into build"],
      },
    ],
    toolsLabel: "Tools we use",
    tools: ["Figma", "FigJam", "Notion", "Power BI", "Google Analytics", "Miro"],
    relatedWork: "samtech",
    lead: "kartik",
    faqs: [
      {
        q: "Do you only work with manufacturers?",
        a: "Manufacturing is where we go deepest — steel, transformers, auto components, engineering — but we also work with FMCG, logistics, healthcare and consumer services.",
      },
      {
        q: "Can you assess our operations remotely?",
        a: "Yes. Most assessments combine remote data review with a short on-site visit for plant-level workflows.",
      },
      { q: "Do you take equity?", a: "No. We work on fixed-scope sprints or monthly retainers." },
      {
        q: "What's the typical engagement length?",
        a: "An assessment and roadmap usually takes two to four weeks. Implementation is scoped separately.",
      },
    ],
    ctaTitle: "Let's find your next move.",
    tileTone: "haze",
  },
  {
    slug: "ai-solutions-automation",
    index: "02",
    title: "AI Solutions & Automation",
    short: "AI agents, voice bots, predictive analytics and process automation.",
    tagline: "AI that works in production, not just in the demo.",
    description:
      "Agents, voice bots, computer vision and workflow automation that cut manual work.",
    heroSub:
      "From generative AI and predictive analytics to computer vision, OCR and voice agents — built end-to-end and wired into the systems you already run.",
    bestFor: "teams drowning in repetitive work, outreach, documents or reporting.",
    tags: ["AI Agents", "Automation", "Analytics"],
    deliverables: [
      "AI agents, chatbots & voice bots",
      "Generative AI & NLP applications",
      "Predictive analytics & forecasting",
      "Computer vision & OCR",
      "Business process automation (n8n)",
    ],
    illustration: "agents",
    glyph: "sparkle",
    problems: [
      {
        title: "Your team spends hours on calls, documents and data entry.",
        desc: "We automate outreach, extraction and reporting with agents that run around the clock.",
      },
      {
        title: "You want AI features that actually work in production.",
        desc: "We build with real data, real integrations and monitoring — not slide-ware.",
      },
      {
        title: "Decisions rely on last month's spreadsheet.",
        desc: "Predictive analytics and intelligent dashboards give you forecasts, not hindsight.",
      },
    ],
    whatYouGet: [
      {
        title: "AI agents & chatbots",
        desc: "Multilingual voice and chat agents for outreach, support and surveys.",
      },
      {
        title: "Generative AI",
        desc: "LLM applications, content generation and conversational analytics.",
      },
      {
        title: "Predictive analytics",
        desc: "Demand forecasting, anomaly detection and recommendation engines.",
      },
      {
        title: "Computer vision & OCR",
        desc: "Document digitisation, quality inspection and image-based analysis.",
      },
      {
        title: "Workflow automation",
        desc: "End-to-end pipelines with n8n connecting your APIs and AI services.",
      },
      {
        title: "Intelligent dashboards",
        desc: "Real-time business visibility with automated KPI reporting.",
      },
    ],
    process: [
      { title: "Scope", meta: "1 week", bullets: ["Pick the workflow", "Define success metrics"] },
      {
        title: "Prototype",
        meta: "1–2 weeks",
        bullets: ["Working prototype on real data", "Validate with your team"],
      },
      {
        title: "Build & integrate",
        meta: "2-week sprints",
        bullets: ["Production hardening", "Wire into your systems"],
      },
      {
        title: "Monitor & improve",
        meta: "Ongoing",
        bullets: ["Usage analytics", "Continuous tuning"],
      },
    ],
    toolsLabel: "Tech stack",
    tools: ["Python", "FastAPI", "Gemini", "OpenAI", "Sarvam AI", "n8n", "Node.js", "TypeScript"],
    relatedWork: "inor-fresh",
    lead: "agraney",
    faqs: [
      {
        q: "Which AI models do you use?",
        a: "Whatever fits the job — Gemini, OpenAI and Anthropic APIs, Sarvam AI for Indian languages, and open models where data has to stay on-premise.",
      },
      {
        q: "Can agents speak Indian languages?",
        a: "Yes. Our voice agents support natural, multilingual conversations with speech-to-text and text-to-speech.",
      },
      {
        q: "Do we own the models and pipelines?",
        a: "Yes. Everything we build for you — code, prompts, workflows — is yours.",
      },
      {
        q: "How do you handle data privacy?",
        a: "We sign an NDA before we start, and design deployments around your data residency and access requirements.",
      },
    ],
    ctaTitle: "Let's automate the work nobody wants.",
    tileTone: "bone",
  },
  {
    slug: "enterprise-software",
    index: "03",
    title: "Enterprise Software",
    short: "Web & mobile platforms, dashboards, integrations and cloud.",
    tagline: "Production-ready software, shipped by the founders.",
    description:
      "Senior engineers shipping production-ready web, mobile and platform products end-to-end.",
    heroSub:
      "Web, mobile and enterprise platforms built end-to-end — architecture to launch — including payments, ERP integrations, dashboards and legacy modernisation.",
    bestFor:
      "MVPs, rebuilds, internal tools and platforms that need to integrate with what you already run.",
    tags: ["Web Apps", "Mobile", "Integrations"],
    deliverables: [
      "Web & mobile applications",
      "Management dashboards & internal tools",
      "ERP, CRM & payment integrations",
      "APIs, cloud & DevOps",
      "Legacy modernisation",
    ],
    illustration: "code",
    glyph: "terminal",
    problems: [
      {
        title: "You have an idea and need an MVP in weeks, not quarters.",
        desc: "We help you go from concept to a working product, fast — without cutting corners.",
      },
      {
        title: "Your current platform is slow, fragile or hard to change.",
        desc: "We refactor legacy code, unify services and modernise the frontend so you can move faster.",
      },
      {
        title: "Your systems don't talk to each other.",
        desc: "We integrate ERP, CRM, payments and third-party services into one platform.",
      },
    ],
    whatYouGet: [
      { title: "Web applications", desc: "Modern, scalable web apps with great UX." },
      { title: "Mobile apps (iOS & Android)", desc: "Native and cross-platform mobile apps." },
      {
        title: "Dashboards & internal tools",
        desc: "Custom tools to run and scale your business.",
      },
      {
        title: "APIs, cloud & DevOps",
        desc: "Robust backend systems, cloud infrastructure and CI/CD.",
      },
      {
        title: "Payments & integrations",
        desc: "Payment gateways, escrow workflows, ERP and third-party services.",
      },
      { title: "QA & post-launch support", desc: "Testing, monitoring and ongoing support." },
    ],
    process: [
      { title: "Scope", meta: "1 week", bullets: ["Understand goals", "Define requirements"] },
      {
        title: "Design & architecture",
        meta: "1–2 weeks",
        bullets: ["Product design & UX", "Technical architecture"],
      },
      {
        title: "Build",
        meta: "In 2-week sprints",
        bullets: ["Regular demos", "Continuous feedback"],
      },
      {
        title: "Launch & handover",
        meta: "",
        bullets: ["Production deployment", "Knowledge transfer"],
      },
    ],
    toolsLabel: "Tech stack",
    tools: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "AWS",
      "Google Cloud",
      "Razorpay",
    ],
    relatedWork: "entropy-bharattruck",
    lead: "agraney",
    faqs: [
      {
        q: "Do you work with early-stage startups?",
        a: "Yes. We love working with pre-seed and Series A founders as well as established manufacturers. We can help you go from idea to product and set up scalable systems.",
      },
      {
        q: "Can you work with our in-house engineering team?",
        a: "Yes. We regularly embed alongside internal teams, take ownership of specific modules, or lead the architecture while your team builds.",
      },
      {
        q: "Do you handle design as well?",
        a: "Yes. Product design and UX are part of every build.",
      },
      {
        q: "What's your typical project timeline?",
        a: "An MVP typically ships in six to ten weeks. Larger platforms are delivered in two-week sprints with regular demos.",
      },
    ],
    ctaTitle: "Let's scope your build.",
    tileTone: "night",
  },
  {
    slug: "marketing-growth",
    index: "04",
    title: "Marketing & Growth",
    short: "Brand, websites, SEO and AI-powered marketing automation.",
    tagline: "Be found, be heard, and stop posting by hand.",
    description:
      "Websites, SEO, campaigns and AI marketing automation for brands that want to be heard, not noisy.",
    heroSub:
      "Digital presence, customer acquisition and content engines — from a responsive website and SEO to fully automated AI content pipelines.",
    bestFor: "businesses establishing a digital presence, launching, or scaling lead flow.",
    tags: ["Brand", "SEO", "Automation"],
    deliverables: [
      "Brand identity & responsive website",
      "SEO & local search visibility",
      "Digital marketing campaigns",
      "AI content & social automation",
      "Lead capture & analytics",
    ],
    illustration: "funnel",
    glyph: "megaphone",
    problems: [
      {
        title: "People can't find you — or don't understand what you do.",
        desc: "We build a clear digital identity, a fast website and the SEO to get it seen.",
      },
      {
        title: "Marketing spend without predictable returns.",
        desc: "We set up analytics, campaigns and conversion paths that report what's working.",
      },
      {
        title: "A social presence that dies the week everyone gets busy.",
        desc: "We automate research, copy, visuals and publishing into one reusable pipeline.",
      },
    ],
    whatYouGet: [
      { title: "Brand & website", desc: "Digital strategy, identity and a fully responsive site." },
      { title: "SEO", desc: "On-page best practice and improved organic and local visibility." },
      { title: "Campaigns", desc: "Digital marketing campaigns planned, executed and measured." },
      {
        title: "AI content engine",
        desc: "Automated research, captions, visuals and publishing with n8n.",
      },
      {
        title: "Lead generation",
        desc: "Inquiry workflows and optimised visitor-to-customer paths.",
      },
      { title: "Analytics & support", desc: "Performance dashboards and ongoing improvements." },
    ],
    process: [
      {
        title: "Audit",
        meta: "1 week",
        bullets: ["Analyse current state", "Identify opportunities"],
      },
      {
        title: "Position",
        meta: "1–2 weeks",
        bullets: ["Define strategy & messaging", "Design & build assets"],
      },
      { title: "Launch", meta: "Ongoing", bullets: ["Run campaigns", "Automate publishing"] },
      {
        title: "Measure & scale",
        meta: "Ongoing",
        bullets: ["Track results", "Optimise and scale"],
      },
    ],
    toolsLabel: "Channels & tools",
    tools: [
      "Meta Ads",
      "Google Ads",
      "LinkedIn",
      "GA4",
      "Instagram API",
      "n8n",
      "Webflow",
      "Canva",
    ],
    relatedWork: "textile-brand",
    lead: "kartik",
    faqs: [
      {
        q: "Do you run ads or just build websites?",
        a: "Both. We plan and run campaigns, and we build the website and lead-capture workflows they land on.",
      },
      {
        q: "What does AI marketing automation include?",
        a: "A pipeline that collects your company information and industry trends, generates captions and visuals, and schedules posts — built with n8n and generative AI.",
      },
      {
        q: "Can you work with our existing agency?",
        a: "Yes. We often handle the website, analytics and automation while an agency runs creative.",
      },
      {
        q: "How soon do we see results?",
        a: "Website and SEO improvements usually show within two to three months. Campaigns report from week one.",
      },
    ],
    ctaTitle: "Let's get you heard.",
    tileTone: "haze",
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

/* ------------------------------------------------------------------ */
/* Work / case studies / products                                       */
/* ------------------------------------------------------------------ */

export type WorkCategory = "AI" | "Software" | "Automation" | "Marketing" | "Products";

export type CaseStudy = {
  slug: string;
  client: string;
  kind: "client" | "product";
  index: string;
  kicker: string;
  industry: string;
  sector: string;
  tags: string[];
  categories: WorkCategory[];
  summary: string;
  headline: string;
  intro: string;
  services: string;
  timeline: string;
  team: string;
  platform: string;
  stack: string[];
  highlights: [string, string, string]; // 3 highlights for the results strip
  challenge: string;
  didTitle: string;
  did: string;
  didList: string[];
  outcomeTitle: string;
  outcome: string;
  outcomeList: string[];
  pull: string;
  mock: "logistics" | "manufacturing" | "voice" | "web" | "social" | "datalens" | "sportlens";
  featured?: boolean;
};

export const WORK: CaseStudy[] = [
  {
    slug: "entropy-bharattruck",
    client: "Entropy LLP · BharatTruck",
    kind: "client",
    index: "01",
    kicker: "AI pricing for logistics",
    industry: "Logistics",
    sector: "Transportation Technology",
    tags: ["AI", "Software", "Payments"],
    categories: ["AI", "Software"],
    summary:
      "AI quotation engine, escrow payments and a unified platform for a logistics marketplace.",
    headline: "An AI quotation engine and escrow payments for a logistics platform.",
    intro:
      "Confidous partnered on the development and enhancement of the BharatTruck logistics technology platform — delivering AI-powered pricing intelligence, payment infrastructure, a frontend revamp and integration across existing modules.",
    services: "AI, Software, Payments",
    timeline: "Multi-phase",
    team: "Kartik, Agraney",
    platform: "Web",
    stack: [
      "Python",
      "FastAPI",
      "React / Next.js",
      "Reinforcement Learning",
      "Razorpay",
      "REST APIs",
      "SQL",
    ],
    highlights: ["AI-recommended quotations", "Escrow-backed payments", "One unified platform"],
    challenge:
      "Quotations were generated manually from shipment parameters, pricing was inconsistent, and several independent services had grown up around the platform with legacy code that was hard to maintain.",
    didTitle: "Pricing intelligence, payments and a platform clean-up.",
    did: "We designed an RLHF-inspired quotation recommendation system that optimises prices from origin, destination, cargo type and distance. We built a secure Razorpay integration with escrow-based workflows, then unified the independent services into one platform and redesigned the key user flows.",
    didList: [
      "RLHF-inspired quotation recommendation system",
      "Razorpay gateway with escrow payment workflows",
      "Payment verification and transaction management",
      "Legacy refactor and service unification",
      "Dashboard and workflow redesign, responsive across devices",
    ],
    outcomeTitle: "Faster quotes, safer payments, a more reliable platform.",
    outcome:
      "Quotation generation is faster and pricing recommendations are more consistent. Payments run through secure, escrow-backed workflows, and the unified codebase is easier to maintain and extend.",
    outcomeList: [
      "Faster quotation generation with improved pricing recommendations",
      "Secure, escrow-backed payment workflows",
      "Better user experience and increased platform reliability",
    ],
    pull: "Pricing that learns from every shipment.",
    mock: "logistics",
    featured: true,
  },
  {
    slug: "samtech",
    client: "Samtech",
    kind: "client",
    index: "02",
    kicker: "Manufacturing digital transformation",
    industry: "Manufacturing",
    sector: "Power & Transformer Manufacturing",
    tags: ["Strategy", "Automation", "Software"],
    categories: ["Automation", "Software"],
    summary: "End-to-end digital transformation for a growing transformer manufacturer.",
    headline: "From paper-based processes to a scalable digital foundation.",
    intro:
      "Confidous partnered with Samtech during its early growth phase, providing end-to-end technology, process improvement and digital transformation support — streamlining operations and establishing a scalable digital foundation for the business.",
    services: "Strategy, Automation, Software",
    timeline: "Ongoing partnership",
    team: "Kartik, Agraney",
    platform: "Web, internal tools",
    stack: ["Process mapping", "Dashboards", "Web", "Inventory & CRM tooling"],
    highlights: ["Standardised workflows", "Management dashboards", "Corporate website"],
    challenge:
      "Production workflows relied on manual, paper-based processes. Leadership lacked visibility into operations, coordination between teams was slow, and there was no digital foundation to grow on.",
    didTitle: "Process, automation, software and advisory — end to end.",
    did: "We analysed production workflows and identified bottlenecks, standardised manufacturing processes, and automated repetitive manual tasks. We guided the shift to technology-enabled workflows, recommended software for inventory, quotations and CRM, built internal tools and management dashboards, and designed the corporate website.",
    didList: [
      "Workflow analysis and bottleneck identification",
      "Standardised manufacturing processes for better throughput",
      "Automated repetitive tasks and reduced paper-based processes",
      "Internal tools and management dashboards for visibility",
      "Corporate website and structured product information",
      "Technology investment and architecture advisory with leadership",
    ],
    outcomeTitle: "Visibility, structure and a foundation that scales.",
    outcome:
      "Operational visibility and reporting accuracy improved, manufacturing workflows are structured and documented, and Samtech now has a stronger digital presence and a technology foundation that can grow with the business.",
    outcomeList: [
      "Improved operational visibility and reporting accuracy",
      "More structured, documented manufacturing workflows",
      "Stronger digital presence and scalable technology foundation",
    ],
    pull: "You can't improve what you can't see.",
    mock: "manufacturing",
  },
  {
    slug: "inor-fresh",
    client: "INOR Fresh",
    kind: "client",
    index: "03",
    kicker: "AI voice agent for FMCG outreach",
    industry: "FMCG",
    sector: "Sales Automation",
    tags: ["AI", "Voice", "Automation"],
    categories: ["AI", "Automation"],
    summary:
      "A multilingual AI voice calling agent that runs customer outreach and surveys at scale.",
    headline: "An AI voice agent that calls customers, listens, and files the answers.",
    intro:
      "Confidous developed an AI-powered voice calling agent for INOR Fresh — capable of conducting automated conversations with customers, collecting structured information and storing responses for business analysis.",
    services: "AI, Automation",
    timeline: "Sprint",
    team: "Agraney, Kartik",
    platform: "Voice, backend",
    stack: ["Gemini LLM", "Sarvam AI", "Node.js", "TypeScript", "SQLite", "STT / TTS"],
    highlights: [
      "Multilingual outbound calls",
      "Structured survey data",
      "Reusable call workflows",
    ],
    challenge:
      "Customer outreach and surveys were done by hand — slow, inconsistent, and impossible to analyse afterwards because responses never made it into a structured system.",
    didTitle: "A voice agent built for real conversations.",
    did: "We designed an intelligent voice assistant for outbound calls with natural, multilingual interactions. Speech-to-text and text-to-speech feed a context-aware LLM that generates responses, and every conversation is automatically structured and stored in a central database for reporting.",
    didList: [
      "Outbound voice assistant with natural, multilingual conversations",
      "Speech-to-text and text-to-speech integration",
      "Context-aware response generation using LLMs",
      "Structured survey and customer information collection",
      "Automatic storage of results in a central database",
      "Reusable conversational workflows",
    ],
    outcomeTitle: "Less manual calling. Analysis-ready insights.",
    outcome:
      "Repetitive outreach is automated, survey execution is faster, and every response lands in a structured, analysis-ready database — a customer engagement process INOR Fresh can scale.",
    outcomeList: [
      "Reduced manual calling effort and faster survey execution",
      "Structured, analysis-ready customer insights",
      "A scalable customer engagement process",
    ],
    pull: "Every call answered, every answer captured.",
    mock: "voice",
  },
  {
    slug: "om-astrology",
    client: "Om Astrology",
    kind: "client",
    index: "04",
    kicker: "Digital presence and lead flow",
    industry: "Consumer Services",
    sector: "Digital Services & Online Consultation",
    tags: ["Brand", "Website", "SEO"],
    categories: ["Marketing", "Software"],
    summary:
      "Digital strategy, a responsive website, SEO and lead-capture workflows for an online consultation business.",
    headline: "A credible digital presence and a platform built to convert.",
    intro:
      "Confidous worked closely with Om Astrology to establish its digital presence, build a customer acquisition strategy and create a scalable online platform capable of supporting long-term growth.",
    services: "Marketing, Software",
    timeline: "Build + ongoing support",
    team: "Kartik, Agraney",
    platform: "Web",
    stack: ["Responsive web", "On-page SEO", "Analytics", "Lead capture"],
    highlights: ["Responsive website", "Local & organic SEO", "Lead-capture workflows"],
    challenge:
      "No coherent digital identity, poor search visibility and consultation requests handled through scattered channels with no way to measure what was working.",
    didTitle: "Brand, website, SEO and conversion — then keep improving.",
    did: "We developed the digital strategy and identity, designed and built a fully responsive website with structured service pages, implemented on-page SEO, and planned and ran digital marketing campaigns. We built inquiry and lead-capture workflows, streamlined consultation requests, and set up analytics dashboards to track behaviour and campaign effectiveness.",
    didList: [
      "Digital strategy and brand identity",
      "Fully responsive website with structured service pages",
      "On-page SEO and improved local search visibility",
      "Digital marketing campaigns and content strategy",
      "Inquiry and lead-capture workflows",
      "Analytics dashboards and ongoing maintenance",
    ],
    outcomeTitle: "More visibility, more leads, room to grow.",
    outcome:
      "Om Astrology now has a professional, credible digital presence, increased online visibility and lead flow, and a platform that can scale with the business.",
    outcomeList: [
      "Established a professional, credible digital presence",
      "Increased online visibility and lead flow",
      "Built a scalable platform for future growth",
    ],
    pull: "Be easy to find, and easy to book.",
    mock: "web",
  },
  {
    slug: "textile-brand",
    client: "Textile Brand",
    kind: "client",
    index: "05",
    kicker: "AI marketing automation with n8n",
    industry: "Textile & Apparel",
    sector: "Textile & Apparel",
    tags: ["AI", "Marketing", "Automation"],
    categories: ["AI", "Marketing", "Automation"],
    summary:
      "A fully automated AI content pipeline that researches, writes, designs and publishes to Instagram.",
    headline: "A marketing pipeline that publishes itself.",
    intro:
      "Confidous built a fully automated AI-powered marketing pipeline for a textile brand — continuously generating high-quality social media content by combining company information, industry trends, generative AI and workflow automation.",
    services: "AI, Marketing, Automation",
    timeline: "Sprint",
    team: "Agraney, Kartik",
    platform: "n8n, Instagram",
    stack: ["n8n", "LLMs", "Image generation models", "Instagram APIs", "REST APIs"],
    highlights: ["Trend-aware content ideas", "AI captions & visuals", "Auto-scheduled publishing"],
    challenge:
      "Keeping a consistent social presence meant hours of manual research, writing, design and posting every week — and it stopped the moment the team got busy.",
    didTitle: "Research, generate, publish — all in one workflow.",
    did: "The pipeline collects company information and industry trends, identifies relevant topics and campaign ideas, writes captions tailored to the brand, produces AI-generated visual assets, and schedules and publishes posts to Instagram automatically. It's built end-to-end in n8n, connecting multiple APIs and AI services into one reusable system.",
    didList: [
      "Company and industry trend collection",
      "Topic and campaign idea generation",
      "Brand-tailored captions and marketing copy",
      "AI-generated visual assets",
      "Automated scheduling and publishing to Instagram",
      "End-to-end pipeline built in n8n",
    ],
    outcomeTitle: "Consistent presence, far less effort.",
    outcome:
      "Manual marketing effort dropped, content production got faster, and the brand keeps a consistent publishing cadence — on a workflow that can be reused and scaled.",
    outcomeList: [
      "Reduced manual marketing effort with faster content production",
      "Consistent social media presence and publishing cadence",
      "A scalable, AI-driven marketing workflow",
    ],
    pull: "Show up every day, without the daily grind.",
    mock: "social",
  },
  {
    slug: "datalens",
    client: "DataLens",
    kind: "product",
    index: "06",
    kicker: "Our product · Business intelligence",
    industry: "Product",
    sector: "AI-Powered Excel Analytics",
    tags: ["Product", "AI", "Analytics"],
    categories: ["Products", "AI"],
    summary: "Upload a spreadsheet, ask questions in plain language, get dashboards in seconds.",
    headline: "Turn any Excel file into dashboards and answers — in seconds.",
    intro:
      "DataLens is our AI-powered business intelligence platform. It transforms raw Excel spreadsheets into interactive dashboards, actionable insights and conversational analytics — no BI tools, no formulas, no SQL. Upload a spreadsheet and ask questions in plain language.",
    services: "Proprietary product",
    timeline: "In market",
    team: "Confidous",
    platform: "Web",
    stack: [
      "LLMs",
      "Python",
      "Excel parsing engine",
      "AI analytics engine",
      "Interactive dashboards",
    ],
    highlights: ["Any Excel structure", "Plain-language questions", "Instant dashboards"],
    challenge:
      "Business users, analysts and decision-makers spend hours on repetitive Excel work, and advanced analytics stays locked behind complex BI tools and technical teams.",
    didTitle: "Ingest, ask, visualise, forecast.",
    did: "DataLens detects tables, relationships and data types across multiple sheets, cleans the data, and lets users ask questions conversationally. It generates bar, line, pie, heatmap and trend dashboards with automatic KPI identification, highlights anomalies and trends, forecasts, and writes plain-English executive summaries.",
    didList: [
      "Upload Excel files of virtually any structure, multiple sheets included",
      "Automatic detection of tables, relationships and data types",
      "Natural-language questions with instant answers",
      "Professional dashboards with automatic KPI identification",
      "Anomaly detection, trend forecasting and historical comparison",
      "Automatic executive summaries",
    ],
    outcomeTitle: "Insight in minutes, not days.",
    outcome:
      "DataLens reduces manual analysis and repetitive Excel work, accelerates decision-making, and makes advanced analytics accessible to non-technical users.",
    outcomeList: [
      "Reduces manual data analysis and repetitive Excel work",
      "Accelerates business decision-making",
      "Makes advanced analytics accessible to non-technical users",
    ],
    pull: "Ask your spreadsheet a question.",
    mock: "datalens",
  },
  {
    slug: "sportlens",
    client: "SportLens",
    kind: "product",
    index: "07",
    kicker: "Our product · Computer vision & retail tech",
    industry: "Product",
    sector: "AI Footwear Compatibility",
    tags: ["Product", "Computer Vision", "Retail"],
    categories: ["Products", "AI"],
    summary: "Computer vision that matches a shopper's foot profile to a shoe before they buy.",
    headline: "Know if the shoe fits — before it ships.",
    intro:
      "SportLens is our AI-powered footwear recommendation platform. It analyses a user's foot profile alongside a shoe's characteristics to determine fit, comfort and compatibility — using computer vision and machine learning to help shoppers decide before they buy.",
    services: "Proprietary product",
    timeline: "In market",
    team: "Confidous",
    platform: "Web, API",
    stack: ["Computer Vision", "Deep Learning", "Python", "FastAPI", "AI recommendation engine"],
    highlights: ["Digital foot profile", "Compatibility score", "Plain-language fit advice"],
    challenge:
      "Online footwear shoppers guess at fit, brands absorb the returns, and size charts can't account for width, arch or shape.",
    didTitle: "Foot profiling, shoe analysis, compatibility scoring.",
    did: "Shoppers upload foot images from multiple angles; SportLens extracts dimensions and anatomical features to build a digital foot profile. It analyses shoe images or product information for internal dimensions and structure, calculates a compatibility score, flags pressure points, recommends sizing, and explains — in plain language — why a shoe is or isn't suitable.",
    didList: [
      "Foot dimension and feature extraction from images",
      "Digital foot profile: width, arch and overall shape",
      "Shoe analysis from images or product information",
      "Compatibility score with pressure-point and fit concerns",
      "Sizing recommendations and alternatives when fit is low",
      "Plain-language fit explanations",
    ],
    outcomeTitle: "Confident shoppers, fewer returns.",
    outcome:
      "SportLens reduces uncertainty in online footwear purchases, improves customer confidence, minimises returns, and gives footwear brands AI-driven fit recommendations.",
    outcomeList: [
      "Reduces uncertainty in online footwear purchases",
      "Improves customer confidence and minimises returns",
      "Supports footwear brands with AI-driven fit recommendations",
    ],
    pull: "Fit, explained.",
    mock: "sportlens",
  },
];

export const workBySlug = (slug: string) => WORK.find((w) => w.slug === slug);
export const nextWork = (slug: string) => {
  const i = WORK.findIndex((w) => w.slug === slug);
  return WORK[(i + 1) % WORK.length];
};

export const CLIENT_LOGOS = [
  { name: "Entropy LLP · BharatTruck", style: "font-display font-bold tracking-tight" },
  { name: "Samtech", style: "font-display font-medium tracking-wide uppercase" },
  { name: "INOR Fresh", style: "font-display font-semibold" },
  { name: "Om Astrology", style: "font-serif italic text-2xl" },
  { name: "Accofyn", style: "font-sans font-semibold" },
];

export const INDUSTRIES = [
  "Steel",
  "Transformer Manufacturing",
  "Automobile Components",
  "Engineering",
  "FMCG & Distribution",
  "Healthcare",
  "Logistics",
  "Construction",
  "Textiles",
  "Consumer Services",
];

export const VALUE_CHAIN = [
  "Procurement",
  "Production",
  "Quality",
  "Warehouse",
  "Logistics",
  "Sales",
  "Finance",
  "Customer Service",
];

// Claims made in the Confidous catalogue.
export const ROI_CLAIMS = [
  ["10–25%", "Operational cost reduction"],
  ["20–40%", "Productivity improvement"],
  ["30–50%", "Faster reporting"],
  ["Up to 90%", "Reduction in manual processes"],
];

export const STATS = [
  ["30+", "happy customers"],
  ["15+", "industries served"],
  ["2", "proprietary AI products"],
  ["1", "working day to reply"],
];

/* ------------------------------------------------------------------ */
/* How we work                                                          */
/* ------------------------------------------------------------------ */

export const PROCESS = [
  {
    n: "01",
    title: "Intro call (30 min, free)",
    desc: "We understand your goal, learn about your business and tell you honestly if we're a fit.",
    icon: "phone",
  },
  {
    n: "02",
    title: "Proposal (within 3 days)",
    desc: "You'll get a clear proposal with scope, team, timeline and a fixed price or monthly fee.",
    icon: "file",
  },
  {
    n: "03",
    title: "Kick-off (week 1)",
    desc: "We run a focused workshop, set up a shared Slack/WhatsApp channel and agree on success metrics.",
    icon: "users",
  },
  {
    n: "04",
    title: "Build & iterate",
    desc: "We get to work, with weekly demos, a written Friday update and one founder accountable end-to-end.",
    icon: "code",
  },
  {
    n: "05",
    title: "Launch & beyond",
    desc: "We help you launch, hand over documentation and training, and can continue with an optional retainer.",
    icon: "rocket",
  },
] as const;

export const MODELS = [
  {
    name: "Sprint",
    sub: "Fixed scope, fixed price. 2–8 weeks.",
    price: "Custom quote",
    items: [
      "Clear scope and deliverables",
      "Dedicated team",
      "2–8 weeks",
      "Ideal for MVPs, assessments, automations",
      "Optional ongoing support",
    ],
    highlight: false,
  },
  {
    name: "Retainer",
    sub: "Monthly, rolling.",
    price: "Custom quote / month",
    items: [
      "Ongoing product + automation support",
      "Flexible scope",
      "Dedicated team",
      "Regular strategy calls",
      "Pause or scale anytime",
    ],
    highlight: true,
  },
  {
    name: "Transformation partner",
    sub: "Embedded, long-term. Strategy to support.",
    price: "Custom quote / month",
    items: [
      "Roadmap ownership",
      "Strategy + implementation",
      "Founder on every call",
      "Continuous improvement",
      "Leadership reporting",
    ],
    highlight: false,
  },
];

export const EXPECTATIONS = [
  { title: "Reply within 1 working day", desc: "No ghosting, ever.", icon: "zap" },
  { title: "A founder on every call", desc: "You'll always work with a senior.", icon: "users" },
  { title: "Weekly written updates", desc: "Clear progress, no guesswork.", icon: "file" },
  { title: "You own all IP & code", desc: "It's your business, always.", icon: "lock" },
  { title: "NDA before we start", desc: "Your ideas are safe with us.", icon: "shield" },
  { title: "No lock-in", desc: "Work with us because you want to.", icon: "infinity" },
] as const;

export const COLLAB_TOOLS = [
  "Slack",
  "WhatsApp",
  "Notion",
  "Figma",
  "GitHub",
  "Linear",
  "Google Meet",
];

export const HOW_FAQS = [
  {
    q: "What does your pricing look like?",
    a: "Fixed-price sprints for well-defined scopes, and monthly retainers for ongoing work. Every proposal includes the price before you commit.",
  },
  {
    q: "Who owns the IP and code?",
    a: "You do. Everything we build for you — code, prompts, workflows, documentation — is yours.",
  },
  { q: "Do you take equity?", a: "No. We work for fees, which keeps the relationship simple." },
  {
    q: "Can you work alongside our in-house team?",
    a: "Yes. We regularly embed with internal teams, own specific modules, or lead architecture while your team builds.",
  },
  {
    q: "What time zone do you work in?",
    a: "India Standard Time, with overlap for clients in Europe, the Gulf and the US.",
  },
  {
    q: "What's the minimum engagement?",
    a: "A two-week sprint, typically an assessment or a focused automation.",
  },
  { q: "Do you sign NDAs?", a: "Always, before we see anything." },
  {
    q: "What are your payment terms?",
    a: "Sprints are split between kick-off and delivery milestones. Retainers are billed monthly in advance.",
  },
];

export const SERVICES_FAQS = [
  {
    q: "Do you work with early-stage startups?",
    a: "Yes. We love working with pre-seed and Series A founders as well as established manufacturers. We can help you go from idea to product, find product-market fit and set up growth systems.",
  },
  {
    q: "Can you work alongside our in-house team?",
    a: "Yes. We regularly embed alongside internal teams, take ownership of specific modules, or lead the architecture while your team builds.",
  },
  { q: "Do you take equity?", a: "No. We work on fixed-scope sprints or monthly retainers." },
  {
    q: "How do you price?",
    a: "Fixed-price sprints for well-defined scopes, monthly retainers for ongoing work. Every proposal includes the price before you commit.",
  },
  {
    q: "Where are you based / do you work remotely?",
    a: "We're based in Delhi and work remotely with clients across India and abroad, with on-site visits for plant-level work when it helps.",
  },
];

/* ------------------------------------------------------------------ */
/* Insights                                                             */
/* ------------------------------------------------------------------ */

export type Insight = {
  slug: string;
  category: "Product" | "Growth" | "Engineering" | "Founders";
  title: string;
  excerpt: string;
  author: Partner["slug"];
  date: string;
  read: string;
  art: "planes" | "mountains" | "code" | "circles" | "steps" | "phone" | "road";
  featured?: boolean;
  sections: { heading: string; body: string[]; quote?: string; code?: string; takeaway?: string }[];
};

export const INSIGHTS: Insight[] = [
  {
    slug: "where-ai-fits-in-the-manufacturing-value-chain",
    category: "Product",
    title: "Where AI actually fits in the manufacturing value chain.",
    excerpt:
      "Procurement to customer service — the eight stages where automation pays off, and the ones where it usually doesn't.",
    author: "kartik",
    date: "Sep 12, 2026",
    read: "8 min read",
    art: "planes",
    featured: true,
    sections: [
      {
        heading: "Introduction",
        body: [
          "Every manufacturer we talk to has been pitched AI. Very few have been shown where it belongs in their own plant. The honest answer is: not everywhere, and not first in the places vendors like to demo.",
          "In this post we walk the value chain — procurement, production, quality, warehouse, logistics, sales, finance and customer service — and point at the stages where we've seen automation pay for itself.",
        ],
      },
      {
        heading: "Why this matters",
        body: [
          "The cost of a wrong first project isn't the money. It's the credibility. A failed pilot makes the next three conversations about AI harder, so the first one should be boring, measurable and close to the money.",
        ],
        quote:
          "The best first AI project is the one your finance team can measure without asking you.",
      },
      {
        heading: "A simple framework",
        body: ["We score each stage on three things before we recommend anything:"],
        code: "score(stage)\n  data_ready   # Is the data already captured somewhere?\n  cost_of_manual  # Hours × people × frequency\n  decision_value  # Does a better answer change what you do?",
      },
      {
        heading: "A real example",
        body: [
          "For a transformer manufacturer, the highest-scoring stage wasn't production — it was procurement planning for copper and core. The data already existed in quotations and BOMs, the manual effort was weekly, and a better forecast changed purchasing decisions worth real money.",
        ],
        takeaway:
          "Start where the data already exists and the decision already costs you money. Add intelligence to the floor after the office is measured.",
      },
      {
        heading: "Final thoughts",
        body: [
          "AI in manufacturing isn't a moonshot. It's a sequence of unglamorous wins that compound. Pick the first one carefully, measure it, and the rest of the roadmap writes itself.",
        ],
      },
    ],
  },
  {
    slug: "ai-voice-agents-for-customer-outreach",
    category: "Engineering",
    title: "What we learned building a multilingual AI voice agent.",
    excerpt:
      "Speech-to-text, LLMs and text-to-speech are the easy part. The hard part is the conversation.",
    author: "agraney",
    date: "Sep 5, 2026",
    read: "7 min read",
    art: "phone",
    sections: [
      {
        heading: "Introduction",
        body: [
          "Outbound voice agents look simple on a whiteboard: transcribe, think, speak. In practice, the quality of the product lives in the gaps between those three boxes — latency, interruptions, accents and what happens when someone answers a question you didn't ask.",
        ],
      },
      {
        heading: "What worked",
        body: [
          "Keeping the agent's goal narrow — collect these five things — and letting the LLM handle everything else conversationally. Using Sarvam AI for Indian-language speech and Gemini for reasoning gave us natural, multilingual calls without stitching a dozen services together.",
        ],
        quote: "A survey agent that sounds human but never forgets the questionnaire.",
      },
      {
        heading: "Structure the output from day one",
        body: [
          "The business value isn't the call. It's the row in the database afterwards. We designed the schema before the prompts, so every conversation ended as structured, analysis-ready data.",
        ],
        takeaway:
          "Decide what the finished dataset looks like first. Then build the conversation that produces it.",
      },
    ],
  },
  {
    slug: "marketing-pipeline-that-publishes-itself",
    category: "Growth",
    title: "A marketing pipeline that publishes itself.",
    excerpt:
      "How we wired research, generative AI and Instagram into one n8n workflow for a textile brand.",
    author: "kartik",
    date: "Aug 28, 2026",
    read: "5 min read",
    art: "circles",
    sections: [
      {
        heading: "Introduction",
        body: [
          "Most brands don't fail at social media because they lack ideas. They fail because consistency is a full-time job nobody was hired for. Automating the pipeline — not the creativity — is what fixes that.",
        ],
      },
      {
        heading: "The workflow",
        body: [
          "Collect company information and industry trends. Generate topics and campaign ideas. Write brand-tailored captions. Produce visuals with image models. Schedule and publish to Instagram. All of it runs in n8n, connecting the APIs into one reusable system.",
        ],
        takeaway: "Automate the cadence. Keep a human on the brand.",
      },
    ],
  },
  {
    slug: "ask-your-spreadsheet-a-question",
    category: "Founders",
    title: "Why we built DataLens: ask your spreadsheet a question.",
    excerpt: "Most businesses run on Excel. We wanted analytics that meets them there.",
    author: "agraney",
    date: "Aug 20, 2026",
    read: "6 min read",
    art: "steps",
    sections: [
      {
        heading: "Introduction",
        body: [
          "BI tools assume you'll model your data, learn a query language and build dashboards. Most of the businesses we work with have a folder of spreadsheets and a question. DataLens starts from the spreadsheet.",
        ],
      },
      {
        heading: "What it does",
        body: [
          "Upload an Excel file of almost any structure. DataLens detects the tables and relationships, cleans the data and lets you ask questions in plain language. It builds dashboards, identifies KPIs, flags anomalies, forecasts trends and writes an executive summary.",
        ],
        quote: "Insight in minutes, not days.",
      },
    ],
  },
];

export const insightBySlug = (slug: string) => INSIGHTS.find((i) => i.slug === slug);
export const partnerBySlug = (slug: Partner["slug"]) => TEAM.find((t) => t.slug === slug)!;
