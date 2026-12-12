import { useState, useRef, useEffect } from "react";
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
import { ALL_CALCULATORS, CATEGORY_LIST, type CalculatorDef } from "@/lib/calculators/registry";
import { BRAND } from "@/lib/site";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const catRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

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

  const matches =
    query.trim().length > 1
      ? ALL_CALCULATORS.filter((c) => {
          const q = query.toLowerCase();
          return (
            c.title.toLowerCase().includes(q) ||
            c.shortDesc.toLowerCase().includes(q) ||
            c.keywords.some((k) => k.toLowerCase().includes(q))
          );
        }).slice(0, 7)
      : [];

  const goCalc = (c: CalculatorDef) => {
    setQuery("");
    setSearchOpen(false);
    setMobileOpen(false);
    navigate({ to: "/c/$slug", params: { slug: c.slug } });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm shadow-emerald-500/20">
            <Calculator className="w-5 h-5 text-white" />
          </span>
          <span className="font-bold text-lg tracking-tight">
            {BRAND.slice(0, 4)}
            <span className="text-emerald-600 dark:text-emerald-400">{BRAND.slice(4)}</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <Link
            to="/"
            className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
          >
            Home
          </Link>

          <div className="relative" ref={catRef}>
            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
            >
              Calculators
              <ChevronDown
                className={`w-4 h-4 transition-transform ${catOpen ? "rotate-180" : ""}`}
              />
            </button>
            {catOpen && (
              <div className="absolute left-0 top-full mt-2 w-[540px] p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl grid grid-cols-2 gap-1.5 z-50">
                {CATEGORY_LIST.map((cat) => (
                  <Link
                    key={cat.id}
                    to="/category/$slug"
                    params={{ slug: cat.slug }}
                    onClick={() => setCatOpen(false)}
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors"
                  >
                    <span className="text-base leading-none">{cat.icon}</span>
                    <div className="min-w-0">
                      <p className="font-semibold text-xs text-slate-900 dark:text-white truncate">
                        {cat.label}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {cat.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/games"
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
          >
            <Gamepad2 className="w-4 h-4 text-emerald-500" />
            Brain Games
          </Link>

          <Link
            to="/guides"
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 text-emerald-500" />
            Guides
          </Link>

          <Link
            to="/embed"
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
          >
            <Code2 className="w-4 h-4 text-emerald-500" />
            Embed
          </Link>

          <Link
            to="/scientific-calculator"
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
          >
            <FlaskConical className="w-4 h-4 text-emerald-500" />
            Scientific Calc
          </Link>

          <Link
            to="/about"
            className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
          >
            About
          </Link>
        </nav>

        <div className="flex items-center gap-2 flex-1 lg:flex-initial justify-end">
          <div className="relative w-full max-w-xs" ref={searchRef}>
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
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
              className="w-full pl-9 pr-3 py-1.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
            {searchOpen && matches.length > 0 && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-50">
                {matches.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => goCalc(c)}
                    className="w-full text-left px-4 py-2.5 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border-b last:border-b-0 border-slate-100 dark:border-slate-800 transition-colors"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {c.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {c.shortDesc}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleDark}
            aria-label="Toggle theme"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-xl font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            Home
          </Link>
          <Link
            to="/games"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-emerald-600 dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <Gamepad2 className="w-4 h-4" /> Brain Games
          </Link>
          <Link
            to="/guides"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <BookOpen className="w-4 h-4 text-emerald-500" /> Guides
          </Link>
          <Link
            to="/embed"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <Code2 className="w-4 h-4 text-emerald-500" /> Embed
          </Link>
          <Link
            to="/scientific-calculator"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-emerald-600 dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <FlaskConical className="w-4 h-4" /> Scientific Calc
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-xl font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            About
          </Link>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Categories
            </p>
            <div className="grid grid-cols-2 gap-1 mt-1">
              {CATEGORY_LIST.map((cat) => (
                <Link
                  key={cat.id}
                  to="/category/$slug"
                  params={{ slug: cat.slug }}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 truncate"
                >
                  {cat.icon} {cat.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
