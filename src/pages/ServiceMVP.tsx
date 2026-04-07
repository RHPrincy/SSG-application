import { ScrollReveal } from "@/hooks/use-scroll-reveal";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Sparkles, XCircle, CheckCircle2,
  Rocket, Lightbulb, Code2, TestTube, Gauge,
  Search, PenTool, Play, Building2, Layers, Users,
  ShoppingCart, FileText, Bot,
} from "lucide-react";

const problemItems = [
  "une idée d'outil IA mais pas de ressources techniques en interne",
  "des mois de développement avant d'avoir un premier retour utilisateur",
  "un budget R&D limité pour valider un concept",
  "une incertitude sur la faisabilité technique",
  "un time-to-market trop long face à la concurrence",
];

const approachBlocks = [
  { icon: Lightbulb, title: "Cadrage du concept", desc: "Analyse de la valeur, définition du périmètre MVP, choix des technologies et estimation du budget et du planning." },
  { icon: Code2, title: "Développement rapide", desc: "Sprints courts avec livrables visibles, stack moderne et scalable, intégration IA dès le premier sprint." },
  { icon: TestTube, title: "Tests & validation", desc: "Tests utilisateurs réels, métriques d'usage, itérations rapides basées sur les retours terrain." },
  { icon: Gauge, title: "Optimisation & scaling", desc: "Amélioration des performances, préparation à la mise en production, documentation technique complète." },
];

const benefits = [
  "un prototype fonctionnel en quelques semaines",
  "une validation terrain avant d'investir massivement",
  "un socle technique solide et scalable",
  "une réduction drastique du time-to-market",
];

const useCases = [
  { icon: Bot, title: "Outil IA interne", desc: "Prototype d'assistant intelligent pour automatiser un processus métier spécifique à votre entreprise." },
  { icon: ShoppingCart, title: "Plateforme SaaS", desc: "MVP d'une application web avec IA intégrée, prête à être testée par vos premiers utilisateurs." },
  { icon: FileText, title: "Proof of Concept", desc: "Démonstration technique pour convaincre vos investisseurs ou votre direction de la faisabilité d'un projet IA." },
];

const methodSteps = [
  { icon: Search, num: "01", title: "Discovery & cadrage" },
  { icon: PenTool, num: "02", title: "Design & architecture" },
  { icon: Play, num: "03", title: "Développement itératif" },
  { icon: Rocket, num: "04", title: "Lancement & itération" },
];

const audiences = [
  { icon: Building2, label: "Startups et porteurs de projets IA" },
  { icon: Users, label: "PME souhaitant valider un cas d'usage IA rapidement" },
  { icon: Layers, label: "Directions innovation en quête de POC rapides" },
];

const ServiceMVP = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <Helmet>
      <title>Prototypes & MVP IA rapides | mak.agency</title>
      <meta name="description" content="Passez de l'idée au prototype fonctionnel en quelques semaines. MVP IA, POC, validation terrain – développement rapide et scalable." />
    </Helmet>

    <section className="gradient-hero pt-32 pb-20 lg:pb-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="container relative text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light text-sm mb-8 animate-fade-in">
          <Sparkles size={14} /> Prototypes & MVP IA
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6 animate-fade-in-up">
          De l'idée au prototype{" "}
          <span className="text-gradient">en quelques semaines</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Validez votre concept IA rapidement avec un MVP fonctionnel, testable et scalable.
        </p>
        <p className="text-base text-blue-light font-medium mb-10 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          👉 Pas de mois de développement : des résultats concrets, vite.
        </p>
        <Button variant="hero" size="lg" className="text-base animate-fade-in-up" style={{ animationDelay: "0.25s" }} asChild>
          <a href="https://www.mak.agency/audit-ia">Demander un audit gratuit <ArrowRight size={18} /></a>
        </Button>
      </div>
    </section>

    <ScrollReveal>
      <section className="py-20 bg-secondary">
      <div className="container max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12 leading-snug">
          Vous avez une idée IA mais{" "}
          <span className="text-destructive">pas de moyen de la concrétiser rapidement.</span>
        </h2>
        <div className="space-y-4 max-w-2xl mx-auto">
          {problemItems.map((item) => (
            <div key={item} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border shadow-card">
              <XCircle size={20} className="text-destructive mt-0.5 flex-shrink-0" />
              <span className="text-sm font-medium text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    <ScrollReveal>
      <section className="py-20 bg-background">
      <div className="container max-w-6xl">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Notre approche</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground max-w-4xl mx-auto leading-snug">
            Un développement <span className="text-gradient">agile et orienté résultats</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {approachBlocks.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-7 rounded-2xl bg-card border border-border shadow-card hover:shadow-card-hover hover:border-blue/20 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mb-5">
                <Icon size={22} className="text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    <ScrollReveal>
      <section className="py-20 bg-secondary">
      <div className="container max-w-3xl text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-10">
          Ce que vous <span className="text-gradient">gagnez concrètement</span>
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {benefits.map((b) => (
            <div key={b} className="flex items-center gap-3 p-5 rounded-xl bg-card border border-border shadow-card">
              <CheckCircle2 size={20} className="text-blue flex-shrink-0" />
              <span className="text-sm font-medium text-foreground text-left">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    <ScrollReveal>
      <section className="py-20 bg-background">
      <div className="container max-w-6xl">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Exemples concrets</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Cas d'usage</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {useCases.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-7 rounded-2xl bg-card border border-border shadow-card hover:shadow-card-hover transition-all duration-300">
              <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mb-5">
                <Icon size={22} className="text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    <ScrollReveal>
      <section className="py-20 bg-secondary">
      <div className="container max-w-5xl">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Processus</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Notre méthode</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {methodSteps.map(({ icon: Icon, num, title }) => (
            <div key={num} className="relative p-6 rounded-2xl bg-card border border-border shadow-card text-center hover:shadow-card-hover transition-all duration-300">
              <span className="text-4xl font-extrabold text-blue/15 absolute top-4 right-4">{num}</span>
              <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mx-auto mb-4">
                <Icon size={22} className="text-blue" />
              </div>
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    <ScrollReveal>
      <section className="py-20 bg-background">
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Audience</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Pour qui ?</h2>
        </div>
        <div className="space-y-4">
          {audiences.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border shadow-card">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue/10 flex items-center justify-center">
                <Icon size={20} className="text-blue" />
              </div>
              <span className="text-sm font-medium text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
      </ScrollReveal>

    <ScrollReveal>
      <section className="py-20 gradient-hero relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/8 blur-[100px]" />
      <div className="container relative text-center max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Prêt à <span className="text-gradient">concrétiser votre idée</span> ?
        </h2>
        <p className="text-lg text-gray-400 mb-10">Parlons de votre projet et lançons votre MVP en quelques semaines.</p>
        <Button variant="hero" size="lg" className="text-base" asChild>
          <a href="https://www.mak.agency/audit-ia">Demander un audit gratuit <ArrowRight size={18} /></a>
        </Button>
      </div>
    </section>
      </ScrollReveal>

    <Footer />
  </div>
);

export default ServiceMVP;
