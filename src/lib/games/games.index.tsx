import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { GameCard } from "@/components/games/GameCard";
import { GameFAQSection, buildGameFAQSchema } from "@/components/games/GameFAQ";
import { AdSlot } from "@/components/AdSlot";
import {
  GAMES,
  FEATURED_GAMES,
  GAME_CATEGORIES,
  filterGames,
  type GameCategoryFilter,
} from "@/lib/games/registry";
import { SITE } from "@/lib/site";

const GAMES_TOP_SLOT = import.meta.env?.VITE_AD_SLOT_GAMES_TOP as string | undefined;
const GAMES_BOTTOM_SLOT = import.meta.env?.VITE_AD_SLOT_GAMES_BOTTOM as string | undefined;

const GAMES_FAQS = [
  {
    q: "Are all brain games on CalcHub really free?",
    a: "Yes. Every puzzle, board game, and word game on CalcHub is 100% free with no account, download, or usage limits.",
  },
  {
    q: "Do these brain games run in my browser?",
    a: "Yes. All 18 games run locally in your browser on desktop, tablet, and mobile devices with instant startup.",
  },
  {
    q: "Which games can I play here?",
    a: "You can play Sudoku, 2048, Word Guess, Minesweeper, Tic Tac Toe, Connect 4, Checkers, Reversi, Memory Match, Simon Says, Hangman, Word Search, Snake, Mastermind, Dots and Boxes, Sliding Puzzle, Whack-a-Mole, and Rock Paper Scissors.",
  },
  {
    q: "Can two people play on the same device?",
    a: "Yes. Tic Tac Toe, Connect 4, Checkers, Reversi, and Dots and Boxes support two players sharing one screen.",
  },
];

export const Route = createFileRoute("/games/")({
  head: () => ({
    meta: [
      { title: "Free Brain Games & Puzzles Online — 18 Games | CalcHub" },
      {
        name: "description",
        content:
          "Play 18 free brain games and puzzles in your browser on CalcHub: Sudoku, 2048, Word Guess, Minesweeper, Snake, Tic Tac Toe, Connect 4 and more.",
      },
      { property: "og:title", content: "18 Free Brain Games & Puzzles | CalcHub" },
      {
        property: "og:description",
        content:
          "Play Sudoku, 2048, Word Guess, Minesweeper, Tic Tac Toe, Connect 4 and more right in your browser — no download, no sign-up.",
      },
      { property: "og:url", content: `${SITE}/games` },
      { name: "twitter:title", content: "18 Free Brain Games & Puzzles | CalcHub" },
      {
        name: "twitter:description",
        content:
          "Play 18 free brain games and puzzles in your browser on CalcHub — Sudoku, 2048, Word Guess, Snake, and more.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE}/games` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "CalcHub Brain Games & Puzzles",
          description: "18 free browser-based brain games and logic puzzles on CalcHub.",
          url: `${SITE}/games`,
          hasPart: GAMES.map((g) => ({
            "@type": "Game",
            name: g.name,
            url: `${SITE}/games/${g.slug}`,
            description: g.shortDescription,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(buildGameFAQSchema(GAMES_FAQS)),
      },
    ],
  }),
  component: AllGames,
});

function AllGames() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GameCategoryFilter>("all");

  const filtered = useMemo(() => filterGames(GAMES, query, category), [query, category]);

  const isFiltered = category !== "all" || query.trim().length > 0;

  return (
    <main className="min-h-screen bg-background">
      <section className="border-b border-border bg-card/50">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Games</span>
          </nav>
          <p className="text-sm text-muted-foreground">
            {GAMES.length} brain games · all free · no download · runs in your browser
          </p>
          <h1 className="mt-2 max-w-3xl text-balance text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Free Brain Games &amp; Logic Puzzles
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Take a break from numbers and sharpen your mind with classic puzzles, word challenges,
            memory drills, and two-player board games.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              aria-label="Search brain games"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search games (e.g. sudoku, 2048, word)…"
              className="w-full max-w-md rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {query.trim() && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="self-start rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-accent sm:self-auto"
              >
                Clear search
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter games by category"
            className="mt-5 flex flex-wrap gap-2"
          >
            {GAME_CATEGORIES.map((cat) => {
              const active = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.key)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <AdSlot
          slot={GAMES_TOP_SLOT}
          format="horizontal"
          minHeight={100}
          label="Sponsored"
          className="mb-8"
        />

        {!isFiltered && (
          <section className="mb-12">
            <h2 className="mb-4 border-b border-border pb-2 text-xl font-semibold text-foreground">
              Featured Favorites
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {FEATURED_GAMES.map((g) => (
                <GameCard key={g.slug} game={g} />
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="mb-4 flex items-baseline justify-between border-b border-border pb-2">
            <h2 className="text-xl font-semibold text-foreground">
              {isFiltered
                ? `${filtered.length} ${filtered.length === 1 ? "game" : "games"} found`
                : `All ${GAMES.length} Brain Games`}
            </h2>
            <span className="text-xs text-muted-foreground">{filtered.length} titles</span>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">
              No games matched &ldquo;{query.trim()}&rdquo;.{" "}
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
                className="font-medium text-primary underline underline-offset-2"
              >
                Show all {GAMES.length} games
              </button>
              .
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((g) => (
                <GameCard key={g.slug} game={g} />
              ))}
            </div>
          )}
        </section>

        <AdSlot
          slot={GAMES_BOTTOM_SLOT}
          format="auto"
          minHeight={250}
          label="Sponsored"
          className="mt-10"
        />

        <section className="mt-14 border-t border-border pt-12">
          <GameFAQSection faqs={GAMES_FAQS} />
        </section>
      </div>
    </main>
  );
}
