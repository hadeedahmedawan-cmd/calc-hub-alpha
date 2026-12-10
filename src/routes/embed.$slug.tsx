import { useEffect } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { CALC_BY_SLUG } from "@/lib/calculators/registry";
import { CalculatorPage } from "@/components/CalculatorPage";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/embed/$slug")({
  validateSearch: (search: Record<string, unknown>): { theme: "light" | "dark"; wid: string } => ({
    theme: search.theme === "dark" ? "dark" : "light",
    wid: typeof search.wid === "string" ? search.wid : "",
  }),
  head: ({ params }) => {
    const c = CALC_BY_SLUG[params.slug];
    if (!c) {
      return {
        meta: [
          { title: "Calculator not found" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    const canonicalUrl = `${SITE}/c/${c.slug}`;
    return {
      meta: [
        { title: `${c.name} — CalcHub Embed` },
        { name: "description", content: c.description },
        { name: "robots", content: "noindex, follow" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
    };
  },
  loader: ({ params }) => {
    if (!CALC_BY_SLUG[params.slug]) throw notFound();
    return { slug: params.slug };
  },
  component: EmbedCalcRoute,
  notFoundComponent: NotFoundEmbed,
});

function EmbedCalcRoute() {
  const { slug } = Route.useParams();
  const { theme, wid } = Route.useSearch();
  const calc = CALC_BY_SLUG[slug];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  if (!calc) return <NotFoundEmbed />;

  return <CalculatorPage calc={calc} embedMode embedWidgetId={wid} />;
}

function NotFoundEmbed() {
  return (
    <main className="mx-auto max-w-md p-6 text-center text-sm">
      <p className="font-medium text-foreground">Calculator not found</p>
      <a
        href={SITE}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-primary underline"
      >
        Browse all calculators on CalcHub
      </a>
    </main>
  );
}
