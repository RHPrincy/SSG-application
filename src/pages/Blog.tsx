import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Search, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import SeoBreadcrumbs from "@/components/SeoBreadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { articles } from "@/lib/blog";

const categories = ["Tous les articles", ...new Set(articles.map((article) => article.category))];
export default function Blog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous les articles");
  const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const results = articles.filter((article) => (category === "Tous les articles" || article.category === category)
    && normalize(`${article.title} ${article.description} ${article.content}`).includes(normalize(query.trim())));
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Blog IA & Automatisation pour PME | Mak.Agency Madagascar</title>
        <meta name="description" content="Les conseils de Mak.Agency pour identifier vos opportunités IA, automatiser vos processus et connecter vos outils métier, avec des résultats mesurables." />
        <link rel="canonical" href="https://www.mak.agency/blog" />
        <meta property="og:title" content="Blog IA & Automatisation pour PME | Mak.Agency" />
        <meta property="og:description" content="Audit IA, automatisation et agents métier : des conseils concrets pour les PME." />
        <meta property="og:url" content="https://www.mak.agency/blog" />
        <meta property="og:type" content="website" />
      </Helmet>
      <SeoBreadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Blog", path: "/blog" }]} />
      <Navbar />
      <main className="pt-16">
        <header className="border-b border-border bg-secondary py-12 md:py-16">
          <div className="container max-w-6xl px-4 sm:px-8">
            <p className="mb-5 text-sm font-semibold text-primary">Le journal Mak.Agency</p>
            <h1 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">IA & automatisation pour PME</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">Des méthodes concrètes pour gagner du temps, choisir les bons projets et garder la maîtrise de vos processus.</p>
          </div>
        </header>
        <section aria-label="Articles du blog" className="container max-w-6xl px-4 py-10 sm:px-8 md:py-14">
          <div className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="Catégories">
              {categories.map((value) => <Button key={value} variant={value === category ? "default" : "secondary"} size="sm" aria-pressed={value === category} onClick={() => setCategory(value)}>{value}</Button>)}
            </div>
            <div className="relative w-full xl:w-64 xl:shrink-0">
              <Search size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input aria-label="Rechercher un article" placeholder="Rechercher un article…" value={query} onChange={(event) => setQuery(event.target.value)} className="pl-10" />
            </div>
          </div>
          <p className="mb-5 text-sm text-muted-foreground" role="status">{results.length} article{results.length > 1 ? "s" : ""}</p>
          {results.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{results.map((article) => <BlogCard key={article.slug} article={article} />)}</div>
            : <div className="py-16 text-center"><h2 className="text-xl font-semibold">Aucun article trouvé</h2><p className="mt-2 text-muted-foreground">Essayez une autre recherche ou une autre catégorie.</p><Button variant="outline" className="mt-6" onClick={() => { setQuery(""); setCategory("Tous les articles"); }}>Réinitialiser les filtres</Button></div>}
        </section>
        <section className="border-t border-border bg-secondary py-12">
          <div className="container flex max-w-6xl flex-col items-start gap-6 px-4 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div><h2 className="text-2xl font-bold">Quel premier projet IA pour votre PME ?</h2><p className="mt-2 text-muted-foreground">Identifiez vos priorités avec notre diagnostic.</p></div>
            <Button asChild><a href="https://www.mak.agency/audit-ia">Faire mon Audit IA <ArrowRight size={16} /></a></Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}