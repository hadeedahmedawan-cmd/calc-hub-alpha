import { useState } from "react";
import { Code2, Copy, Check, X } from "lucide-react";

interface EmbedModalProps {
  slug: string;
  title: string;
}

export function EmbedModal({ slug, title }: EmbedModalProps) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [copied, setCopied] = useState<"html" | "wp" | null>(null);

  const calcUrl = `https://calc-hub.xyz/c/${slug}`;
  const safeTitle = title
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const htmlSnippet = `<div class="calchub-embed" data-calchub-tool="${slug}" data-theme="${theme}">
  <p class="calchub-credit">
    Powered by <a href="${calcUrl}" target="_blank" rel="noopener">${safeTitle} — CalcHub</a>
  </p>
</div>
<script async src="https://calc-hub.xyz/embed.js"></script>`;

  const wpShortcode = `[calchub tool="${slug}" theme="${theme}"]`;

  const handleCopy = async (text: string, type: "html" | "wp") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard fallback not needed in modern browsers
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
      >
        <Code2 className="h-3.5 w-3.5" />
        Embed Tool
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h2 className="text-lg font-semibold">Embed {title}</h2>
                <p className="text-xs text-muted-foreground">
                  Free, ad-free, responsive widget for any website, blog, or WordPress post.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="Close embed modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-4 text-sm">
              <span className="font-medium text-muted-foreground">Theme:</span>
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="radio"
                  name="embed-theme"
                  checked={theme === "light"}
                  onChange={() => setTheme("light")}
                />
                Light
              </label>
              <label className="flex cursor-pointer items-center gap-1.5">
                <input
                  type="radio"
                  name="embed-theme"
                  checked={theme === "dark"}
                  onChange={() => setTheme("dark")}
                />
                Dark
              </label>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  HTML Embed Code (Any Website or Blog)
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(htmlSnippet, "html")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  {copied === "html" ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy HTML
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-border bg-muted p-3 text-xs leading-relaxed">
                <code>{htmlSnippet}</code>
              </pre>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  WordPress Shortcode (CalcHub WP Plugin)
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(wpShortcode, "wp")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  {copied === "wp" ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Shortcode
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg border border-border bg-muted p-3 text-xs">
                <code>{wpShortcode}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
