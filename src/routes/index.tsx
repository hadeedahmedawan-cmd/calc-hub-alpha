import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/calculators/types";
import { ALL_CALCULATORS, calcsByCategory, ROUNDED_COUNT, slugifyCategory } from "@/lib/calculators/registry";
import { AdSlot } from "@/components/AdSlot";
import { SITE } from "@/lib/site";
import { toneFor } from "@/lib/calculators/category-colors";

const HOME_TOP_SLOT = import.meta.env?.VITE_AD_SLOT_HOME_TOP as string | undefined;
const HOME_MID_SLOT = import.meta.env?.VITE_AD_SLOT_HOME_MID as string | undefined;
const HOME_BOTTOM_SLOT = import.meta.env?.VITE_AD_SLOT_HOME_BOTTOM as string | undefined;

const FAQS = [
  {
    q: "Are all calculators on CalcHub really free?",
    a: "Yes. Every calculator and converter on CalcHub is 100% free with no signup, no paywall, and no usage limits. You can use them as often as you like on any device.",
  },
  {
    q: "Do I need to create an account to use CalcHub?",
    a: "No account is required. Just open any calculator and start using it. We don't ask for an email address or store personal information.",
  },
  {
    q: "Is my data private? Where are the calculations performed?",
    a: "All calculations run locally in your browser. Your inputs are never sent to a server, stored in a database, or shared with third parties.",
  },
  {
    q: "Can I use CalcHub on mobile phones and tablets?",
    a: "Yes. CalcHub is fully responsive and works on smartphones, tablets, laptops, and desktops. It also works offline once a page has been loaded.",
  },
  {
    q: "Which calculators are the most popular?",
    a: "The most-used tools include the mortgage calculator, loan calculator, BMI calculator, percentage calculator, tip calculator, unit converters, currency converter, and the scientific calculator.",
  },
  {
    q: "How accurate are the results?",
    a: "CalcHub uses standard mathematical formulas and IEEE-754 double-precision arithmetic, the same used by most spreadsheets and programming languages. For regulated decisions (tax, medical, legal), always verify with a qualified professional.",
  },
  {
    q: "Can I suggest a new calculator or report an issue?",
    a: "Absolutely. CalcHub is actively maintained and we regularly add new calculators based on user requests. Send suggestions or bug reports through the contact link in the header or footer.",
  },
  {
    q: "Does CalcHub work offline?",
    a: "Yes. Because every calculation runs client-side, once a calculator page is loaded it will keep working even without an internet connection (except live exchange-rate lookups).",
  },
];

export function filterCalculatorsByQuery<T extends { name: string; description: string; category: string }>(
  items: T[],
  query: string,
): T[] | null {
  if (!query.trim()) return null;
  const s = query.trim().toLowerCase();
  return items.filter(
    (c) =>
      c.name.toLowerCase().includes(s) ||
      c.description.toLowerCase().includes(s) ||
      c.category.toLowerCase().includes(s),
  );
}

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = typeof search.q === "string" && search.q.trim() ? search.q : undefined;
    return q ? { q } : {};
  },
  head: () => ({
    meta: [
      { title: `CalcHub — ${ROUNDED_COUNT}+ free calculators and converters` },
      {
        name: "description",
        content: `${ROUNDED_COUNT}+ fast, free calculators: mortgage, BMI, unit converters, tax, GPA, QR codes, and more. No signup, runs in your browser.`,
      },
      { property: "og:title", content: `CalcHub — ${ROUNDED_COUNT}+ free calculators` },
      {
        property: "og:description",
        content: "Free calculators for finance, health, converters, math, cooking, home projects and more.",
      },
      { name: "twitter:title", content: `CalcHub — ${ROUNDED_COUNT}+ free calculators` },
      {
        name: "twitter:description",
        content: "Free calculators for finance, health, converters, math, cooking, home projects and more.",
      },
      { property: "og:url", content: `${SITE}/` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { q: searchParam = "" } = Route.useSearch();
  const [q, setQ] = useState(searchParam);

  useEffect(() => {
    setQ(searchParam);
  }, [searchParam]);

  const grouped = useMemo(() => calcsByCategory(), []);
  const filtered = useMemo(() => filterCalculatorsByQuery(ALL_CALCULATORS, q), [q]);

  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-border bg-card/50">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <p className="text-sm text-muted-foreground">
            {ALL_CALCULATORS.length}+ calculators · all free · no signup
          </p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            CalcHub — {ROUNDED_COUNT}+ Free Online Calculators &amp; Converters
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Every calculator you need — finance, health, converters, math, cooking, DIY.
            Fast, transparent formulas, and plain-English guides that run in your browser.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              aria-label="Search calculators"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search calculators (e.g. mortgage, BMI, tax)…"
              className="w-full max-w-xl rounded-lg border border-input bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {q.trim() && (
              <button
                type="button"
                onClick={() => setQ("")}
                className="self-start rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-accent sm:self-auto"
              >
                Clear search
              </button>
            )}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <AdSlot slot={HOME_TOP_SLOT} format="horizontal" minHeight={100} label="Sponsored" className="mb-8" />
        {filtered ? (
          <section>
            <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "result" : "results"} for &ldquo;{q.trim()}&rdquo;
            </h2>
            {filtered.length === 0 ? (
              <p className="rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">
                No matching calculators found. Try a broader term like &ldquo;loan&rdquo;,
                &ldquo;bmi&rdquo;, or &ldquo;converter&rdquo;.
              </p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((c) => <CalcCard key={c.slug} calc={c} />)}
              </div>
            )}
          </section>
        ) : (
          CATEGORIES.filter((cat) => grouped[cat]?.length).map((cat, idx) => (
            <div key={cat}>
              {idx === 2 && (
                <AdSlot slot={HOME_MID_SLOT} format="auto" minHeight={250} label="Sponsored" className="mb-8" />
              )}
              <section className="mb-12">
                <div className="mb-4 flex items-baseline justify-between border-b border-border pb-2">
                  <h2 className="flex items-center gap-2.5 text-xl font-semibold text-foreground">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: toneFor(cat) }}
                    />
                    <Link to="/category/$slug" params={{ slug: slugifyCategory(cat) }} className="hover:text-primary">
                      {cat}
                    </Link>
                  </h2>
                  <span className="text-xs text-muted-foreground">{grouped[cat].length} tools</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {grouped[cat].map((c) => <CalcCard key={c.slug} calc={c} />)}
                </div>
              </section>
            </div>
          ))
        )}
        <AdSlot slot={HOME_BOTTOM_SLOT} format="auto" minHeight={250} label="Sponsored" className="mt-8" />
      </main>

      <section aria-labelledby="faq-heading" className="border-t border-border bg-card/30">
        <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
          <h2 id="faq-heading" className="text-2xl font-semibold text-foreground md:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Answers to the most common questions about using CalcHub.
          </p>
          <div className="mt-6 divide-y divide-border rounded-lg border border-border bg-background">
            {FAQS.map((f, i) => (
              <details key={i} className="group px-4 py-4 open:bg-accent/30">
                <summary className="flex cursor-pointer items-start justify-between gap-4 text-base font-medium text-foreground list-none">
                  <span>{f.q}</span>
                  <span
                    aria-hidden
                    className="mt-1 text-lg text-muted-foreground transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function CalcCard({ calc }: { calc: { slug: string; name: string; description: string; priority: string } }) {
  return (
    <Link
      to="/c/$slug"
      params={{ slug: calc.slug }}
      className="group flex flex-col rounded-lg border border-border bg-card p-4 shadow-[0_1px_0_0_oklch(0.89_0.016_85/0.6)] transition hover:-translate-y-0.5 hover:border-primary/60 hover:bg-accent hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="font-medium text-foreground group-hover:text-primary">{calc.name}</div>
        {calc.priority === "High" && (
          <span className="text-[10px] font-medium uppercase tracking-wider text-primary">Popular</span>
        )}
      </div>
      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{calc.description}</p>
    </Link>
  );
}
