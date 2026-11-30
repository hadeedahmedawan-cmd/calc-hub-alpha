import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { CALC_BY_SLUG, slugifyCategory } from "@/lib/calculators/registry";
import { CalculatorPage } from "@/components/CalculatorPage";
import { SITE } from "@/lib/site";

// Retired or consolidated calculators: redirect 301 instead of 404 or serving thin/duplicate pages.
export const RETIRED_SLUGS: Record<string, string> = {
  "feet-inches": "length-converter",
  "meters-inches": "length-converter",
  "break-even-point": "break-even",
};

export const RETIRED_TO_HOME = new Set<string>(["love-compat", "numerology"]);

function padDescription(name: string, category: string, description: string) {
  let d = description.trim();
  if (d.length >= 50) return d.length > 160 ? d.slice(0, 157) + "…" : d;
  const suffix = ` Free ${category.toLowerCase()} calculator on CalcHub — instant results, no signup, runs in your browser.`;
  d = `${d}${suffix}`;
  return d.length > 160 ? d.slice(0, 157) + "…" : d;
}

export const Route = createFileRoute("/c/$slug")({
  head: ({ params }) => {
    const c = CALC_BY_SLUG[params.slug];
    if (!c) return { meta: [{ title: "Calculator not found" }, { name: "robots", content: "noindex" }] };
    const url = `${SITE}/c/${c.slug}`;
    const desc = padDescription(c.name, c.category, c.description);
    return {
      meta: [
        { title: `${c.name} — CalcHub` },
        { name: "description", content: desc },
        { property: "og:title", content: `${c.name} — CalcHub` },
        { property: "og:description", content: desc },
        { name: "twitter:title", content: `${c.name} — CalcHub` },
        { name: "twitter:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: c.name,
            description: desc,
            url,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any (web)",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          }),
        },
        ...(c.content?.faqs?.length
          ? [
              {
                type: "application/ld+json" as const,
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: c.content.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }),
              },
            ]
          : []),
        {
          type: "application/ld+json" as const,
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE },
              {
                "@type": "ListItem",
                position: 2,
                name: c.category,
                item: `${SITE}/category/${slugifyCategory(c.category)}`,
              },
              { "@type": "ListItem", position: 3, name: c.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  loader: ({ params }) => {
    if (RETIRED_TO_HOME.has(params.slug)) {
      throw redirect({ to: "/", statusCode: 301 });
    }
    if (RETIRED_SLUGS[params.slug]) {
      throw redirect({ to: "/c/$slug", params: { slug: RETIRED_SLUGS[params.slug] }, statusCode: 301 });
    }
    if (!CALC_BY_SLUG[params.slug]) throw notFound();
    return { slug: params.slug };
  },
  component: CalcRoute,
  notFoundComponent: NotFoundCalc,
  errorComponent: ({ error, reset }) => (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="text-xl font-semibold">Something broke</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
      <button onClick={reset} className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
        Try again
      </button>
    </main>
  ),
});

function CalcRoute() {
  const { slug } = Route.useParams();
  const calc = CALC_BY_SLUG[slug];
  if (!calc) return <NotFoundCalc />;
  return <CalculatorPage calc={calc} />;
}

function NotFoundCalc() {
  return (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="text-2xl font-semibold">Calculator not found</h1>
      <Link to="/" className="mt-4 inline-block text-primary hover:underline">
        ← Back to CalcHub
      </Link>
    </main>
  );
}
