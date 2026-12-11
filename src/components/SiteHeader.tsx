import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Calculator,
  Search,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  Gamepad2,
  BookOpen,
  Code2,
  FlaskConical,
} from "lucide-react";
import { ALL_CALCULATORS, CATEGORY_SLUGS } from "@/lib/calculators/registry";
import { SITE_NAME } from "@/lib/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [dark, setDark] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("calchub-theme");
    const prefersDark =
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(prefersDark);
    document.documentElement.classList.toggle("dark", prefersDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("calchub-theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (catRef.current && !catRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const categories = Object.entries(CATEGORY_SLUGS);

  const results =
    query.trim().length > 1
      ? ALL_CALCULATORS.filter((c) => {
          const q = query.toLowerCase();
          return (
            c.name.toLowerCase().includes(q) ||
            c.shortDesc.toLowerCase().includes(q) ||
            c.keywords.some((k) => k.toLowerCase().includes(q))
          );
        }).slice(0, 7)
      : [];

  const selectCalc = (slug: string) => {
    setQuery("");
    setSearchFocused(false);
    setMenuOpen(false);
    navigate({ to: "/c/$slug", params: { slug } });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Calculator className="h-5 w-5" />
            </span>
            <span className="font-heading text-lg font-bold tracking-tight">
              {SITE_NAME}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors whitespace-nowrap"
            >
              Home
            </Link>

            <div className="relative" ref={catRef}>
              <button
                type="button"
                onClick={() => setCatOpen(!catOpen)}
                className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors whitespace-nowrap"
              >
                Calculators
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${catOpen ? "rotate-180" : ""}`}
                />
              </button>

              {catOpen && (
                <div className="absolute left-0 mt-2 w-72 rounded-2xl border border-border bg-card p-2 shadow-xl z-50">
                  {categories.map(([slug, meta]) => (
                    <Link
                      key={slug}
                      to="/category/$slug"
                      params={{ slug }}
                      onClick={() => setCatOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-sm hover:bg-muted transition-colors"
                    >
                      <span className="font-medium">{meta.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {ALL_CALCULATORS.filter((c) => c.category === meta.id).length}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/games"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors whitespace-nowrap"
            >
              <Gamepad2 className="h-4 w-4 text-primary" />
              Brain Games
            </Link>

            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors whitespace-nowrap"
            >
              <BookOpen className="h-4 w-4 text-primary" />
              Guides
            </Link>

            <Link
              to="/embed"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors whitespace-nowrap"
            >
              <Code2 className="h-4 w-4 text-primary" />
              Embed
            </Link>

            <Link
              to="/scientific-calculator"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors whitespace-nowrap"
            >
              <FlaskConical className="h-4 w-4 text-primary" />
              Scientific Calc
            </Link>

            <Link
              to="/about"
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors whitespace-nowrap"
            >
              About
            </Link>
          </nav>

          {/* Search & Theme */}
          <div className="flex items-center gap-2 flex-1 lg:flex-initial justify-end">
            <div className="relative w-full max-w-xs" ref={searchRef}>
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchFocused(true);
                }}
                onFocus={() => setSearchFocused(true)}
                placeholder={`Search ${ALL_CALCULATORS.length} tools...`}
                aria-label="Search calculators"
                className="w-full pl-9 pr-3 py-1.5 text-sm rounded-xl border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />

              {searchFocused && results.length > 0 && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-border bg-card shadow-xl overflow-hidden z-50">
                  {results.map((calc) => (
                    <button
                      key={calc.slug}
                      type="button"
                      onClick={() => selectCalc(calc.slug)}
                      className="w-full text-left px-4 py-2.5 hover:bg-muted border-b last:border-b-0 border-border transition-colors"
                    >
                      <div className="text-sm font-semibold">{calc.name}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {calc.shortDesc}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-xl border border-border hover:bg-muted transition-colors"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-xl border border-border"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden border-t border-border bg-background px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-muted"
          >
            Home
          </Link>
          <Link
            to="/games"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium hover:bg-muted"
          >
            <Gamepad2 className="h-4 w-4 text-primary" /> Brain Games
          </Link>
          <Link
            to="/guides"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium hover:bg-muted"
          >
            <BookOpen className="h-4 w-4 text-primary" /> Guides
          </Link>
          <Link
            to="/embed"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium hover:bg-muted"
          >
            <Code2 className="h-4 w-4 text-primary" /> Embed
          </Link>
          <Link
            to="/scientific-calculator"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-primary hover:bg-muted"
          >
            <FlaskConical className="h-4 w-4" /> Scientific Calc
          </Link>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-sm font-medium hover:bg-muted"
          >
            About
          </Link>

          <div className="pt-2 border-t border-border">
            <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Categories
            </p>
            <div className="grid grid-cols-2 gap-1 mt-1">
              {categories.map(([slug, meta]) => (
                <Link
                  key={slug}
                  to="/category/$slug"
                  params={{ slug }}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted"
                >
                  {meta.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
