import { Link } from '@tanstack/react-router';
import { Calculator } from 'lucide-react';
import { CATEGORIES } from '@/data/calculators';
import { SITE_NAME } from '@/lib/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white">
                {SITE_NAME}
              </span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              158+ fast, accurate, privacy-first online calculators and unit converters.
              Every calculation runs locally in your browser with no sign-up required.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Categories
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to="/category/$cat"
                    params={{ cat: cat.id }}
                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Categories */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              More Tools
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {CATEGORIES.slice(6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to="/category/$cat"
                    params={{ cat: cat.id }}
                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Legal */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  to="/"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/scientific-calculator"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Scientific &amp; Graphing Calculator
                </Link>
              </li>
              <li>
                <Link
                  to="/brain-games"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Brain Games
                </Link>
              </li>
              <li>
                <Link
                  to="/guides"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Study &amp; Money Guides
                </Link>
              </li>
              <li>
                <Link
                  to="/embed"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Embed Calculators
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  About &amp; Methodology
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {SITE_NAME}. Built by Hadeed Ahmed Awan. All calculations run client-side.</p>
          <p>For informational &amp; educational purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
