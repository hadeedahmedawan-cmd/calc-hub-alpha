import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportError } from "../lib/error-reporting";
import { SITE } from "../lib/site";
import { ROUNDED_COUNT } from "../lib/calculators/registry";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GamesPromoBanner } from "@/components/GamesPromoBanner";
import { CookieConsent, CONSENT_STORAGE_KEY } from "@/components/CookieConsent";

// Google Analytics 4 measurement ID (public by design; visible in page source).
const GA_MEASUREMENT_ID = "G-9K8RMLW68Y";
const ADSENSE_CLIENT = import.meta.env?.VITE_ADSENSE_CLIENT as string | undefined;

function NotFoundComponent() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  useEffect(() => {
    reportError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `CalcHub — ${ROUNDED_COUNT}+ free calculators` },
      {
        name: "description",
        content: `${ROUNDED_COUNT}+ free calculators for finance, health, converters, math, and more — no signup, runs in your browser.`,
      },
      ...(ADSENSE_CLIENT ? [{ name: "google-adsense-account", content: ADSENSE_CLIENT }] : []),
      { property: "og:title", content: "CalcHub" },
      {
        property: "og:description",
        content: `${ROUNDED_COUNT}+ free calculators, all running in your browser.`,
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "CalcHub" },
      { property: "og:image", content: `${SITE}/og-image.png` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "CalcHub — free online calculators and converters" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CalcHub — free online calculators and converters" },
      {
        name: "twitter:description",
        content:
          "Free calculators for finance, health, converters, math, engineering and everyday life, all running in your browser.",
      },
      { name: "twitter:image", content: `${SITE}/og-image.png` },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
    scripts: [
      {
        children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{var c=localStorage.getItem('${CONSENT_STORAGE_KEY}');if(c==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}`,
      },
      ...(ADSENSE_CLIENT
        ? [
            {
              children: `if(!window.location.pathname.startsWith('/embed/')){var s=document.createElement('script');s.async=true;s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}';s.crossOrigin='anonymous';document.head.appendChild(s);}`,
            },
          ]
        : []),
      {
        async: true,
        src: `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`,
      },
      {
        children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "CalcHub",
              url: SITE,
              logo: `${SITE}/apple-touch-icon.png`,
              sameAs: ["https://github.com/hadeedahmedawan-cmd/calc-hub-alpha"],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: "hadeed.writes4u@gmail.com",
              },
            },
            {
              "@type": "WebSite",
              name: "CalcHub",
              url: SITE,
              potentialAction: {
                "@type": "SearchAction",
                target: `${SITE}/?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            },
          ],
        }),
      },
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
  const location = useLocation();
  const isEmbed = location.pathname.startsWith("/embed/");

  return (
    <QueryClientProvider client={queryClient}>
      {!isEmbed && <SiteHeader />}
      {!isEmbed && <GamesPromoBanner />}
      <Outlet />
      {!isEmbed && <SiteFooter />}
      {!isEmbed && <CookieConsent />}
    </QueryClientProvider>
  );
}
