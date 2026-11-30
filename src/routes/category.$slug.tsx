import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { calcsByCategory, CATEGORY_SLUGS } from "@/lib/calculators/registry";
import { CATEGORY_INTROS } from "@/lib/calculators/category-intros";
import { AdSlot } from "@/components/AdSlot";
import { SITE } from "@/lib/site";
import { toneFor } from "@/lib/calculators/category-colors";

const CATEGORY_SLOT = import.meta.env?.VITE_AD_SLOT_CATEGORY as string | undefined;

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = CATEGORY_SLUGS[params.slug];
    if (!category) throw notFound();
    return { category };
  },
  head: ({ params, loaderData }) => {
    const category = loaderData?.category;
    if (!category) return { meta: [{ title: "Category not found — CalcHub" }] };
    const calcs = calcsByCategory()[category] ?? [];
    const url = `${SITE}/category/${params.slug}`;
    const desc = `${calcs.length} free ${category.toLowerCase()} calculators. ${CATEGORY_INTROS[category] ?? ""}`.slice(0, 160);
    return {
      meta: [
        { title: `${category} Calculators — CalcHub` },
        { name: "description", content: desc },
        { property: "og:description", content: desc },
        { name: "twitter:title", content: `${category} Calculators — CalcHub` },
        { name: "twitter:description", content: desc },
        { property: "og:title", content: `${category} Calculators — CalcHub` },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE },
              { "@type": "ListItem", position: 2, name: category, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const calcs = calcsByCategory()[category] ?? [];
  const intro = CATEGORY_INTROS[category];

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground">{category}</span>
        </nav>
        <div className="mb-3 h-1 w-10 rounded-full" style={{ backgroundColor: toneFor(category) }} />
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {category} Calculators
        </h1>
        {intro && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{intro}</p>}
        <p className="mt-2 text-xs text-muted-foreground">{calcs.length} calculators in this category</p>

        <AdSlot slot={CATEGORY_SLOT} format="horizontal" minHeight={100} label="Sponsored" className="my-6" />

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {calcs.map((c) => (
            <Link
              key={c.slug}
              to="/c/$slug"
              params={{ slug: c.slug }}
              className="group flex flex-col rounded-lg border border-border bg-card p-4 shadow-[0_1px_0_0_oklch(0.89_0.016_85/0.6)] transition hover:-translate-y-0.5 hover:border-primary/60 hover:bg-accent hover:shadow-md"
            >
              <div className="font-medium text-foreground group-hover:text-primary">{c.name}</div>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
