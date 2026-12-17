import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/hooks/use-scroll-reveal";
import {
  ArrowRight,
  Clock,
  Users,
  AlertTriangle,
  XCircle,
  MessageCircle,
  ListChecks,
  FolderOpen,
  BarChart3,
  Link2,
  Bot,
  Route,
  TrendingUp,
  Briefcase,
  GraduationCap,
  ShoppingCart,
  Building2,
  Check,
  Zap,
  Shield,
  Target,
  Rocket,
} from "lucide-react";
import heroImg from "@/assets/onboardia-hero.jpg";

const problemItems = [
  { icon: Clock, label: "Chronophage", desc: "Des heures perdues à répéter les mêmes explications à chaque arrivée." },
  { icon: Users, label: "Dépendant des managers", desc: "L'intégration repose entièrement sur la disponibilité de vos équipes." },
  { icon: AlertTriangle, label: "Peu structuré", desc: "Pas de parcours clair, chaque onboarding est différent." },
  { icon: XCircle, label: "Source d'erreurs", desc: "Des informations manquantes ou obsolètes transmises aux nouveaux." },
];

const solutionItems = [
  { icon: MessageCircle, title: "Réponses 24/7", desc: "Votre assistant IA répond instantanément à toutes les questions internes." },
  { icon: ListChecks, title: "Guide étape par étape", desc: "Un parcours structuré avec checklist interactive et relances automatiques." },
  { icon: FolderOpen, title: "Documents centralisés", desc: "Tous vos process, guides et ressources accessibles en un seul endroit." },
  { icon: BarChart3, title: "Suivi automatisé", desc: "Tableau de bord en temps réel sur la progression de chaque collaborateur." },
];

const steps = [
  { num: "01", icon: Link2, title: "Connexion", desc: "Connectez vos documents, Drive, Notion, CRM en quelques clics." },
  { num: "02", icon: Bot, title: "Création de l'agent", desc: "L'IA analyse vos process et crée un assistant conversationnel sur mesure." },
  { num: "03", icon: Route, title: "Parcours automatisé", desc: "Checklist, relances et parcours d'onboarding 100% automatisés." },
  { num: "04", icon: TrendingUp, title: "Optimisation continue", desc: "Analyse des données et amélioration permanente de vos process." },
];

const benefits = [
  { value: "50%", label: "De temps gagné sur l'onboarding" },
  { value: "−70%", label: "D'erreurs de transmission" },
  { value: "2×", label: "Plus vite opérationnels" },
  { value: "∞", label: "Processus 100% scalable" },
];

const useCases = [
  { icon: Briefcase, title: "Onboarding RH", desc: "Intégration automatisée des nouveaux collaborateurs." },
  { icon: GraduationCap, title: "Formation interne", desc: "Parcours de formation guidés et personnalisés." },
  { icon: ShoppingCart, title: "Support commercial", desc: "Accès rapide aux argumentaires et process de vente." },
  { icon: Building2, title: "Multi-sites", desc: "Onboarding harmonisé sur tous vos sites et filiales." },
];

const plans = [
  {
    name: "Essentielle",
    color: "bg-emerald-500",
    borderColor: "border-emerald-500/20",
    features: ["Chatbot IA conversationnel", "FAQ intelligente", "Réponses basées sur vos documents", "Interface simple et intuitive"],
  },
  {
    name: "Avancée",
    color: "bg-amber-500",
    borderColor: "border-amber-500/20",
    popular: true,
    features: ["Tout de l'offre Essentielle", "Onboarding structuré", "Parcours guidé avec checklist", "Relances automatiques", "Tableau de bord de suivi"],
  },
  {
    name: "Premium",
    color: "bg-red-500",
    borderColor: "border-red-500/20",
    features: ["Tout de l'offre Avancée", "Agent IA complet", "Automatisation avancée", "Intégrations CRM / ERP", "Support dédié & formation"],
  },
];

const trustItems = [
  { icon: Zap, title: "Expertise IA & automatisation", desc: "Des solutions concrètes issues de notre expérience terrain." },
  { icon: Rocket, title: "Solutions simples et rapides", desc: "Mise en place en quelques jours, pas en mois." },
  { icon: Shield, title: "Adapté aux PME", desc: "Des offres pensées pour les structures de 10 à 500 collaborateurs." },
  { icon: Target, title: "Résultats concrets", desc: "Des KPIs mesurables dès les premières semaines." },
];

const OnboardIA = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* ─── Hero ─── */}
    <section className="gradient-hero pt-32 pb-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue/8 blur-[140px]" />
      <div className="container relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue mb-4 animate-fade-in">
            OnboardIA — par Mak.Agency
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-primary-foreground leading-[1.15] mb-5 animate-fade-in-up">
            Automatisez l'intégration de vos collaborateurs{" "}
            <span className="text-gradient">grâce à l'IA</span>
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed mb-3 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Transformez votre onboarding en système intelligent, rapide et structuré.
          </p>
          <p className="text-base text-gray-400 mb-4 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            Un assistant IA connecté à vos procédures internes qui guide vos nouveaux collaborateurs 24/7.
          </p>
          <p className="text-sm italic text-blue-light mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            "Et si votre onboarding fonctionnait sans dépendre de vos équipes ?"
          </p>
          <Button variant="hero" size="lg" className="text-base animate-fade-in-up" style={{ animationDelay: "0.25s" }} asChild>
            <a href="https://www.mak.agency/audit-ia">
              Demander mon audit IA gratuit <ArrowRight size={18} />
            </a>
          </Button>
        </div>
        <div className="hidden lg:block animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <img
            src={heroImg}
            alt="Assistant IA guidant un collaborateur dans son onboarding"
            width={1024}
            height={768}
            className="rounded-2xl shadow-2xl border border-navy-light"
          />
        </div>
      </div>
    </section>

    {/* ─── Problème ─── */}
    <ScrollReveal>
      <section className="py-20 bg-secondary">
        <div className="container max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            L'onboarding aujourd'hui est{" "}
            <span className="text-gradient">chronophage et inefficace</span>
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            Les nouveaux collaborateurs mettent trop de temps à devenir opérationnels.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {problemItems.map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-card shadow-card border border-border text-center">
                  <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon size={22} className="text-destructive" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Solution ─── */}
    <ScrollReveal>
      <section className="py-20 bg-background">
        <div className="container max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Un assistant onboarding{" "}
            <span className="text-gradient">intelligent</span>
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            Tout ce dont vos nouveaux collaborateurs ont besoin, disponible instantanément.
          </p>
          <div className="grid sm:grid-cols-2 gap-6">
            {solutionItems.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="flex items-start gap-5 p-7 rounded-2xl bg-card shadow-card border border-border text-left hover:shadow-card-hover hover:border-blue/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center shrink-0">
                    <item.icon size={22} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Comment ça marche ─── */}
    <ScrollReveal>
      <section className="py-20 gradient-hero relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-blue/5 blur-[120px]" />
        <div className="container relative max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-gray-400 mb-14 max-w-2xl mx-auto">
            4 étapes pour transformer votre onboarding.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <ScrollReveal key={s.num} delay={i * 0.12}>
                <div className="text-center">
                  <span className="text-5xl font-black text-blue/20 block mb-3">{s.num}</span>
                  <div className="w-14 h-14 rounded-2xl gradient-blue flex items-center justify-center mx-auto mb-4">
                    <s.icon size={24} className="text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Ce que vous gagnez ─── */}
    <ScrollReveal>
      <section className="py-20 bg-secondary">
        <div className="container max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Ce que vous <span className="text-gradient">gagnez</span>
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <ScrollReveal key={b.label} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-card shadow-card border border-border">
                  <span className="text-4xl font-extrabold text-gradient block mb-2">{b.value}</span>
                  <p className="text-sm text-muted-foreground">{b.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Cas d'usage ─── */}
    <ScrollReveal>
      <section className="py-20 bg-background">
        <div className="container max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Cas d'usage
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((uc, i) => (
              <ScrollReveal key={uc.title} delay={i * 0.1}>
                <div className="p-7 rounded-2xl bg-card shadow-card border border-border text-center hover:shadow-card-hover transition-shadow duration-300">
                  <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mx-auto mb-4">
                    <uc.icon size={22} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{uc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{uc.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Nos Offres ─── */}
    <ScrollReveal>
      <section className="py-20 gradient-hero relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-blue/5 blur-[120px]" />
        <div className="container relative max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Nos offres
          </h2>
          <p className="text-gray-400 mb-14 max-w-2xl mx-auto">
            Choisissez la formule adaptée à vos besoins.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <ScrollReveal key={plan.name} delay={i * 0.12}>
                <div
                  className={`relative p-8 rounded-2xl border text-left transition-all duration-300 ${
                    plan.popular
                      ? "bg-card shadow-card-hover border-blue/30 scale-[1.03]"
                      : "bg-navy-light/40 border-navy-light hover:border-blue/20"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold uppercase tracking-wider bg-blue text-primary-foreground px-4 py-1 rounded-full">
                      Populaire
                    </span>
                  )}
                  <div className={`w-3 h-3 rounded-full ${plan.color} mb-5`} />
                  <h3 className={`text-xl font-bold mb-5 ${plan.popular ? "text-foreground" : "text-primary-foreground"}`}>
                    {plan.name}
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className={`flex items-start gap-2 text-sm ${plan.popular ? "text-muted-foreground" : "text-gray-400"}`}>
                        <Check size={16} className="text-blue shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.popular ? "default" : "hero-outline"}
                    size="lg"
                    className="w-full text-sm"
                    asChild
                  >
                    <a href="https://www.mak.agency/audit-ia">
                      Demander un audit <ArrowRight size={16} />
                    </a>
                  </Button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Pourquoi nous choisir ─── */}
    <ScrollReveal>
      <section className="py-20 bg-secondary">
        <div className="container max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Pourquoi nous <span className="text-gradient">choisir</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustItems.map((t, i) => (
              <ScrollReveal key={t.title} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-card shadow-card border border-border text-center">
                  <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mx-auto mb-4">
                    <t.icon size={22} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{t.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── CTA Final ─── */}
    <section className="py-24 gradient-hero relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/8 blur-[100px]" />
      <div className="container relative text-center max-w-3xl">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Audit gratuit de votre onboarding
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
            Découvrez comment automatiser votre intégration en moins de 30 minutes.
          </p>
          <Button variant="hero" size="lg" className="text-base" asChild>
            <a href="https://www.mak.agency/audit-ia">
              Demander mon audit IA gratuit <ArrowRight size={18} />
            </a>
          </Button>
        </ScrollReveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default OnboardIA;
