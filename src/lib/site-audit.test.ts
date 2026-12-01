import test from "node:test";
import assert from "node:assert/strict";
import { ALL_CALCULATORS, CALC_BY_SLUG, slugifyCategory } from "../calculators/registry";
import { GUIDES, GUIDE_BY_SLUG, toIsoDate } from "../guides";
import { filterCalculatorsByQuery } from "../../routes/index";

test("retired duplicate and novelty calculators are excluded from registry", () => {
  assert.equal(CALC_BY_SLUG["break-even-point"], undefined);
  assert.equal(CALC_BY_SLUG["love-compat"], undefined);
  assert.equal(CALC_BY_SLUG["numerology"], undefined);
  assert.ok(CALC_BY_SLUG["break-even"]);
});

test("every calculator has content, example, and FAQs", () => {
  for (const c of ALL_CALCULATORS) {
    assert.ok(c.content, `Missing content for ${c.slug}`);
    assert.ok(c.content.howItWorks.length > 0, `Missing howItWorks for ${c.slug}`);
    assert.ok(c.content.example, `Missing example for ${c.slug}`);
    assert.ok((c.content.faqs?.length ?? 0) >= 2, `Too few FAQs for ${c.slug}`);
    if (c.content.relatedGuide) {
      const href = c.content.relatedGuide.href;
      assert.ok(
        href === "/guides/mortgage-vs-rent" || Boolean(GUIDE_BY_SLUG[href.replace("/guides/", "")]),
        `Broken relatedGuide href ${href} on ${c.slug}`,
      );
    }
  }
});

test("YMYL core calculators include formula and primary sources", () => {
  const ymyl = ["mortgage", "income-tax", "bmi", "blood-pressure-category", "pregnancy-weight-gain", "bac"];
  for (const slug of ymyl) {
    const c = CALC_BY_SLUG[slug];
    assert.ok(c?.content?.formula, `Missing formula on ${slug}`);
    assert.ok((c?.content?.sources?.length ?? 0) >= 1, `Missing sources on ${slug}`);
    assert.ok(c?.content?.lastReviewed, `Missing lastReviewed on ${slug}`);
  }
});

test("guides have valid ISO dates and valid related calculator slugs", () => {
  assert.ok(GUIDES.length >= 11);
  assert.equal(toIsoDate("2026-11"), "2026-11-01");
  assert.equal(toIsoDate("2026-11-30"), "2026-11-30");
  for (const g of GUIDES) {
    assert.match(toIsoDate(g.updated), /^\d{4}-\d{2}-\d{2}$/);
    for (const slug of g.related) {
      assert.ok(CALC_BY_SLUG[slug], `Broken related slug "${slug}" in guide "${g.slug}"`);
    }
  }
});

test("search filtering matches query case-insensitively", () => {
  const matches = filterCalculatorsByQuery(ALL_CALCULATORS, "mortgage");
  assert.ok(matches && matches.some((c) => c.slug === "mortgage"));
  assert.equal(filterCalculatorsByQuery(ALL_CALCULATORS, "   "), null);
});

test("slugifyCategory produces clean lowercase slugs", () => {
  assert.equal(slugifyCategory("Health & Fitness"), "health-and-fitness");
  assert.equal(slugifyCategory("Home, DIY & Construction"), "home-diy-and-construction");
});
