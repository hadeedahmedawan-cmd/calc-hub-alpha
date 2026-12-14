import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import type { Calculator, CalculatorContent as CalculatorContentData, ComputeResult } from "@/lib/calculators/types";
import { AdSlot } from "@/components/AdSlot";
import { EmbedModal } from "@/components/EmbedModal";
import { ALL_CALCULATORS, slugifyCategory } from "@/lib/calculators/registry";
import { CATEGORY_DISCLAIMERS } from "@/lib/calculators/disclaimers";
import { toneFor } from "@/lib/calculators/category-colors";

const CALC_MID_SLOT = import.meta.env?.VITE_AD_SLOT_CALC_MID as string | undefined;

function renderResult(r: ComputeResult): ReactNode {
  if (r == null) return null;
  if (typeof r === "string" || typeof r === "number") {
    return <div className="text-2xl font-semibold tabular-nums text-foreground">{r}</div>;
  }
  if (typeof r === "object" && r !== null && "rows" in (r as object)) {
    const obj = r as { rows: [string, string | number][]; note?: string };
    return (
      <div className="space-y-2">
        <dl className="divide-y divide-border rounded-lg border border-border bg-card">
          {obj.rows.map(([k, v], i) => (
            <div key={i} className="flex items-baseline justify-between gap-4 px-4 py-3">
              <dt className="text-sm text-muted-foreground">{k}</dt>
              <dd className="text-right font-semibold tabular-nums text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        {obj.note && <p className="text-xs text-muted-foreground">{obj.note}</p>}
      </div>
    );
  }
  return r as ReactNode;
}

export function CalculatorPage({
  calc,
  embedMode = false,
  embedWidgetId = "",
}: {
  calc: Calculator;
  embedMode?: boolean;
  embedWidgetId?: string;
}) {
  const initial = useMemo(() => {
    const o: Record<string, string> = {};
    for (const f of calc.fields ?? []) o[f.name] = f.default != null ? String(f.default) : "";
    return o;
  }, [calc]);
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [result, setResult] = useState<ReactNode>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!embedMode) return;
    const sendHeight = () => {
      window.parent.postMessage(
        {
          type: "CALCHUB_EMBED_HEIGHT",
          wid: embedWidgetId,
          height: document.documentElement.scrollHeight,
        },
        "*"
      );
    };
    sendHeight();
    const observer = new ResizeObserver(sendHeight);
    observer.observe(document.body);
    window.addEventListener("resize", sendHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sendHeight);
    };
  }, [embedMode, embedWidgetId, result, error]);

  const run = async () => {
    if (!calc.compute) return;
    setError(null);
    setLoading(true);
    try {
      const r = await calc.compute(values);
      setResult(renderResult(r));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={embedMode ? "mx-auto max-w-2xl px-4 py-5" : "mx-auto max-w-2xl px-4 py-10"}>
      {!embedMode && (
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/category/$slug" params={{ slug: slugifyCategory(calc.category) }} className="hover:text-foreground">
            {calc.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{calc.name}</span>
        </nav>
      )}
      <div className="mb-3 h-1 w-10 rounded-full" style={{ backgroundColor: toneFor(calc.category) }} />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className={embedMode ? "text-xl font-bold tracking-tight text-foreground" : "text-3xl font-bold tracking-tight text-foreground"}>
          {calc.name}
        </h1>
        {!embedMode && <EmbedModal slug={calc.slug} title={calc.name} />}
      </div>
      {!embedMode && <p className="mt-2 text-muted-foreground">{calc.description}</p>}

      {calc.custom ? (
        <div className={embedMode ? "mt-5" : "mt-8"}>{calc.custom()}</div>
      ) : (
        <div className={embedMode ? "mt-5 space-y-4" : "mt-8 space-y-4"}>
          {(calc.fields ?? []).map((f) => (
            <div key={f.name} className="space-y-1.5">
              <label className="text-sm font-medium text-foreground" htmlFor={f.name}>
                {f.label}
                {f.unit && <span className="ml-1 text-muted-foreground">({f.unit})</span>}
              </label>
              {f.type === "select" ? (
                <select
                  id={f.name}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select…</option>
                  {(f.options ?? []).map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea
                  id={f.name}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                  placeholder={f.placeholder}
                  rows={4}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              ) : (
                <input
                  id={f.name}
                  type={f.type ?? "number"}
                  step={f.step ?? "any"}
                  min={f.min}
                  max={f.max}
                  value={values[f.name] ?? ""}
                  placeholder={f.placeholder}
                  onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              )}
              {f.help && <p className="text-xs text-muted-foreground">{f.help}</p>}
            </div>
          ))}
          <button
            type="button"
            onClick={run}
            disabled={loading}
            className="mt-2 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {loading ? "Calculating…" : calc.cta ?? "Calculate"}
          </button>
          {error && (
            <div className="mt-4 rounded-md border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
              {error}
            </div>
          )}
          {result != null && (
            <div className="mt-6 rounded-xl border border-border bg-secondary/40 p-5">
              <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Result
              </div>
              {result}
            </div>
          )}
          {CATEGORY_DISCLAIMERS[calc.category] && (
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              {CATEGORY_DISCLAIMERS[calc.category]}
            </p>
          )}
        </div>
      )}

      {!embedMode && (
        <>
          <AdSlot slot={CALC_MID_SLOT} format="auto" minHeight={250} label="Sponsored" className="mt-8" />

          {calc.content && <CalculatorContentSection content={calc.content} />}

          <RelatedCalculators calc={calc} />
        </>
      )}
    </main>
  );
}

function CalculatorContentSection({ content }: { content: CalculatorContentData }) {
  return (
    <section className="mt-10 border-t border-border pt-8 space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-foreground">How this calculator works</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
          {content.howItWorks.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      {content.formula && (
        <div>
          <h3 className="text-base font-semibold text-foreground">Formula</h3>
          <pre className="mt-2 overflow-x-auto rounded-md border border-border bg-card p-4 font-mono text-xs leading-relaxed text-foreground">
            {content.formula}
          </pre>
        </div>
      )}

      {content.example && (
        <div>
          <h3 className="text-base font-semibold text-foreground">Worked example</h3>
          <p className="mt-2 rounded-md border border-border bg-secondary/40 p-4 text-sm leading-relaxed text-foreground">
            {content.example}
          </p>
        </div>
      )}

      {content.faqs && content.faqs.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-foreground">Frequently asked questions</h3>
          <div className="mt-3 divide-y divide-border rounded-lg border border-border bg-card">
            {content.faqs.map((f, i) => (
              <details key={i} className="group px-4 py-3 open:bg-accent/30">
                <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-medium text-foreground list-none">
                  <span>{f.q}</span>
                  <span aria-hidden className="mt-0.5 text-lg text-muted-foreground transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      {content.sources && content.sources.length > 0 && (
        <div>
          <h3 className="text-base font-semibold text-foreground">Methodology &amp; primary sources</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
            {content.sources.map((s, i) => (
              <li key={i}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-2 hover:text-primary"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          {content.lastReviewed && (
            <p className="mt-2 text-xs text-muted-foreground">
              Last reviewed: {content.lastReviewed}
            </p>
          )}
        </div>
      )}

      {content.relatedGuide && (
        <div className="mt-6 rounded-lg border border-border bg-secondary/30 p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Related guide</p>
          <Link
            to={content.relatedGuide.href}
            className="mt-1 block text-sm font-medium text-foreground underline underline-offset-2"
          >
            {content.relatedGuide.title} →
          </Link>
        </div>
      )}
    </section>
  );
}

function RelatedCalculators({ calc }: { calc: Calculator }) {
  const related = useMemo(() => {
    const sameCat = ALL_CALCULATORS.filter((c) => c.category === calc.category);
    if (sameCat.length <= 1) return [];
    const idx = sameCat.findIndex((c) => c.slug === calc.slug);
    const start = idx === -1 ? 0 : idx + 1;
    const rotated = [...sameCat.slice(start), ...sameCat.slice(0, start)];
    return rotated.filter((c) => c.slug !== calc.slug).slice(0, 6);
  }, [calc.slug, calc.category]);
  if (!related.length) return null;
  return (
    <section className="mt-10 border-t border-border pt-8">
      <h2 className="text-lg font-semibold text-foreground">More {calc.category} calculators</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {related.map((c) => (
          <li key={c.slug}>
            <Link
              to="/c/$slug"
              params={{ slug: c.slug }}
              className="block rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
