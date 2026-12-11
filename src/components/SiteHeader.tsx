import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import {
  Calculator,
  Search,
  Menu,
  X,
  ChevronDown,
  Gamepad2,
  BookOpen,
  Code2,
  FlaskConical,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { CATEGORIES, allCalculators } from '@/data/calculators';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const searchResults =
    searchQuery.trim().length > 1
      ? allCalculators
          .filter(
            (c) =>
              c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              c.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
              c.keywords.some((k) =>
                k.toLowerCase().includes(searchQuery.toLowerCase())
              )
          )
          .slice(0, 7)
      : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCatDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectCalc = (slug: string) => {
    setSearchQuery('');
    setSearchFocused(false);
    setMobileOpen(false);
    navigate({ to: '/c/$slug', params: { slug } });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Calculator className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
              Calc<span className="text-emerald-600 dark:text-emerald-400">Hub</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className="px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
            >
              Home
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setCatDropdownOpen(!catDropdownOpen)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap"
              >
                Calculators
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${catDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {catDropdownOpen && (
                <div className="absolute left-0 mt-2 w-80 p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl grid grid-cols-1 gap-1 z-50">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to="/category/$cat"
                      params={{ cat: cat.id }}
                      onClick={() => setCatDropdownOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-sm hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                    >
                      <span className="font-medium">{cat.name}</span>
                      <span className="text-xs text-slate-400">
                        {allCalculators.filter((c) => c.category === cat.id).length}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/brain-games"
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

          {/* Search & Actions */}
          <div className="flex items-center gap-2 flex-1 lg:flex-initial justify-end">
            <div className="relative w-full max-w-xs" ref={searchRef}>
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                onFocus={() => setSearchFocused(true)}
                placeholder="Search 158+ tools..."
                aria-label="Search calculators"
                className="w-full pl-9 pr-3 py-1.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500"
              />

              {searchFocused && searchResults.length > 0 && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden z-50">
                  {searchResults.map((calc) => (
                    <button
                      key={calc.slug}
                      type="button"
                      onClick={() => handleSelectCalc(calc.slug)}
                      className="w-full text-left px-4 py-2.5 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 border-b last:border-b-0 border-slate-100 dark:border-slate-800 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {calc.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {calc.shortDesc}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-xl font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            Home
          </Link>
          <Link
            to="/brain-games"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-emerald-600 dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <Gamepad2 className="w-4 h-4" /> Brain Games
          </Link>
          <Link
            to="/guides"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <BookOpen className="w-4 h-4" /> Guides
          </Link>
          <Link
            to="/embed"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <Code2 className="w-4 h-4" /> Embed
          </Link>
          <Link
            to="/scientific-calculator"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl font-medium text-emerald-600 dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <FlaskConical className="w-4 h-4" /> Scientific Calculator
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-xl font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            About
          </Link>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Categories
            </p>
            <div className="grid grid-cols-2 gap-1 mt-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to="/category/$cat"
                  params={{ cat: cat.id }}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
