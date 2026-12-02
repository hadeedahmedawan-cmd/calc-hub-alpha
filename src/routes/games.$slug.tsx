import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { GameCard } from "@/components/games/GameCard";
import { GameClock } from "@/components/games/GameClock";
import { GameFAQSection, buildGameFAQSchema } from "@/components/games/GameFAQ";
import { AdSlot } from "@/components/AdSlot";
import { getGame, getRelatedGames } from "@/lib/games/registry";
import { GAME_COMPONENTS } from "@/lib/games/components";
import { SITE } from "@/lib/site";

const GAME_MID_SLOT = import.meta.env?.VITE_AD_SLOT_GAMES_MID as string | undefined;

export const Route = createFileRoute("/games/$slug")({
  loader: ({ params }) => {
    const game = getGame(params.slug);
    if (!game) throw notFound();
    return { game };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Game not found — CalcHub" }, { name: "robots", content: "noindex" }],
      };
    }
    const g = loaderData.game;
    const url = `${SITE}/games/${params.slug}`;
    return {
      meta: [
        { title: g.metaTitle },
        { name: "description", content: g.metaDescription },
        { name: "keywords", content: g.keywords.join(", ") },
        { property: "og:title", content: g.metaTitle },
        { property: "og:description", content: g.metaDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:title", content: g.metaTitle },
        { name: "twitter:description", content: g.metaDescription },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Game",
            name: g.name,
            description: g.metaDescription,
            genre: g.category,
            gamePlatform: "Web Browser",
            applicationCategory: "Game",
            operatingSystem: "Any",
            url,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          }),
        },
        { type: "application/ld+json", children: JSON.stringify(buildGameFAQSchema(g.faqs)) },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE },
              { "@type": "ListItem", position: 2, name: "Games", item: `${SITE}/games` },
              { "@type": "ListItem", position: 3, name: g.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: GamePage,
  notFoundComponent: () => (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold text-foreground">Game not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">That game isn&apos;t in our library.</p>
        <Link
          to="/games"
          className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          Browse all games
        </Link>
      </div>
    </main>
  ),
});

function GamePage() {
  const { game } = Route.useLoaderData();
  const [resetKey, setResetKey] = useState(0);
  const GameComponent = GAME_COMPONENTS[game.slug];
  const related = getRelatedGames(game.related);

  return (
    <main className="min-h-screen bg-background">
      <article className="mx-auto max-w-5xl px-4 py-8">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <Link to="/games" className="hover:text-foreground">
            Games
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground">{game.name}</span>
        </nav>

        <header className="mb-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              <span className="mr-2" aria-hidden="true">
                {game.emoji}
              </span>
              {game.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground sm:text-base">{game.tagline}</p>
          </div>
          <GameClock resetKey={resetKey} />
        </header>

        <section aria-label={`${game.name} game`} className="my-6">
          {GameComponent ? (
            <GameComponent onReset={() => setResetKey((k) => k + 1)} />
          ) : (
            <div className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
              Game engine unavailable.
            </div>
          )}
        </section>

        <AdSlot
          slot={GAME_MID_SLOT}
          format="auto"
          minHeight={250}
          label="Sponsored"
          className="my-8"
        />

        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">About {game.name}</h2>
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {game.about.map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="mb-4 text-2xl font-semibold text-foreground">How to play {game.name}</h2>
          <ol className="list-decimal space-y-2 pl-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {game.howToPlay.map((step: string, i: number) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="mx-auto mt-12">
          <GameFAQSection faqs={game.faqs} heading={`${game.name} — questions people ask`} />
        </section>

        <section className="mx-auto mt-12 max-w-5xl">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold text-foreground">You might also like</h2>
            <Link to="/games" className="text-sm font-medium text-primary hover:underline">
              All 18 games &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map((g) => (
              <GameCard key={g.slug} game={g} />
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
