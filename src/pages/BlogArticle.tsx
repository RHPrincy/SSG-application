import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoBreadcrumbs from "@/components/SeoBreadcrumbs";
import BlogCard from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { articles, formatBlogDate, headingId } from "@/lib/blog";
import { blogImageUrl } from "@/lib/blogHead";

export default function BlogArticle() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    window.scrollTo(0, 0);
    const update = () => {
      const body = document.getElementById("article-content");
      if (!body) return;
      const start = body.getBoundingClientRect().top + window.scrollY;
      const length = Math.max(1, body.offsetHeight - window.innerHeight + 80);
      setProgress(Math.min(100, Math.max(0, ((window.scrollY - start + 80) / length) * 100)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [slug]);
  if (!article) return <div className="min-h-screen bg-background"><Helmet><title>Article introuvable | Mak.Agency</title><meta name="robots" content="noindex" /></Helmet><Navbar /><main className="container py-32"><h1 className="text-3xl font-bold">Article introuvable</h1><Button asChild className="mt-6"><Link to="/blog"><ArrowLeft />Retour au blog</Link></Button></main><Footer /></div>;
  const headings = Array.from(article.content.matchAll(/^## (.+)$/gm), (match) => ({ text: match[1], id: headingId(match[1]) }));
  const url = `https://www.mak.agency/blog/${article.slug}`;
  const shareImage = blogImageUrl(article.imageKey);
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: article.title,
    description: article.description, datePublished: article.date, dateModified: article.date,
    author: { "@type": "Organization", name: "Mak.Agency", url: "https://www.mak.agency" },
    publisher: { "@type": "Organization", name: "Mak.Agency", url: "https://www.mak.agency" },
    mainEntityOfPage: url, image: shareImage, inLanguage: "fr-FR", articleSection: article.category,
  };
  return <div className="min-h-screen bg-background">
    <Helmet>
      <title>{article.title} | Mak.Agency</title>
      <meta name="description" content={article.description} /><link rel="canonical" href={url} />
      <meta property="og:title" content={article.title} /><meta property="og:description" content={article.description} />
      <meta property="og:url" content={url} /><meta property="og:type" content="article" />
      <meta property="article:published_time" content={article.date} /><meta name="twitter:card" content="summary_large_image" />
      <meta property="og:image" content={shareImage} /><meta name="twitter:image" content={shareImage} />
      <meta name="twitter:title" content={article.title} /><meta name="twitter:description" content={article.description} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
    <SeoBreadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Blog", path: "/blog" }, { name: article.title, path: `/blog/${article.slug}` }]} />
    <Navbar />
    <progress className="blog-reading-progress fixed left-0 top-16 z-40 h-1 w-full" aria-label="Progression de lecture" max={100} value={progress} />
    <main className="pt-16">
      <header className="container max-w-6xl px-4 pb-10 pt-10 sm:px-8 md:pt-14">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft size={16} />Tous les articles</Link>
        <p className="mb-4 mt-8 text-sm font-semibold text-primary">{article.category}</p>
        <h1 className="max-w-4xl text-3xl font-extrabold leading-tight md:text-5xl">{article.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{article.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground"><span>{article.author}</span><time dateTime={article.date}>{formatBlogDate(article.date)}</time><span className="inline-flex items-center gap-1"><Clock size={15} />{article.readingMinutes} min de lecture</span></div>
        <img src={article.image} alt={article.imageAlt} className="mt-8 aspect-[16/7] w-full rounded-lg object-cover" />
      </header>
      <div className="container grid max-w-6xl gap-10 px-4 pb-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article id="article-content" className="blog-prose prose prose-lg min-w-0 max-w-none text-foreground prose-headings:text-foreground prose-a:text-primary prose-strong:text-foreground prose-th:text-foreground prose-blockquote:border-primary">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
            h2: ({ children }) => <h2 id={headingId(String(children))} className="scroll-mt-24">{children}</h2>,
            table: ({ children }) => <div className="overflow-x-auto"><table>{children}</table></div>,
            a: ({ href, children }) => href?.startsWith("/") ? <Link to={href}>{children}</Link> : <a href={href}>{children}</a>,
          }}>{article.content}</ReactMarkdown>
        </article>
        <aside className="order-first lg:order-last"><nav aria-label="Sommaire de l’article" className="border-l-2 border-border pl-5 lg:sticky lg:top-24"><h2 className="mb-4 text-sm font-bold">Dans cet article</h2><ol className="space-y-3">{headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`} className="text-sm leading-relaxed text-muted-foreground hover:text-primary">{heading.text}</a></li>)}</ol></nav></aside>
      </div>
      <section className="border-y border-border bg-secondary py-12"><div className="container max-w-6xl px-4 sm:px-8"><h2 className="text-2xl font-bold">Passez de l’idée au premier projet concret</h2><p className="mt-3 max-w-2xl text-muted-foreground">Faisons le point sur vos processus, vos données et vos priorités.</p><div className="mt-6 flex flex-wrap gap-3"><Button asChild><a href="https://www.mak.agency/audit-ia">Faire mon Audit IA <ArrowRight /></a></Button><Button variant="outline" asChild><a href="https://www.mak.agency/#contact">Prendre rendez-vous</a></Button></div></div></section>
      <section className="container max-w-6xl px-4 py-14 sm:px-8"><h2 className="mb-7 text-2xl font-bold">Pour aller plus loin</h2><div className="grid gap-6 md:grid-cols-2">{articles.filter((item) => item.slug !== slug).map((item) => <BlogCard key={item.slug} article={item} />)}</div></section>
    </main>
    <Footer />
  </div>;
}