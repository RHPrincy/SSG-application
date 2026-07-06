import { Helmet } from "react-helmet-async";

export type BreadcrumbItem = {
  name: string;
  /** Path relative to site root, e.g. "/services" (omit for the current page if you prefer). */
  path: string;
};

interface SeoBreadcrumbsProps {
  items: BreadcrumbItem[];
  siteUrl?: string;
}

/**
 * Emits a schema.org BreadcrumbList JSON-LD block for SEO rich results.
 * Purely a metadata component — renders no visible UI.
 */
const SeoBreadcrumbs = ({ items, siteUrl = "https://www.mak.agency" }: SeoBreadcrumbsProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};

export default SeoBreadcrumbs;
