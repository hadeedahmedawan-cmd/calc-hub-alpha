import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

const DESC =
  "Terms of Service for CalcHub: informational use, calculation accuracy limits, third-party data feeds, and liability disclaimers.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — CalcHub" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Terms of Service — CalcHub" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: `${SITE}/terms` },
      { name: "twitter:title", content: "Terms of Service — CalcHub" },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: `${SITE}/terms` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE },
            { "@type": "ListItem", position: 2, name: "Terms of Service", item: `${SITE}/terms` },
          ],
        }),
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground">Terms of Service</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Terms of Service</h1>
        <p className="mt-2 text-xs text-muted-foreground">Last updated: November 30, 2026</p>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-base font-semibold text-foreground">1. Acceptance of terms</h2>
            <p className="mt-2">
              By accessing or using CalcHub (calc-hub.xyz), you agree to these Terms of Service. If you do not agree
              with these terms, please discontinue use of the site.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">2. Informational and educational use only</h2>
            <p className="mt-2">
              All calculators, converters, reference tables, and written guides on CalcHub are provided strictly for
              general informational and educational purposes. Nothing on CalcHub constitutes financial, investment,
              tax, legal, engineering, or medical advice.
            </p>
            <p className="mt-2">
              Before making decisions involving loans, taxes, healthcare, pregnancy, electrical wiring, structural
              materials, or legal compliance, always verify figures with a qualified professional and applicable local
              regulations.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">3. Accuracy and third-party data</h2>
            <p className="mt-2">
              CalcHub uses standard mathematical formulas and double-precision browser arithmetic. However, estimates
              depend on the assumptions and inputs you supply and may omit jurisdiction-specific taxes, fees, clinical
              context, or safety margins.
            </p>
            <p className="mt-2">
              Tools that rely on external feeds (such as live mid-market currency exchange rates) depend on third-party
              availability and may experience delays or temporary outages.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">4. Acceptable use</h2>
            <p className="mt-2">
              You may use CalcHub for personal, educational, and internal business calculations free of charge. You agree
              not to scrape the site excessively, attempt to disrupt hosting infrastructure, or republish CalcHub&apos;s
              pages and guides wholesale as your own site.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">5. Limitation of liability</h2>
            <p className="mt-2">
              CalcHub is provided &quot;as is&quot; without warranties of any kind, express or implied. To the fullest
              extent permitted by law, CalcHub and its operator are not liable for any direct, indirect, incidental, or
              consequential damages arising from your use of, or reliance on, any calculation result or guide on this
              website.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">6. Privacy and advertising</h2>
            <p className="mt-2">
              Use of CalcHub is also governed by our{" "}
              <Link to="/privacy" className="text-foreground underline underline-offset-2">
                Privacy Policy
              </Link>
              , which explains client-side calculation processing, analytics, and advertising cookies.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">7. Contact</h2>
            <p className="mt-2">
              If you notice a formula error or have questions about these terms, please reach out via our{" "}
              <Link to="/contact" className="text-foreground underline underline-offset-2">
                Contact page
              </Link>{" "}
              or email{" "}
              <a
                href="mailto:hadeed.writes4u@gmail.com"
                className="text-foreground underline underline-offset-2"
              >
                hadeed.writes4u@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
