import { Link } from "@tanstack/react-router";
import { Calculator, ShieldCheck, Mail } from "lucide-react";
import { ALL_CALCULATORS, slugifyCategory } from "@/lib/calculators/registry";
import { CATEGORIES } from "@/lib/calculators/types";
import { openCookiePreferences } from "@/components/CookieConsent";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Calculator className="h-4 w-4" />
              </span>
              <span className="text-lg font-bold text-foreground">CalcHub</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {ALL_CALCULATORS.length}+ fast, accurate, privacy-first online calculators and
              converters. All math runs locally in your browser with zero tracking of inputs.
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-primary">
              <ShieldCheck className="h-4 w-4" /> 100% Client-Side Privacy
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Categories</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat}>
                  <Link
                    to="/category/$slug"
                    params={{ slug: slugifyCategory(cat) }}
                    className="transition-colors hover:text-primary"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">More Tools</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {CATEGORIES.slice(6).map((cat) => (
                <li key={cat}>
                  <Link
                    to="/category/$slug"
                    params={{ slug: slugifyCategory(cat) }}
                    className="transition-colors hover:text-primary"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/guides" className="transition-colors hover:text-primary">
                  Study &amp; Money Guides
                </Link>
              </li>
              <li>
                <Link to="/games" className="transition-colors hover:text-primary">
                  Brain Games
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">Tools &amp; Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  to="/scientific-calculator"
                  className="transition-colors hover:text-primary"
                >
                  Scientific &amp; Graphing Calculator
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-primary">
                  About &amp; Methodology
                </Link>
              </li>
              <li>
                <Link to="/embed" className="transition-colors hover:text-primary">
                  Embed Calculators
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-primary">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition-colors hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-primary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookiePreferences}
                  className="text-left transition-colors hover:text-primary"
                >
                  Cookie Preferences
                </button>
              </li>
              <li>
                <a
                  href="mailto:hadeed.writes4u@gmail.com"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                >
                  <Mail className="h-3.5 w-3.5" /> hadeed.writes4u@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} CalcHub. All calculations run locally in your browser.</p>
          <p>For informational &amp; educational purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
