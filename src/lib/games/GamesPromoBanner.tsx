import { Link, useRouterState } from "@tanstack/react-router";

export function GamesPromoBanner() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/games" || pathname.startsWith("/games/")) {
    return null;
  }

  return (
    <aside aria-label="Brain games" className="border-b border-border bg-secondary/45">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs sm:text-sm">
        <p className="text-foreground">
          Also{" "}
          <Link
            to="/games"
            className="font-semibold text-primary underline underline-offset-2 hover:text-primary/80"
          >
            play our 18 free brain games
          </Link>{" "}
          to sharpen your mind.
        </p>
        <Link
          to="/games"
          className="shrink-0 whitespace-nowrap font-medium text-primary hover:underline"
        >
          Play Games &rarr;
        </Link>
      </div>
    </aside>
  );
}
