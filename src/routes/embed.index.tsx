import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { ALL_CALCULATORS, ROUNDED_COUNT } from "@/lib/calculators/registry";
import { EmbedModal } from "@/components/EmbedModal";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/embed/")({
  head: () => {
    const url = `${SITE}/embed`;
    const title = `Free Embeddable Calculators for Websites & Blogs (${ROUNDED_COUNT}+ Tools) — CalcHub`;
    const description = `Add ${ROUNDED_COUNT}+ fast, ad-free, mobile-friendly calculators to WordPress, Webflow, Shopify, or any HTML website in 10 seconds.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: EmbedDirectoryPage,
});

function EmbedDirectoryPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const c of ALL_CALCULATORS) set.add(c.category);
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CALCULATORS.filter((c) => {
      if (selectedCategory !== "All" && c.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <section className="rounded-2xl border border-border bg-card p-6 sm:p-10">
        <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          Free for Blogs, Educators &amp; Businesses
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Free Embeddable Calculators for Your Website
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          Choose from {ROUNDED_COUNT}+ fast, mobile-ready, ad-free calculators. Works on WordPress,
          Webflow, Shopify, Wix, Squarespace, Ghost, and plain HTML.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-background p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-primary">Step 1</div>
            <div className="mt-1 text-sm font-medium text-foreground">Pick any calculator below</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Finance, health, math, engineering, home, or unit converters.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-primary">Step 2</div>
            <div className="mt-1 text-sm font-medium text-foreground">Click &ldquo;Embed Tool&rdquo;</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Choose Light or Dark theme and copy the HTML snippet or WordPress shortcode.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-primary">Step 3</div>
            <div className="mt-1 text-sm font-medium text-foreground">Paste into your page</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Auto-resizes cleanly on phones and desktops with zero ads inside the widget.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${ALL_CALCULATORS.length} embeddable calculators (e.g. mortgage, loan, bmi, compound)...`}
            className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={
                selectedCategory === cat
                  ? "rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground"
                  : "rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          Showing {filtered.length} of {ALL_CALCULATORS.length} calculators
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((calc) => (
            <div
              key={calc.slug}
              className="flex flex-col justify-between rounded-xl border border-border bg-card p-4"
            >
              <div>
                <div className="text-xs font-medium text-primary">{calc.category}</div>
                <h2 className="mt-1 text-base font-semibold text-foreground">{calc.name}</h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {calc.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                <Link
                  to="/c/$slug"
                  params={{ slug: calc.slug }}
                  className="text-xs font-medium text-muted-foreground hover:text-foreground hover:underline"
                >
                  Open full page →
                </Link>
                <EmbedModal slug={calc.slug} title={calc.name} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
