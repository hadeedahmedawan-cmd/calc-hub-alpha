import { Link } from "@tanstack/react-router";
import { openCookiePreferences } from "@/components/CookieConsent";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
        <div>&copy; 2026 CalcHub — all calculations and games run in your browser.</div>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/games" className="hover:text-foreground">
            Brain Games
          </Link>
          <Link to="/guides" className="hover:text-foreground">
            Guides
          </Link>
          <Link to="/embed" className="hover:text-foreground">
            Embed Calculators
          </Link>
          <Link to="/about" className="hover:text-foreground">
            About
          </Link>
          <Link to="/privacy" className="hover:text-foreground">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-foreground">
            Terms of Service
          </Link>
          <Link to="/contact" className="hover:text-foreground">
            Contact
          </Link>
          <button
            type="button"
            onClick={openCookiePreferences}
            className="cursor-pointer hover:text-foreground"
          >
            Cookie Preferences
          </button>
        </nav>
      </div>
      <p className="mx-auto mt-4 max-w-6xl px-4 text-center text-[11px] leading-relaxed text-muted-foreground/80 sm:text-left">
        CalcHub provides general estimates for informational and educational purposes only. Results
        are not financial, tax, medical, or legal advice.
      </p>
    </footer>
  );
}
