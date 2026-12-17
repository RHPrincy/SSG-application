import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { blogPosts } from "@/data/blogPosts";
import { articleHead, renderPageHtml } from "@/lib/blogHead";

const indexHtml = readFileSync("index.html", "utf8");
const metas = (html: string, attr: string, key: string) =>
  Array.from(html.matchAll(new RegExp(`<meta\\s+${attr}="${key}"\\s+content="([^"]*)"`, "g")), (m) => m[1]);

describe("balises de partage des articles du blog", () => {
  it.each(blogPosts.map((post) => [post.slug, post] as const))("%s a ses propres balises Open Graph", (_slug, post) => {
    const html = renderPageHtml(indexHtml, articleHead(post));
    const decoded = (value: string) => value.replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    expect(metas(html, "property", "og:title").map(decoded)).toEqual([post.title]);
    expect(metas(html, "property", "og:description").map(decoded)).toEqual([post.description]);
    expect(metas(html, "property", "og:url")).toEqual([`https://www.mak.agency/blog/${post.slug}`]);
    expect(metas(html, "property", "og:type")).toEqual(["article"]);
    expect(metas(html, "property", "og:image")).toEqual([`https://www.mak.agency/og/blog-${post.imageKey}.jpg`]);
    expect(html.match(/<link\s+rel="canonical"[^>]*>/g)).toEqual([`<link rel="canonical" href="https://www.mak.agency/blog/${post.slug}" />`]);
    expect(html).not.toContain("Mak.Agency Madagascar | Automatisation & Agents IA");
  });
});
