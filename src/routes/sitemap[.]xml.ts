import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { ALL_CALCULATORS, CATEGORY_SLUGS } from "@/lib/calculators/registry";
import { GAMES } from "@/lib/games/registry";
import { SITE } from "@/lib/site";
import { GUIDES } from "@/lib/guides";

const LASTMOD = "2026-12-12";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticPages = [
          "/",
          "/games",
          "/embed",
          "/scientific-calculator",
          "/about",
          "/privacy",
          "/terms",
          "/contact",
          "/guides",
          "/guides/mortgage-vs-rent",
          ...GUIDES.map((g) => `/guides/${g.slug}`),
        ];
        const categoryPages = Object.keys(CATEGORY_SLUGS).map((slug) => `/category/${slug}`);
        const gamePages = GAMES.map((g) => `/games/${g.slug}`);
        const paths = [
          ...staticPages,
          ...categoryPages,
          ...gamePages,
          ...ALL_CALCULATORS.map((c) => `/c/${c.slug}`),
        ];
        const urls = paths.map(
          (p) =>
            `  <url><loc>${SITE}${p}</loc><lastmod>${LASTMOD}</lastmod><changefreq>weekly</changefreq></url>`,
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
