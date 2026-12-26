import type { Calculator, CalculatorContent } from "./types";
import { financial } from "./financial";
import { health } from "./health";
import { converters } from "./converters";
import { everyday } from "./everyday";
import { mathCalcs } from "./math";
import { misc } from "./misc";
import { engineering } from "./engineering";
import { healthAdditions } from "./health-additions";
import { mathAdditions } from "./math-additions";
import { everydayAdditions } from "./everyday-additions";
import { miscAdditions } from "./misc-additions";
import { nicheAdditions } from "./niche-additions";
import { CONTENT } from "./content";
import { ENRICHMENTS } from "./enrichments";

const RAW: Calculator[] = [
  ...financial,
  ...health,
  ...converters,
  ...everyday,
  ...mathCalcs,
  ...misc,
  ...engineering,
  ...healthAdditions,
  ...mathAdditions,
  ...everydayAdditions,
  ...miscAdditions,
  ...nicheAdditions,
];

function mergeContent(slug: string, base?: CalculatorContent): CalculatorContent | undefined {
  const rich = ENRICHMENTS[slug];
  if (!base && !rich) return undefined;
  if (!rich) return base;
  const merged: CalculatorContent = {
    howItWorks: [...(base?.howItWorks ?? []), ...(rich.extraHowItWorks ?? [])],
    formula: rich.formula ?? base?.formula,
    example: base?.example,
    faqs: [...(base?.faqs ?? []), ...(rich.extraFaqs ?? [])],
    sources: rich.sources ?? base?.sources,
    lastReviewed: rich.lastReviewed ?? base?.lastReviewed,
    relatedGuide: base?.relatedGuide ?? rich.relatedGuide,
  };
  return merged;
}

export const ALL_CALCULATORS: Calculator[] = RAW.map((c) => {
  const base = CONTENT[c.slug] ?? c.content;
  const content = mergeContent(c.slug, base);
  return content ? { ...c, content } : c;
});

export const ROUNDED_COUNT = Math.floor(ALL_CALCULATORS.length / 10) * 10;

export const CALC_BY_SLUG: Record<string, Calculator> = Object.fromEntries(
  ALL_CALCULATORS.map((c) => [c.slug, c]),
);

export function calcsByCategory(): Record<string, Calculator[]> {
  const out: Record<string, Calculator[]> = {};
  for (const c of ALL_CALCULATORS) (out[c.category] ??= []).push(c);
  return out;
}

export function slugifyCategory(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const CATEGORY_SLUGS: Record<string, string> = Object.fromEntries(
  [...new Set(ALL_CALCULATORS.map((c) => c.category))].map((cat) => [slugifyCategory(cat), cat]),
);
