import { Link } from "@tanstack/react-router";
import { Calculator, ShieldCheck, Mail } from "lucide-react";
import { CATEGORY_LIST, CALCULATOR_COUNT } from "@/lib/calculators/registry";
import { BRAND, CONTACT_EMAIL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Calculator className="w-4 h-4 text-white" />
              </span>
              <span className="font-bold text-lg">{BRAND}</span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {CALCULATOR_COUNT}+ fast, accurate, privacy-first online calculators and
              converters. All math runs locally in your browser with zero tracking of
              inputs.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" /> 100% Client-Side Privacy
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Categories</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {CATEGORY_LIST.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link
                    to="/category/$slug"
                    params={{ slug: c.slug }}
                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">More Tools</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {CATEGORY_LIST.slice(6).map((c) => (
                <li key={c.id}>
                  <Link
                    to="/category/$slug"
                    params={{ slug: c.slug }}
                    className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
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
                  to="/games"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Brain Games
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">Tools &amp; Company</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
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
                  to="/about"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  About &amp; Methodology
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
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" /> {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {BRAND}. All calculations run locally in your browser.</p>
          <p>For informational &amp; educational purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
