import { ScrollReveal } from "@/hooks/use-scroll-reveal";
import { Helmet } from "React-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Sparkles,
  XCircle,
  Brain,
  Palette,
  Cog,
  Bot,
  Search,
  CheckCircle2,
  Hotel,
  FileText,
  ShoppingCart,
  Zap,
  Target,
  Layers,
  Rocket,
  PenTool,
  Play,
  Users,
  Building2,
  Mail,
} from "Lucide-react";

const problemItems = [
  "Un site web qui ne convertit pas",
  "Un SEO sans vision globale",
  "Des outils non connectés entre eux",
  "Des tâches répétitives chronophages",
  "Des données sous-exploitées",
];

const approachBlocks = [
  {
    icon: Brain,
    title: "Architecture stratégique",
    desc: "Définition des objectifs business, cartographie du parcours client, structuration des funnels, choix des bons outils.",
  },
  {
    icon: Palette,
    title: "UX / UI & web design",
    desc: "Interfaces claires et orientées conversion, expérience utilisateur fluide, design cohérent avec votre positionnement.",
  },
  {
    icon: Cog,
    title: "Systèmes & automatisation",
    desc: "Workflows automatisés (n8n, CRM, email…), connexion entre vos outils, réduction des tâches manuelles.",
  },
  {
    icon: Bot,
    title: "Intégration de l'intelligence artificielle",
    desc: "Chatbot intelligent, tri et réponse automatisée des emails, assistants internes, exploitation des données (RAG, base de connaissance).",
  },
];

const benefits = [
  "Une machine d'acquisition cohérente",
  "Un parcours utilisateur optimisé",
  "Des processus automatisés",
  "Une base prête à évoluer et scaler",
];

const useCases = [
  {
    icon: Hotel,
    title: "Tourisme / agence de voyage",
    desc: "Site optimisé SEO, chatbot pour réponses clients, automatisation des demandes et réservations.",
  },
  {
    icon: FileText,
    title: "Cabinet / services",
    desc: "Génération de leads qualifiés, tri automatique des demandes, réponses assistées.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    desc: "Tunnel de conversion optimisé, relances automatisées, segmentation clients.",
  },
];

const methodSteps = [
  { icon: Search, num: "01", title: "Audit & diagnostic" },
  { icon: PenTool, num: "02", title: "Architecture & recommandations" },
  { icon: Play, num: "03", title: "Création du MVP" },
  { icon: Rocket, num: "04", title: "Déploiement & optimisation" },
];

const audiences = [
  { icon: Building2, label: "PME et entreprises en croissance" },
  { icon: Mail, label: "Structures avec flux clients (emails, leads, support)" },
  { icon: Layers, label: "Organisations souhaitant automatiser et structurer leur activité" },
];

const ServiceArchitectureDigitale = () => (
  <div className="Min-h-screen bg-background">
    <Navbar />

    <Helmet>
      <title>Architecture digitale & IA : conception de systèmes performants | mak.agency</title>
      <meta name="Description" content="Concevez un système digital intelligent avec Mak.Agency : site web, UX, SEO, automatisation et IA intégrés pour générer des résultats concrets." />
    </Helmet>

    {/* 1. Hero */}
    <section className="Gradient-hero pt-32 pb-20 lg:pb-28 relative overflow-hidden">
      <div className="Absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "Url(\"Data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="Absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="Container relative text-center max-w-4xl mx-auto">
        <div className="Inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light text-sm mb-8 animate-fade-in">
          <Sparkles size={14} />
          Architecture Digitale & Intelligence Artificielle
        </div>
        <h1 className="Text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6 animate-fade-in-up">
          Concevez un système digital{" "}
          <span className="Text-gradient">qui travaille pour vous</span>
        </h1>
        <p className="Text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Nous ne créons pas simplement des sites web. Nous concevons des systèmes digitaux intelligents, pensés pour attirer, convertir et automatiser votre activité.
        </p>
        <p className="Text-base text-blue-light font-medium mb-10 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          👉 Site, UX, SEO, automatisation et intelligence artificielle : tout est connecté dès le départ.
        </p>
        <Button variant="Hero" size="Lg" className="Text-base animate-fade-in-up" style={{ animationDelay: "0.25s" }} asChild>
          <a href="Https://www.mak.agency/audit-ia">
            Demander un audit stratégique <ArrowRight size={18} />
          </a>
        </Button>
      </div>
    </section>

    {/* 2. Le problème */}
    <ScrollReveal>
      <section className="Py-20 bg-secondary">
      <div className="Container max-w-4xl">
        <h2 className="Text-2xl md:text-3xl font-bold text-foreground text-center mb-12 leading-snug">
          Aujourd'hui, la plupart des entreprises accumulent des outils…{" "}
          <span className="Text-destructive">sans véritable cohérence.</span>
        </h2>
        <div className="Space-y-4 max-w-2xl mx-auto mb-10">
          {problemItems.map((item) => (
            <div key={item} className="Flex items-start gap-3 p-4 rounded-xl bg-card border border-border shadow-card">
              <XCircle size={20} className="Text-destructive mt-0.5 flex-shrink-0" />
              <span className="Text-sm font-medium text-foreground">{item}</span>
            </div>
          ))}
        </div>
        <p className="Text-center text-lg font-bold text-foreground">
          Résultat : du trafic… mais peu de résultats.
        </p>
      </div>
    </section>
      </ScrollReveal>

    {/* 3. Notre approche */}
    <ScrollReveal>
      <section className="Py-20 bg-background">
      <div className="Container max-w-6xl">
        <div className="Text-center mb-14">
          <p className="Text-sm font-semibold text-blue uppercase tracking-wider mb-3">Notre approche</p>
          <h2 className="Text-2xl md:text-3xl lg:text-4xl font-bold text-foreground max-w-4xl mx-auto leading-snug">
            Chez Mak.Agency, nous concevons votre présence digitale comme un{" "}
            <span className="Text-gradient">système complet</span>, et non comme une simple vitrine.
          </h2>
        </div>
        <div className="Grid sm:grid-cols-2 gap-6 mb-14">
          {approachBlocks.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="P-7 rounded-2xl bg-card border border-border shadow-card hover:shadow-card-hover hover:border-blue/20 transition-all duration-300">
              <div className="W-12 h-12 rounded-xl gradient-blue flex items-center justify-center mb-5">
                <Icon size={22} className="Text-primary-foreground" />
              </div>
              <h3 className="Text-lg font-semibold text-foreground mb-2">{title}</h3>
              <p className="Text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        {/* SEO sub-section */}
        <div className="P-7 rounded-2xl bg-navy text-primary-foreground border border-navy-light">
          <div className="Flex items-center gap-3 mb-4">
            <div className="W-12 h-12 rounded-xl bg-blue/20 flex items-center justify-center">
              <Search size={22} className="Text-blue-light" />
            </div>
            <h3 className="Text-lg font-semibold">SEO & acquisition</h3>
          </div>
          <p className="Text-sm text-gray-400 leading-relaxed">
            Structure SEO dès la conception, pages optimisées pour Google, stratégie de contenu long terme pour une croissance organique durable.
          </p>
        </div>
      </div>
    </section>
      </ScrollReveal>

    {/* 4. Ce que vous obtenez */}
    <ScrollReveal>
      <section className="Py-20 bg-secondary">
      <div className="Container max-w-3xl text-center">
        <h2 className="Text-2xl md:text-3xl font-bold text-foreground mb-10">
          👉 Pas un site… mais un <span className="Text-gradient">système qui fonctionne</span>
        </h2>
        <div className="Grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {benefits.map((b) => (
            <div key={b} className="Flex items-center gap-3 p-5 rounded-xl bg-card border border-border shadow-card">
              <CheckCircle2 size={20} className="Text-blue flex-shrink-0" />
              <span className="Text-sm font-medium text-foreground text-left">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    {/* 5. Cas d'usage */}
    <ScrollReveal>
      <section className="Py-20 bg-background">
      <div className="Container max-w-6xl">
        <div className="Text-center mb-14">
          <p className="Text-sm font-semibold text-blue uppercase tracking-wider mb-3">Exemples concrets</p>
          <h2 className="Text-3xl md:text-4xl font-bold text-foreground">Cas d'usage</h2>
        </div>
        <div className="Grid sm:grid-cols-3 gap-6">
          {useCases.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="P-7 rounded-2xl bg-card border border-border shadow-card hover:shadow-card-hover transition-all duration-300">
              <div className="W-12 h-12 rounded-xl gradient-blue flex items-center justify-center mb-5">
                <Icon size={22} className="Text-primary-foreground" />
              </div>
              <h3 className="Text-lg font-semibold text-foreground mb-2">{title}</h3>
              <p className="Text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    {/* 6. Pourquoi c'est différent */}
    <ScrollReveal>
      <section className="Py-20 gradient-hero">
      <div className="Container max-w-5xl">
        <div className="Text-center mb-14">
          <p className="Text-sm font-semibold text-blue-light uppercase tracking-wider mb-3">La différence</p>
          <h2 className="Text-3xl md:text-4xl font-bold text-primary-foreground">Pourquoi c'est différent</h2>
        </div>
        <div className="Grid md:grid-cols-2 gap-6">
          <div className="P-7 rounded-2xl bg-navy-light/50 border border-navy-light">
            <p className="Text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">La plupart des agences livrent</p>
            <ul className="Space-y-3">
              {["Un site", "Un design", "Parfois du SEO"].map((t) => (
                <li key={t} className="Flex items-center gap-3 text-sm text-gray-400">
                  <XCircle size={16} className="Text-destructive flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="P-7 rounded-2xl bg-blue/10 border border-blue/20">
            <p className="Text-sm font-semibold text-blue-light uppercase tracking-wider mb-4">Nous livrons</p>
            <ul className="Space-y-3">
              {[
                "Un système complet, intelligent et connecté",
                "Intégration IA dès le départ",
                "Automatisation des tâches",
                "Amélioration de la performance globale",
              ].map((t) => (
                <li key={t} className="Flex items-center gap-3 text-sm text-primary-foreground">
                  <CheckCircle2 size={16} className="Text-blue-light flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
      </ScrollReveal>

    {/* 7. Notre méthode */}
    <ScrollReveal>
      <section className="Py-20 bg-secondary">
      <div className="Container max-w-5xl">
        <div className="Text-center mb-14">
          <p className="Text-sm font-semibold text-blue uppercase tracking-wider mb-3">Processus</p>
          <h2 className="Text-3xl md:text-4xl font-bold text-foreground">Notre méthode</h2>
        </div>
        <div className="Grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {methodSteps.map(({ icon: Icon, num, title }) => (
            <div key={num} className="Relative p-6 rounded-2xl bg-card border border-border shadow-card text-center hover:shadow-card-hover transition-all duration-300">
              <span className="Text-4xl font-extrabold text-blue/15 absolute top-4 right-4">{num}</span>
              <div className="W-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mx-auto mb-4">
                <Icon size={22} className="Text-blue" />
              </div>
              <h3 className="Text-base font-semibold text-foreground">{title}</h3>
            </div>
          ))}
        </div>
        <p className="Text-center text-base font-medium text-blue">
          👉 Une approche progressive, orientée résultats
        </p>
      </div>
    </section>
      </ScrollReveal>

    {/* 8. Pour qui ? */}
    <ScrollReveal>
      <section className="Py-20 bg-background">
      <div className="Container max-w-3xl">
        <div className="Text-center mb-12">
          <p className="Text-sm font-semibold text-blue uppercase tracking-wider mb-3">Audience</p>
          <h2 className="Text-3xl md:text-4xl font-bold text-foreground">Pour qui ?</h2>
        </div>
        <div className="Space-y-4">
          {audiences.map(({ icon: Icon, label }) => (
            <div key={label} className="Flex items-center gap-4 p-5 rounded-xl bg-card border border-border shadow-card">
              <div className="Flex-shrink-0 w-10 h-10 rounded-lg bg-blue/10 flex items-center justify-center">
                <Icon size={20} className="Text-blue" />
              </div>
              <span className="Text-sm font-medium text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    {/* 9. CTA final */}
    <ScrollReveal>
      <section className="Py-20 gradient-hero relative overflow-hidden">
      <div className="Absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/8 blur-[100px]" />
      <div className="Container relative text-center max-w-3xl">
        <h2 className="Text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Et si votre site devenait un véritable <span className="Text-gradient">levier de croissance</span> ?
        </h2>
        <p className="Text-lg text-gray-400 mb-10">
          Nous analysons votre situation et vous proposons une architecture adaptée à vos objectifs.
        </p>
        <Button variant="Hero" size="Lg" className="Text-base" asChild>
          <a href="Https://www.mak.agency/audit-ia">
            Demander un audit stratégique <ArrowRight size={18} />
          </a>
        </Button>
      </div>
    </section>
      </ScrollReveal>

    <Footer />
  </div>
);

export default ServiceArchitectureDigitale;
