import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/hooks/use-scroll-reveal";
import {
  ArrowRight,
  HelpCircle,
  ShieldAlert,
  Compass,
  XCircle,
  Copy,
  Wrench,
  Database,
  Search,
  Lightbulb,
  ListOrdered,
  FileText,
  Receipt,
  Bot,
  Mail,
  TrendingUp,
  CheckCircle,
  Eye,
  BanknoteIcon,
  Route,
  Target,
  UserCheck,
  Rocket,
  Building2,
  Zap,
  Heart,
  Puzzle,
  Award,
  ClipboardList,
} from "lucide-react";
import heroImg from "@/assets/audit-ia-hero.jpg";

/* ─── Data ─── */

const problemPoints = [
  { icon: Compass, label: "Ne savent pas par où commencer", desc: "L'IA est stratégique mais la multitude de possibilités paralyse la prise de décision." },
  { icon: ShieldAlert, label: "Hésitent face à la complexité", desc: "Les termes techniques et les choix d'architecture créent un brouillard décisionnel." },
  { icon: BanknoteIcon, label: "Craignent un mauvais investissement", desc: "Peur de dépenser du budget dans des solutions qui ne répondent pas aux vrais besoins." },
];

const mistakes = [
  { icon: XCircle, text: "Lancer un projet sans vision claire" },
  { icon: Copy, text: "Copier une solution vue ailleurs" },
  { icon: Wrench, text: "Choisir un outil au lieu de résoudre un vrai problème" },
  { icon: Database, text: "Sous-estimer la complexité des données" },
];

const solutionItems = [
  { icon: Search, title: "Cartographier vos processus", desc: "Analyse complète de vos flux métiers, outils et interactions." },
  { icon: Lightbulb, title: "Identifier les cas d'usage IA", desc: "Repérage des opportunités à fort impact : automatisation, agents, RAG, prédiction." },
  { icon: ListOrdered, title: "Prioriser quick wins vs projets", desc: "Classification stratégique pour maximiser le ROI rapidement." },
  { icon: FileText, title: "Évaluer la faisabilité", desc: "Analyse technique et organisationnelle de chaque opportunité." },
];

const auditSteps = [
  { num: "01", icon: ClipboardList, title: "Analyse de votre organisation", desc: "Processus, flux, outils et données passés au crible." },
  { num: "02", icon: Lightbulb, title: "Identification des opportunités", desc: "Automatisation, agents IA, RAG, prédiction… chaque piste est explorée." },
  { num: "03", icon: Target, title: "Priorisation stratégique", desc: "Roadmap claire avec quick wins et projets structurants." },
  { num: "04", icon: FileText, title: "Recommandations concrètes", desc: "Rapport détaillé avec estimation des coûts et délais." },
];

const examples = [
  { icon: Receipt, title: "Automatisation factures", desc: "Extraction et traitement automatique des données de facturation." },
  { icon: Bot, title: "Assistant interne", desc: "Chatbot IA qui répond aux questions des collaborateurs 24/7." },
  { icon: Mail, title: "Tri intelligent emails", desc: "Catégorisation et routage automatique des emails entrants." },
  { icon: TrendingUp, title: "Analyse prédictive", desc: "Prédiction des ventes, détection des risques et anticipation." },
];

const benefits = [
  { value: "✓", label: "Décisions claires et sécurisées" },
  { value: "✓", label: "Vision stratégique adaptée à votre métier" },
  { value: "✓", label: "Réduction des investissements inutiles" },
  { value: "✓", label: "Roadmap concrète pour passer à l'action" },
];

const audiences = [
  { icon: Building2, title: "Dirigeants PME / ETI", desc: "Prenez les bonnes décisions stratégiques sur l'IA pour votre entreprise." },
  { icon: Rocket, title: "Responsables innovation", desc: "Identifiez les cas d'usage concrets et lancez vos projets IA sereinement." },
  { icon: HelpCircle, title: "Entreprises hésitantes", desc: "Vous savez que l'IA est importante mais ne savez pas par où commencer." },
];

const approachItems = [
  { icon: Zap, title: "Pragmatique", desc: "Des recommandations concrètes, applicables immédiatement." },
  { icon: Heart, title: "Orientée business", desc: "ROI avant technologie. Chaque suggestion est liée à un gain mesurable." },
  { icon: Puzzle, title: "Progressive", desc: "Une approche par étapes pour avancer sans risque." },
  { icon: UserCheck, title: "Personnalisée", desc: "Chaque audit est adapté à votre secteur, taille et maturité." },
];

const ServiceAuditIA = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* ─── Hero ─── */}
    <section className="gradient-hero pt-32 pb-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue/8 blur-[140px]" />
      <div className="container relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue mb-4 animate-fade-in">
            Audit IA — par Mak.Agency
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-primary-foreground leading-[1.15] mb-5 animate-fade-in-up">
            Identifiez les opportunités{" "}
            <span className="text-gradient">concrètes</span> dans votre entreprise
          </h1>
          <p className="text-lg text-gray-400 leading-relaxed mb-3 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Ne lancez pas l'IA à l'aveugle. Structurez vos décisions avant d'investir.
          </p>
          <p className="text-base text-gray-400 mb-4 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            Nous analysons vos processus, vos données et vos enjeux pour identifier où et comment l'IA peut réellement créer de la valeur.
          </p>
          <p className="text-sm italic text-blue-light mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            "L'IA n'est pas un outil. C'est une décision stratégique. L'audit est la première étape pour ne pas se tromper."
          </p>
          <Button variant="hero" size="lg" className="text-base animate-fade-in-up" style={{ animationDelay: "0.25s" }} asChild>
            <a href="https://www.mak.agency/audit-ia">
              Demander mon audit IA <ArrowRight size={18} />
            </a>
          </Button>
        </div>
        <div className="hidden lg:block animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <img
            src={heroImg}
            alt="Consultants analysant des données IA lors d'un audit"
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
            Beaucoup d'entreprises{" "}
            <span className="text-gradient">bloquent sur l'IA</span>
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            Elles savent que c'est stratégique, mais elles ne trouvent pas le bon point de départ.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 mb-14">
            {problemPoints.map((item, i) => (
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

          {/* Erreurs fréquentes */}
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-foreground mb-6">Erreurs fréquentes</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {mistakes.map((m, i) => (
                <ScrollReveal key={m.text} delay={i * 0.08}>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-card shadow-card border border-border text-left">
                    <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                      <m.icon size={18} className="text-destructive" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{m.text}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Solution ─── */}
    <ScrollReveal>
      <section className="py-20 bg-background">
        <div className="container max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Un audit IA structuré et{" "}
            <span className="text-gradient">orienté résultats</span>
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            Nous vous aidons à prendre les bonnes décisions, avec méthode.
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

    {/* ─── Ce que comprend l'audit ─── */}
    <ScrollReveal>
      <section className="py-20 gradient-hero relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-blue/5 blur-[120px]" />
        <div className="container relative max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ce que comprend l'audit
          </h2>
          <p className="text-gray-400 mb-14 max-w-2xl mx-auto">
            4 étapes pour une vision claire et actionnable.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {auditSteps.map((s, i) => (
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

    {/* ─── Exemples concrets ─── */}
    <ScrollReveal>
      <section className="py-20 bg-background">
        <div className="container max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Exemples <span className="text-gradient">concrets</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {examples.map((ex, i) => (
              <ScrollReveal key={ex.title} delay={i * 0.1}>
                <div className="p-7 rounded-2xl bg-card shadow-card border border-border text-center hover:shadow-card-hover transition-shadow duration-300">
                  <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mx-auto mb-4">
                    <ex.icon size={22} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{ex.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{ex.desc}</p>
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <ScrollReveal key={b.label} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-card shadow-card border border-border text-center">
                  <div className="w-10 h-10 rounded-full gradient-blue flex items-center justify-center mx-auto mb-3">
                    <CheckCircle size={20} className="text-primary-foreground" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{b.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Pour qui ? ─── */}
    <ScrollReveal>
      <section className="py-20 bg-background">
        <div className="container max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Pour <span className="text-gradient">qui</span> ?
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {audiences.map((a, i) => (
              <ScrollReveal key={a.title} delay={i * 0.1}>
                <div className="p-7 rounded-2xl bg-card shadow-card border border-border text-center hover:shadow-card-hover transition-shadow duration-300">
                  <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mx-auto mb-4">
                    <a.icon size={22} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{a.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Notre approche ─── */}
    <ScrollReveal>
      <section className="py-20 gradient-hero relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-blue/5 blur-[120px]" />
        <div className="container relative max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Notre approche
          </h2>
          <p className="text-gray-400 mb-14 max-w-2xl mx-auto">
            Un cadre méthodologique éprouvé, adapté à chaque entreprise.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {approachItems.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="p-6 rounded-2xl bg-navy-light/40 border border-navy-light text-center hover:border-blue/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mx-auto mb-4">
                    <item.icon size={22} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-primary-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* ─── Livrable final ─── */}
    <ScrollReveal>
      <section className="py-20 bg-secondary">
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Livrable <span className="text-gradient">final</span>
          </h2>
          <div className="p-8 rounded-2xl bg-card shadow-card border border-border">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-foreground font-medium">
              <span className="flex items-center gap-2"><Award size={18} className="text-blue" /> Rapport clair</span>
              <span className="hidden sm:block text-border">•</span>
              <span className="flex items-center gap-2"><ListOrdered size={18} className="text-blue" /> Liste priorisée de cas d'usage</span>
              <span className="hidden sm:block text-border">•</span>
              <span className="flex items-center gap-2"><Route size={18} className="text-blue" /> Roadmap</span>
              <span className="hidden sm:block text-border">•</span>
              <span className="flex items-center gap-2"><Eye size={18} className="text-blue" /> Recommandations techniques</span>
            </div>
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
            Audit IA personnalisé
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
            Prenez 30 minutes pour comprendre où l'IA peut transformer votre entreprise.
          </p>
          <Button variant="hero" size="lg" className="text-base" asChild>
            <a href="https://www.mak.agency/audit-ia">
              Demander mon audit IA <ArrowRight size={18} />
            </a>
          </Button>
        </ScrollReveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default ServiceAuditIA;
