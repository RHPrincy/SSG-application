import { ScrollReveal } from "@/hooks/use-scroll-reveal";
import { Helmet } from "React-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Sparkles, XCircle, CheckCircle2,
  Cog, Zap, RefreshCw, Mail, ShoppingCart, FileText,
  Search, PenTool, Play, Rocket, Building2, Layers, Users,
} from "Lucide-react";

const problemItems = [
  "Des heures perdues sur des tâches répétitives",
  "Des données ressaisies manuellement entre outils",
  "Des processus métier non documentés ni optimisés",
  "Des erreurs humaines récurrentes",
  "Un manque de visibilité sur les flux internes",
];

const approachBlocks = [
  { icon: Search, title: "Audit des processus", desc: "Identification des tâches répétitives, goulots d'étranglement et opportunités d'automatisation dans vos workflows existants." },
  { icon: Cog, title: "Conception des workflows", desc: "Modélisation de scénarios automatisés avec n8n, Make ou des solutions sur mesure adaptées à votre stack." },
  { icon: Zap, title: "Déploiement & connexion", desc: "Mise en place des automatisations, connexion à vos outils (CRM, email, ERP, Slack…) et tests de bout en bout." },
  { icon: RefreshCw, title: "Monitoring & optimisation", desc: "Surveillance des workflows en production, alertes en cas d'erreur, optimisation continue des performances." },
];

const benefits = [
  "Des heures de travail manuel économisées chaque semaine",
  "Zéro ressaisie de données entre vos outils",
  "Des processus fiables et traçables",
  "Une équipe recentrée sur les tâches à forte valeur ajoutée",
];

const useCases = [
  { icon: Mail, title: "Gestion des emails entrants", desc: "Tri automatique, catégorisation et réponse assistée pour vos emails clients et prospects." },
  { icon: ShoppingCart, title: "E-commerce & commandes", desc: "Synchronisation automatique des commandes, stocks et notifications entre votre boutique et vos outils." },
  { icon: FileText, title: "Onboarding client", desc: "Envoi automatisé de documents, collecte d'informations et suivi des étapes d'intégration." },
];

const methodSteps = [
  { icon: Search, num: "01", title: "Cartographie des processus" },
  { icon: PenTool, num: "02", title: "Design des workflows" },
  { icon: Play, num: "03", title: "Développement & tests" },
  { icon: Rocket, num: "04", title: "Déploiement & suivi" },
];

const audiences = [
  { icon: Building2, label: "PME avec des processus manuels chronophages" },
  { icon: Users, label: "Équipes opérationnelles surchargées" },
  { icon: Layers, label: "Entreprises multi-outils cherchant de la cohérence" },
];

const ServiceAutomatisation = () => (
  <div className="Min-h-screen bg-background">
    <Navbar />
    <Helmet>
      <title>Automatisation de processus par l'IA | mak.agency</title>
      <meta name="Description" content="Automatisez vos tâches répétitives et connectez vos outils avec des workflows intelligents. Gagnez du temps et réduisez les erreurs." />
    </Helmet>

    {/* Hero */}
    <section className="Gradient-hero pt-32 pb-20 lg:pb-28 relative overflow-hidden">
      <div className="Absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "Url(\"Data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="Absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="Container relative text-center max-w-4xl mx-auto">
        <div className="Inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light text-sm mb-8 animate-fade-in">
          <Sparkles size={14} /> Automatisation de processus
        </div>
        <h1 className="Text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6 animate-fade-in-up">
          Libérez votre équipe des{" "}
          <span className="Text-gradient">tâches répétitives</span>
        </h1>
        <p className="Text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Nous concevons des workflows automatisés qui connectent vos outils, éliminent la ressaisie et réduisent les erreurs humaines.
        </p>
        <p className="Text-base text-blue-light font-medium mb-10 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          👉 n8n, Make, API sur mesure : la solution adaptée à votre réalité.
        </p>
        <Button variant="Hero" size="Lg" className="Text-base animate-fade-in-up" style={{ animationDelay: "0.25s" }} asChild>
          <a href="Https://www.mak.agency/audit-ia">Demander un audit gratuit <ArrowRight size={18} /></a>
        </Button>
      </div>
    </section>

    {/* Problème */}
    <ScrollReveal>
      <section className="Py-20 bg-secondary">
      <div className="Container max-w-4xl">
        <h2 className="Text-2xl md:text-3xl font-bold text-foreground text-center mb-12 leading-snug">
          Vos équipes passent trop de temps sur des tâches{" "}
          <span className="Text-destructive">à faible valeur ajoutée.</span>
        </h2>
        <div className="Space-y-4 max-w-2xl mx-auto mb-10">
          {problemItems.map((item) => (
            <div key={item} className="Flex items-start gap-3 p-4 rounded-xl bg-card border border-border shadow-card">
              <XCircle size={20} className="Text-destructive mt-0.5 flex-shrink-0" />
              <span className="Text-sm font-medium text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    {/* Approche */}
    <ScrollReveal>
      <section className="Py-20 bg-background">
      <div className="Container max-w-6xl">
        <div className="Text-center mb-14">
          <p className="Text-sm font-semibold text-blue uppercase tracking-wider mb-3">Notre approche</p>
          <h2 className="Text-2xl md:text-3xl lg:text-4xl font-bold text-foreground max-w-4xl mx-auto leading-snug">
            Des workflows <span className="Text-gradient">sur mesure</span>, connectés à vos outils
          </h2>
        </div>
        <div className="Grid sm:grid-cols-2 gap-6">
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
      </div>
    </section>
      </ScrollReveal>

    {/* Bénéfices */}
    <ScrollReveal>
      <section className="Py-20 bg-secondary">
      <div className="Container max-w-3xl text-center">
        <h2 className="Text-2xl md:text-3xl font-bold text-foreground mb-10">
          Ce que vous <span className="Text-gradient">gagnez concrètement</span>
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

    {/* Cas d'usage */}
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

    {/* Méthode */}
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
      </div>
    </section>
      </ScrollReveal>

    {/* Pour qui */}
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

    {/* CTA */}
    <ScrollReveal>
      <section className="Py-20 gradient-hero relative overflow-hidden">
      <div className="Absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/8 blur-[100px]" />
      <div className="Container relative text-center max-w-3xl">
        <h2 className="Text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Prêt à <span className="Text-gradient">automatiser</span> vos processus ?
        </h2>
        <p className="Text-lg text-gray-400 mb-10">Identifions ensemble les tâches que vous pouvez automatiser dès maintenant.</p>
        <Button variant="Hero" size="Lg" className="Text-base" asChild>
          <a href="Https://www.mak.agency/audit-ia">Demander un audit gratuit <ArrowRight size={18} /></a>
        </Button>
      </div>
    </section>
      </ScrollReveal>

    <Footer />
  </div>
);

export default ServiceAutomatisation;
