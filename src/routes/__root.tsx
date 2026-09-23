import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { FooterMinimal } from "@/components/site/Footer";
import { NotFoundArt } from "@/components/site/Illustrations";
import { RevealObserver } from "@/components/site/motion";
import { Nav } from "@/components/site/Nav";
import { ButtonA, ButtonLink } from "@/components/site/ui";
import { reportError } from "../lib/error-reporting";

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "").replace(/\/$/, "");
const OG_IMAGE = `${SITE_URL}/og.png`;
const DESCRIPTION =
  "Confidous is a founder-led AI business transformation studio in Delhi. AI strategy, automation, enterprise software and growth for manufacturers and enterprises.";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-bone">
      <Nav />
      <main className="container-x flex flex-1 flex-col items-center py-12 text-center">
        <NotFoundArt className="w-full max-w-4xl" />
        <h1 className="mt-2 text-[36px] sm:text-[52px]">
          This page didn't make the roadmap<span className="text-flare">.</span>
        </h1>
        <p className="mt-3 text-lg text-muted-light">It may have moved or never shipped.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" size="lg" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink to="/contact" size="lg" variant="outline-light">
            Start a project
          </ButtonLink>
        </div>
        <div className="mt-14 w-full max-w-2xl border-t border-line pt-8">
          <div className="eyebrow text-muted-light">Quick links</div>
          <div className="mt-4 flex justify-center divide-x divide-line">
            {[
              ["Services", "/services"],
              ["Work", "/work"],
              ["About", "/about"],
              ["Contact", "/contact"],
            ].map(([l, to]) => (
              <ButtonLink
                key={to}
                to={to}
                variant="outline-light"
                className="rounded-none border-0 px-6 text-base hover:bg-transparent hover:text-flare"
              >
                {l}
              </ButtonLink>
            ))}
          </div>
        </div>
      </main>
      <FooterMinimal />
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-bone px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-light">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-flare px-5 py-2.5 text-sm font-medium text-white"
          >
            Try again
          </button>
          <ButtonA href="/" variant="outline-light">
            Go home
          </ButtonA>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Confidous — AI Business Transformation" },
      { name: "description", content: DESCRIPTION },
      { name: "author", content: "Confidous" },
      { name: "theme-color", content: "#071a3f" },
      { property: "og:site_name", content: "Confidous" },
      { property: "og:title", content: "Confidous — AI Business Transformation" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "Confidous" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Confidous — AI Business Transformation" },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=Newsreader:ital,opsz,wght@1,6..72,400&family=Caveat:wght@500&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <RevealObserver />
      <Outlet />
    </QueryClientProvider>
  );
}
