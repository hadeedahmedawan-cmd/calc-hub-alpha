import { Link } from "@tanstack/react-router";
import { Calculator } from "lucide-react";
import { ALL_CALCULATORS, CATEGORY_SLUGS } from "@/lib/calculators/registry";
import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  const catEntries = Object.entries(CATEGORY_SLUGS);

  return (
    <footer className="border-t border-border bg-card mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Calculator className="h-4 w-4" />
              </span>
              <span className="font-heading text-lg font-bold">{SITE_NAME}</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {ALL_CALCULATORS.length}+ fast, accurate, privacy-first online calculators and
              converters. All math runs locally in your browser.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Categories</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {catEntries.slice(0, 6).map(([slug, meta]) => (
                <li key={slug}>
                  <Link
                    to="/category/$slug"
                    params={{ slug }}
                    className="hover:text-primary transition-colors"
                  >
                    {meta.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Tools */}
          <div>
            <h3 className="text-sm font-semibold mb-3">More Categories</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {catEntries.slice(6).map(([slug, meta]) => (
                <li key={slug}>
                  <Link
                    to="/category/$slug"
                    params={{ slug }}
                    className="hover:text-primary transition-colors"
                  >
                    {meta.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Explore</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/scientific-calculator"
                  className="hover:text-primary transition-colors"
                >
                  Scientific &amp; Graphing Calculator
                </Link>
              </li>
              <li>
                <Link to="/games" className="hover:text-primary transition-colors">
                  Brain Games
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-primary transition-colors">
                  Guides
                </Link>
              </li>
              <li>
                <Link to="/embed" className="hover:text-primary transition-colors">
                  Embed Calculators
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {SITE_NAME}. Built by Hadeed Ahmed Awan.</p>
          <p>For informational &amp; educational purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
