import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { blogPosts } from "./src/data/blogPosts";
import { articleHead, renderPageHtml, type PageHead } from "./src/lib/blogHead";

// Writes one HTML file per blog page at build time so crawlers that do not run
// JavaScript (LinkedIn, Facebook, WhatsApp, Slack) read each article's own tags.
function blogStaticHead(): Plugin {
  let outDir = "dist";
  return {
    name: "blog-static-head",
    apply: "build",
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir); },
    closeBundle() {
      const indexHtml = readFileSync(path.join(outDir, "index.html"), "utf8");
      const blogHome: PageHead = {
        path: "/blog",
        title: "Blog IA & Automatisation pour PME | Mak.Agency Madagascar",
        ogTitle: "Blog IA & Automatisation pour PME | Mak.Agency",
        description: "Audit IA, automatisation et agents métier : des conseils concrets pour les PME.",
        type: "website",
      };
      for (const head of [blogHome, ...blogPosts.map(articleHead)]) {
        const html = renderPageHtml(indexHtml, head);
        const base = path.join(outDir, head.path);
        mkdirSync(base, { recursive: true });
        writeFileSync(path.join(base, "index.html"), html);
        writeFileSync(`${base}.html`, html);
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger(), blogStaticHead()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
