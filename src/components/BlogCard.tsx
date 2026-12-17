import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";
import { type BlogArticle, formatBlogDate } from "@/lib/blog";

export default function BlogCard({ article }: { article: BlogArticle }) {
  return (
    <Link to={`/blog/${article.slug}`} className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <img src={article.image} alt={article.imageAlt} className="aspect-[3/2] w-full object-cover" loading="lazy" />
      <div className="flex flex-1 flex-col p-6">
        <p className="mb-3 text-xs font-semibold uppercase text-primary">{article.category}</p>
        <h2 className="mb-3 text-xl font-bold leading-snug text-card-foreground group-hover:text-primary">{article.title}</h2>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{article.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <time dateTime={article.date}>{formatBlogDate(article.date)}</time>
          <span className="inline-flex items-center gap-1"><Clock size={13} />{article.readingMinutes} min</span>
        </div>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Lire l’article <ArrowUpRight size={16} /></span>
      </div>
    </Link>
  );
}