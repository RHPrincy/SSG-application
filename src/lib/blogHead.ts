// Builds the static <head> served to crawlers that do not run JavaScript.
export const SITE_URL = "https://www.mak.agency";

export interface PageHead {
  path: string;
  title: string;
  ogTitle: string;
  description: string;
  type: "article" | "website";
  image?: string;
  imageAlt?: string;
  publishedTime?: string;
  section?: string;
}

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const blogImageUrl = (imageKey: string) => `${SITE_URL}/og/blog-${imageKey}.jpg`;

export function articleHead(post: {
  slug: string; title: string; description: string; category: string; date: string; imageKey: string; imageAlt: string;
}): PageHead {
  return {
    path: `/blog/${post.slug}`,
    title: `${post.title} | Mak.Agency`,
    ogTitle: post.title,
    description: post.description,
    type: "article",
    image: blogImageUrl(post.imageKey),
    imageAlt: post.imageAlt,
    publishedTime: post.date,
    section: post.category,
  };
}

/** Returns the site's HTML shell with the head tags of one page. */
export function renderPageHtml(indexHtml: string, head: PageHead): string {
  const url = `${SITE_URL}${head.path}`;
  const tags = [
    `<title>${escapeAttr(head.title)}</title>`,
    `<meta name="description" content="${escapeAttr(head.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${head.type}" />`,
    `<meta property="og:site_name" content="Mak.Agency" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escapeAttr(head.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeAttr(head.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(head.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(head.description)}" />`,
  ];
  if (head.image) {
    tags.push(
      `<meta property="og:image" content="${head.image}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:image" content="${head.image}" />`,
    );
    if (head.imageAlt) tags.push(`<meta property="og:image:alt" content="${escapeAttr(head.imageAlt)}" />`);
  }
  if (head.publishedTime) tags.push(`<meta property="article:published_time" content="${head.publishedTime}" />`);
  if (head.section) tags.push(`<meta property="article:section" content="${escapeAttr(head.section)}" />`);

  const stripped = indexHtml
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
    .replace(/<meta\s+property="(?:og|article):[^"]*"[^>]*>\s*/gi, "")
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, "");
  return stripped.replace(/<\/head>/i, `    ${tags.join("\n    ")}\n  </head>`);
}
