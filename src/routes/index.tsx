import { createFileRoute } from "@tanstack/react-router";

import { Landing } from "@/components/landing/Landing";

const TITLE = "Entropy LLP — Operating systems for Indian freight and SMEs";
const DESCRIPTION =
  "Entropy LLP builds BharatTruck, the logistics operating system, and Bahi, the business operating system for Indian SMEs. Mumbai.";

// The home page is the Entropy LLP landing page. It brings its own styles, fonts and navigation
// (src/components/landing) and does not use the shared site chrome in src/components/site.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "author", content: "Entropy LLP" },
      { name: "theme-color", content: "#081C3A" },
      { property: "og:site_name", content: "Entropy LLP" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "icon", href: "/entropy-mark.svg", type: "image/svg+xml" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;700&family=Outfit:wght@700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Landing,
});
