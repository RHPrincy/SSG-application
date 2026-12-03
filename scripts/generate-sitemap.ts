import { writeFileSync } from "fs";
import { resolve } from "path";
import { blogPosts } from "../src/data/blogPosts";

const BASE_URL = "https://www.mak.agency";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const entries: SitemapEntry[] = [
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
  ...blogPosts.map((post): SitemapEntry => ({ path: `/blog/${post.slug}`, changefreq: "monthly", priority: "0.7" })),
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/services/architecture-digitale-ia", changefreq: "monthly", priority: "0.8" },
  { path: "/services/automatisation-processus", changefreq: "monthly", priority: "0.8" },
  { path: "/services/agents-ia", changefreq: "monthly", priority: "0.8" },
  { path: "/services/base-connaissance-ia", changefreq: "monthly", priority: "0.8" },
  { path: "/services/mvp-ia", changefreq: "monthly", priority: "0.8" },
  { path: "/services/integrations", changefreq: "monthly", priority: "0.8" },
  { path: "/services/audit-ia", changefreq: "monthly", priority: "0.8" },
  { path: "/services/audit-ia/exemple-pme", changefreq: "monthly", priority: "0.7" },
  { path: "/cas-usage", changefreq: "monthly", priority: "0.8" },
  { path: "/onboardia", changefreq: "monthly", priority: "0.7" },
  { path: "/audit-ia", changefreq: "weekly", priority: "0.9" },
  { path: "/support-ia-1", changefreq: "monthly", priority: "0.7" },
  { path: "/assistant-ia", changefreq: "monthly", priority: "0.7" },
  { path: "/calcul-roi", changefreq: "monthly", priority: "0.7" },
  { path: "/generateur-fiche-poste", changefreq: "monthly", priority: "0.7" },
  { path: "/evaluateur-cv", changefreq: "monthly", priority: "0.7" },
  { path: "/analyseur-cv", changefreq: "monthly", priority: "0.7" },
  { path: "/generateur-questions-entretien", changefreq: "monthly", priority: "0.7" },
  { path: "/compte-rendu-entretien", changefreq: "monthly", priority: "0.7" },
  { path: "/assistant-ia-juridique", changefreq: "monthly", priority: "0.7" },
  { path: "/unsubscribe", changefreq: "yearly", priority: "0.3" },
  { path: "/mentions-legales", changefreq: "yearly", priority: "0.5" },
  { path: "/politique-confidentialite", changefreq: "yearly", priority: "0.5" },
  { path: "/cgv", changefreq: "yearly", priority: "0.5" },
  { path: "/cgu", changefreq: "yearly", priority: "0.5" },
  { path: "/cgv", changefreq: "yearly", priority: "0.5" },
  { path: "/cgu", changefreq: "yearly", priority: "0.5" },
];

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);
