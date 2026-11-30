import { createFileRoute, Link } from "@tanstack/react-router";
import { ALL_CALCULATORS } from "@/lib/calculators/registry";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About CalcHub — Methodology & Editorial Standards" },
      {
        name: "description",
        content: `CalcHub is a free collection of ${ALL_CALCULATORS.length}+ calculators and converters for finance, health, math, engineering, and everyday tasks.`,
      },
      {
        property: "og:description",
        content: `CalcHub is a free collection of ${ALL_CALCULATORS.length}+ calculators and converters for finance, health, math, engineering, and everyday tasks.`,
      },
      { name: "twitter:title", content: "About CalcHub" },
      {
        name: "twitter:description",
        content: `CalcHub is a free collection of ${ALL_CALCULATORS.length}+ calculators and converters for finance, health, math, engineering, and everyday tasks.`,
      },
      { property: "og:title", content: "About CalcHub" },
      { property: "og:url", content: `${SITE}/about` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/about` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE },
            { "@type": "ListItem", position: 2, name: "About", item: `${SITE}/about` },
          ],
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground">About</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">About CalcHub</h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
          <p>
            CalcHub is a free collection of {ALL_CALCULATORS.length}+ calculators and converters
            covering finance, health, math, engineering, cooking, DIY, and everyday conversions.
            The goal is simple: give people a fast, transparent tool for a specific calculation
            without a sign-up, an account, or unnecessary friction.
          </p>
          <p>
            Every calculation runs directly in your browser using IEEE-754 double-precision
            arithmetic. Nothing you type is sent to our server or stored in a database.
          </p>
          <p>
            CalcHub is built and maintained by Hadeed Ahmed Awan, a Karachi-based publishing and
            content specialist focused on building clear, practical tools and plain-English
            guides for everyday math.
          </p>

          <h2 className="pt-2 text-base font-semibold text-foreground">
            Methodology and verification standards
          </h2>
          <p>
            Every formula on CalcHub follows standard, publicly documented methodology — such as
            standard mortgage amortization, the Mifflin-St Jeor equation for daily energy needs,
            the Devine formula for ideal weight, American Heart Association blood pressure
            categories, Institute of Medicine pregnancy weight guidelines, and IRS single-filer
            federal tax brackets.
          </p>
          <p>
            Each calculator&apos;s worked example is checked against its own live computation
            before publication, and financial or health pages link directly to primary reference
            organizations (such as the IRS, CFPB, WHO, CDC, and AHA) so you can inspect the
            underlying standards yourself.
          </p>
          <p>
            Because CalcHub is maintained by an independent publisher rather than a licensed
            financial or medical practice, results should always be treated as an educational
            starting estimate to verify with a qualified professional when major money or
            health decisions are involved.
          </p>

          <h2 className="pt-2 text-base font-semibold text-foreground">
            Corrections and feedback
          </h2>
          <p>
            Tools and reference brackets are reviewed and updated regularly. If you spot a bug,
            outdated threshold, or missing calculator, please use the{" "}
            <Link to="/contact" className="text-foreground underline underline-offset-2">
              contact page
            </Link>{" "}
            to report it directly.
          </p>
        </div>
      </div>
    </main>
  );
}
