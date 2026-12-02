import { Link } from "@tanstack/react-router";
import type { GameMeta } from "@/lib/games/registry";

const CATEGORY_LABELS: Record<GameMeta["category"], string> = {
  board: "Board",
  puzzle: "Puzzle",
  word: "Word",
  memory: "Memory",
  arcade: "Arcade",
};

export function GameCard({ game }: { game: GameMeta }) {
  return (
    <Link
      to="/games/$slug"
      params={{ slug: game.slug }}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-primary/60 hover:bg-accent/30 hover:shadow-md"
    >
      <div className="grid aspect-[4/3] place-items-center border-b border-border bg-secondary/45 text-5xl">
        <span aria-hidden="true">{game.emoji}</span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-semibold text-foreground group-hover:text-primary">{game.name}</h3>
          <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider text-primary">
            {CATEGORY_LABELS[game.category]}
          </span>
        </div>
        <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
          {game.shortDescription}
        </p>
      </div>
    </Link>
  );
}
