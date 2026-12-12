import { useState, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
  Calculator,
  Gamepad2,
  BookOpen,
  Code2,
  FlaskConical,
} from "lucide-react";
import {
  ALL_CALCULATORS,
  calcsByCategory,
  slugifyCategory,
} from "@/lib/calculators/registry";
import { CATEGORIES, type Calculator as CalcItem } from "@/lib/calculators/types";
import { toneFor } from "@/lib/calculators/category-colors";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const grouped = useMemo(() => calcsByCategory(), []);

  useEffect(() => {
    const saved = localStorage.getItem("calchub-theme");
    const isDark =
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("calchub-theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (catRef.current && !catRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return ALL_CALCULATORS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q),
    ).slice(0, 7);
  }, [query]);

  const goCalc = (c: CalcItem) => {
    setQuery("");
    setSearchOpen(false);
    setMobileOpen(false);
    navigate({ to: "/c/$slug", params: { slug: c.slug } });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Calculator className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Calc<span className="text-primary">Hub</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            to="/"
            className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            Home
          </Link>

          <div className="relative" ref={catRef}>
            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              className="flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              Calculators
              <ChevronDown
                className={`h-4 w-4 transition-transform ${catOpen ? "rotate-180" : ""}`}
              />
            </button>
            {catOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 grid w-[460px] grid-cols-2 gap-1.5 rounded-2xl border border-border bg-card p-3 shadow-xl">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    to="/category/$slug"
                    params={{ slug: slugifyCategory(cat) }}
                    onClick={() => setCatOpen(false)}
                    className="flex items-center justify-between gap-2 rounded-xl p-2 text-sm transition-colors hover:bg-accent"
                  >
                    <span className="flex items-center gap-2 truncate font-medium text-foreground">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: toneFor(cat) }}
                      />
                      <span className="truncate">{cat}</span>
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {grouped[cat]?.length ?? 0}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/games"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Gamepad2 className="h-4 w-4 text-primary" />
            Brain Games
          </Link>

          <Link
            to="/guides"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <BookOpen className="h-4 w-4 text-primary" />
            Guides
          </Link>

          <Link
            to="/embed"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Code2 className="h-4 w-4 text-primary" />
            Embed
          </Link>

          <Link
            to="/scientific-calculator"
            className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <FlaskConical className="h-4 w-4 text-primary" />
            Scientific Calc
          </Link>

          <Link
            to="/about"
            className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            About
          </Link>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2 lg:flex-initial">
          <div className="relative w-full max-w-xs" ref={searchRef}>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              placeholder={`Search ${ALL_CALCULATORS.length} tools...`}
              aria-label="Search calculators"
              className="w-full rounded-xl border border-input bg-card py-1.5 pl-9 pr-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {searchOpen && matches.length > 0 && (
              <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                {matches.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => goCalc(c)}
                    className="w-full border-b border-border px-4 py-2.5 text-left transition-colors last:border-b-0 hover:bg-accent"
                  >
                    <p className="text-sm font-semibold text-foreground">{c.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{c.description}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleDark}
            aria-label="Toggle theme"
            className="rounded-xl border border-border p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-xl border border-border p-2 text-foreground lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[80vh] space-y-2 overflow-y-auto border-t border-border bg-background px-4 py-4 lg:hidden">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl px-3 py-2 font-medium hover:bg-accent"
          >
            Home
          </Link>
          <Link
            to="/games"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 rounded-xl px-3 py-2 font-medium text-primary hover:bg-accent"
          >
            <Gamepad2 className="h-4 w-4" /> Brain Games
          </Link>
          <Link
            to="/guides"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 rounded-xl px-3 py-2 font-medium hover:bg-accent"
          >
            <BookOpen className="h-4 w-4 text-primary" /> Guides
          </Link>
          <Link
            to="/embed"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 rounded-xl px-3 py-2 font-medium hover:bg-accent"
          >
            <Code2 className="h-4 w-4 text-primary" /> Embed
          </Link>
          <Link
            to="/scientific-calculator"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 rounded-xl px-3 py-2 font-medium text-primary hover:bg-accent"
          >
            <FlaskConical className="h-4 w-4" /> Scientific Calc
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="block rounded-xl px-3 py-2 font-medium hover:bg-accent"
          >
            About
          </Link>

          <div className="border-t border-border pt-2">
            <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Categories
            </p>
            <div className="mt-1 grid grid-cols-2 gap-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  to="/category/$slug"
                  params={{ slug: slugifyCategory(cat) }}
                  onClick={() => setMobileOpen(false)}
                  className="truncate rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
