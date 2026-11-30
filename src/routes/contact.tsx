import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — CalcHub" },
      {
        name: "description",
        content:
          "Contact CalcHub to report a calculation bug, request a new calculator or guide, or ask a question about formulas and methodology.",
      },
      {
        property: "og:description",
        content:
          "Contact CalcHub to report a calculation bug, request a new calculator or guide, or ask a question about formulas and methodology.",
      },
      { name: "twitter:title", content: "Contact — CalcHub" },
      {
        name: "twitter:description",
        content:
          "Contact CalcHub to report a calculation bug, request a new calculator or guide, or ask a question about formulas and methodology.",
      },
      { property: "og:title", content: "Contact — CalcHub" },
      { property: "og:url", content: `${SITE}/contact` },
    ],
    links: [{ rel: "canonical", href: `${SITE}/contact` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE },
            { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE}/contact` },
          ],
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Calculation error / bug report");
  const [pageUrl, setPageUrl] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }
    setError(null);
    const subject = encodeURIComponent(`[CalcHub] ${topic}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nReply-to: ${email.trim()}\nPage/Calculator: ${pageUrl.trim() || "General"}\n\n${message.trim()}`,
    );
    setPrepared(true);
    window.location.href = `mailto:hadeed.writes4u@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-foreground">Contact</span>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Contact CalcHub</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Spotted a formula bug, an outdated tax bracket, or a missing calculator? Send a note
          using the form below or email directly. Messages are reviewed by the site maintainer
          and answered within 2 business days.
        </p>

        <div className="mt-6 rounded-lg border border-border bg-card p-5 text-sm">
          <div className="font-medium text-foreground">Direct email</div>
          <p className="mt-1 text-muted-foreground">
            <a
              href="mailto:hadeed.writes4u@gmail.com"
              className="font-medium text-foreground underline underline-offset-2"
            >
              hadeed.writes4u@gmail.com
            </a>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Maintained by Hadeed Ahmed Awan · Karachi, Pakistan · For bug reports, please
            include the calculator URL and the input numbers you used.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
          <h2 className="text-base font-semibold text-foreground">Send a message</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                Your email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="contact-topic" className="text-sm font-medium text-foreground">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="Calculation error / bug report">Calculation error / bug report</option>
                <option value="New calculator suggestion">New calculator suggestion</option>
                <option value="Guide or citation feedback">Guide or citation feedback</option>
                <option value="Privacy or policy inquiry">Privacy or policy inquiry</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="contact-url" className="text-sm font-medium text-foreground">
                Calculator or page (optional)
              </label>
              <input
                id="contact-url"
                type="text"
                value={pageUrl}
                onChange={(e) => setPageUrl(e.target.value)}
                placeholder="/c/mortgage"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe the issue, inputs used, or calculator idea…"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {error && (
            <div className="rounded-md border border-destructive/40 bg-destructive/5 p-3 text-xs text-destructive">
              {error}
            </div>
          )}

          {prepared && (
            <div className="rounded-md border border-border bg-secondary/40 p-3 text-xs text-foreground">
              Your email draft has been opened. If your mail app didn&apos;t launch automatically,
              send your note to{" "}
              <a href="mailto:hadeed.writes4u@gmail.com" className="underline underline-offset-2">
                hadeed.writes4u@gmail.com
              </a>
              .
            </div>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Open email draft
          </button>
        </form>
      </div>
    </main>
  );
}
