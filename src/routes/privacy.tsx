import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { openCookiePreferences } from "@/components/CookieConsent";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — CalcHub" },
      {
        name: "description",
        content:
          "CalcHub's privacy policy: client-side calculations, cookie consent choices, Google Analytics, Google AdSense, and GDPR rights.",
      },
      {
        property: "og:description",
        content:
          "CalcHub's privacy policy: client-side calculations, cookie consent choices, Google Analytics, Google AdSense, and GDPR rights.",
      },
      { name: "twitter:title", content: "Privacy Policy — CalcHub" },
      {
        name: "twitter:description",
        content:
          "CalcHub's privacy policy: client-side calculations, cookie consent choices, Google Analytics, Google AdSense, and GDPR rights.",
      },
      { property: "og:title", content: "Privacy Policy — CalcHub" },
      { property: "og:url", content: `${SITE}/privacy` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/privacy` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE },
            { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${SITE}/privacy` },
          ],
        }),
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground">Privacy Policy</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Privacy Policy</h1>
        <p className="mt-2 text-xs text-muted-foreground">Last updated: November 30, 2026</p>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-base font-semibold text-foreground">Calculations and your input</h2>
            <p className="mt-2">
              Every calculator on CalcHub runs entirely in your own browser. The numbers you
              enter are never sent to our servers, never stored, and never seen by us. Closing
              or refreshing the page clears your inputs.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">
              Consent preferences and cookies
            </h2>
            <p className="mt-2">
              CalcHub defaults advertising and analytics storage to denied until you choose
              &quot;Accept all&quot; in our cookie banner. Your preference is saved locally in
              your browser&apos;s <code>localStorage</code> so you aren&apos;t prompted on every
              page. You can update or withdraw consent at any time:
            </p>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="mt-3 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Manage cookie preferences
            </button>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Cookies and advertising</h2>
            <p className="mt-2">
              CalcHub partners with Google AdSense to display ads when active. Third-party
              vendors, including Google, use cookies to serve ads based on a user&apos;s prior
              visits to this website or other websites. You can manage personalized advertising
              preferences at{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-2"
              >
                adssettings.google.com
              </a>{" "}
              and review Google&apos;s partner policy at{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-2"
              >
                policies.google.com/technologies/partner-sites
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Analytics</h2>
            <p className="mt-2">
              With your consent, CalcHub uses Google Analytics (GA4) to understand aggregate
              traffic patterns — which calculators are most helpful and general device or region
              trends. You can opt out via our cookie preferences button above or with
              Google&apos;s{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-2"
              >
                browser opt-out add-on
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Third-party API requests</h2>
            <p className="mt-2">
              The live Currency Converter fetches public exchange rates directly from{" "}
              <code>open.er-api.com</code> in your browser when you click Calculate. No personal
              profile data is included in that request.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Server and usage logs</h2>
            <p className="mt-2">
              Like most websites, our CDN and hosting provider (Cloudflare) processes standard
              request metadata (such as IP address, browser type, and requested URL) to deliver
              pages securely and protect against abuse. CalcHub does not build personal profiles
              from these logs.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">
              EEA, UK, and California privacy rights
            </h2>
            <p className="mt-2">
              Visitors in the EEA, UK, Switzerland, and California have the right to withhold or
              withdraw consent for non-essential analytics and personalized advertising cookies,
              and to request deletion of any correspondence sent to us by email.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Children&apos;s privacy</h2>
            <p className="mt-2">
              CalcHub is not directed at children under 13, and we do not knowingly collect any
              personal information from children.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Contact</h2>
            <p className="mt-2">
              Questions about this policy can be sent to{" "}
              <a
                href="mailto:hadeed.writes4u@gmail.com"
                className="text-foreground underline underline-offset-2"
              >
                hadeed.writes4u@gmail.com
              </a>{" "}
              or via our{" "}
              <Link to="/contact" className="text-foreground underline underline-offset-2">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
