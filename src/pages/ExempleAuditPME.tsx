import { useRef, useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Mail, FileText, MessageSquare, ArrowRight, Clock, CheckCircle2,
  XCircle, TrendingUp, Users, Zap, Brain, Target, ChevronRight,
  BarChart3, Shield, Lightbulb, ArrowDown,
} from "lucide-react";
import heroImg from "@/assets/exemple-pme-hero.jpg";

/* ─── Scroll reveal ─── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─── Accent colors ─── */
const teal = "#14B8A6";
const navy = "#0F172A";

export default function ExempleAuditPME() {
  return (
    <>
      <Helmet>
        <title>Exemple d'Audit IA pour PME | MAK Agency</title>
        <meta name="description" content="Découvrez comment une PME de 50 personnes a gagné 1 à 2 heures par collaborateur et par jour grâce à un audit IA ciblé et pragmatique." />
      </Helmet>
      <Navbar />
      <main className="overflow-hidden">
        <HeroSection />
        <StartingPoint />
        <AuditReveals />
        <Proposal />
        <Results />
        <BeforeAfter />
        <FinalMessage />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

/* ════════════════════════════════════════════════════════════
   HERO
   ════════════════════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden" style={{ background: `linear-gradient(135deg, ${navy} 0%, #1e293b 100%)` }}>
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-20 blur-[140px]" style={{ background: teal }} />

      <div className="container max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full border mb-8 animate-fade-in"
              style={{ borderColor: `${teal}40`, background: `${teal}15`, color: teal }}>
              <Lightbulb size={14} /> Étude de cas
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight text-white mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Exemple d'Audit IA :{" "}
              <span style={{ color: teal }}>Comment une PME a transformé ses opérations sans recruter</span>
            </h1>

            <blockquote className="border-l-4 pl-5 italic text-slate-300 text-lg mb-6 animate-fade-in" style={{ borderColor: teal, animationDelay: "0.2s" }}>
              "On perdait du temps partout… mais on ne savait pas par où commencer."
            </blockquote>

            <p className="text-slate-400 text-base lg:text-lg leading-relaxed mb-8 animate-fade-in" style={{ animationDelay: "0.25s" }}>
              Une entreprise de <strong className="text-white">50 personnes</strong> qui gagne{" "}
              <strong className="text-white">1 à 2 heures par collaborateur et par jour</strong> grâce à une transformation IA ciblée et pragmatique.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.35s" }}>
              <Link to="/audit-ia">
                <Button size="lg" className="text-base px-8 py-4 font-semibold text-white" style={{ background: teal }}>
                  Demander mon audit IA <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img src={heroImg} alt="PME transformée par l'IA" width={1344} height={768} className="w-full h-auto" />
            </div>
            {/* Floating stat */}
            <div className="absolute -bottom-5 -left-5 sm:left-4 bg-white rounded-xl shadow-xl px-5 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${teal}20` }}>
                <TrendingUp size={20} style={{ color: teal }} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">+1 à 2h / jour</p>
                <p className="text-xs text-slate-500">Par collaborateur</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="flex justify-center mt-16 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <ArrowDown size={24} className="text-slate-500 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   STARTING POINT
   ════════════════════════════════════════════════════════════ */
function StartingPoint() {
  const items = [
    { icon: Mail, label: "Trop d'emails à traiter chaque jour" },
    { icon: Clock, label: "Tâches répétitives consommatrices de temps" },
    { icon: Users, label: "Forte dépendance à certaines personnes clés" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container max-w-4xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest mb-3 text-center" style={{ color: teal }}>Contexte</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: navy }}>
            Le point de départ
          </h2>
          <p className="text-slate-500 text-center max-w-2xl mx-auto text-lg leading-relaxed mb-14">
            Une PME de services de <strong className="text-slate-700">50 collaborateurs</strong> qui fonctionne bien mais s'essouffle : trop d'emails, tâches répétitives, forte dépendance à certaines personnes.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <Reveal key={i} delay={i * 120}>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ background: `${teal}15` }}>
                  <item.icon size={26} style={{ color: teal }} />
                </div>
                <p className="text-sm font-medium text-slate-700">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   AUDIT REVEALS (3 cas concrets)
   ════════════════════════════════════════════════════════════ */
function AuditReveals() {
  const cases = [
    {
      icon: Mail,
      number: "01",
      title: "Les emails",
      problem: "2 à 3 heures par jour passées à trier, lire et répondre aux emails",
      solution: "Automatisation intelligente du tri et des réponses suggérées",
      metric: "−70% de temps email",
    },
    {
      icon: FileText,
      number: "02",
      title: "Les factures",
      problem: "Processus manuel lent et source d'erreurs fréquentes",
      solution: "Extraction et vérification automatique des données",
      metric: "−90% d'erreurs",
    },
    {
      icon: MessageSquare,
      number: "03",
      title: "L'information interne",
      problem: "Beaucoup de questions répétitives posées aux mêmes personnes",
      solution: "Assistant IA connecté aux documents et bases de connaissances",
      metric: "Réponse en 10 sec",
    },
  ];

  return (
    <section className="py-20 lg:py-28" style={{ background: `linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)` }}>
      <div className="container max-w-5xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest mb-3 text-center" style={{ color: teal }}>Diagnostic</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: navy }}>
            Ce que révèle l'audit
          </h2>
          <p className="text-slate-500 text-center max-w-xl mx-auto mb-16">
            3 cas concrets identifiés lors de l'audit, avec des solutions actionnables immédiatement.
          </p>
        </Reveal>

        <div className="space-y-8">
          {cases.map((c, i) => (
            <Reveal key={i} delay={i * 150}>
              <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 hover:shadow-xl transition-all duration-300 group">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Number & icon */}
                  <div className="flex items-center gap-4 md:flex-col md:items-center md:min-w-[80px]">
                    <span className="text-4xl font-black" style={{ color: `${teal}30` }}>{c.number}</span>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${teal}15` }}>
                      <c.icon size={22} style={{ color: teal }} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-4">
                    <h3 className="text-xl font-bold" style={{ color: navy }}>{c.title}</h3>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <XCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-500">{c.problem}</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="shrink-0 mt-0.5" style={{ color: teal }} />
                        <p className="text-sm text-slate-700 font-medium">{c.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Metric badge */}
                  <div className="self-center">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap"
                      style={{ background: `${teal}15`, color: teal }}>
                      <Zap size={14} /> {c.metric}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   PROPOSAL
   ════════════════════════════════════════════════════════════ */
function Proposal() {
  const steps = [
    { icon: Mail, title: "Tri intelligent des emails", desc: "Avec réponses suggérées et priorisation automatique" },
    { icon: Brain, title: "Assistant interne IA", desc: "Pour répondre aux questions des équipes en quelques secondes" },
    { icon: FileText, title: "Automatisation des factures", desc: "Traitement complet avec extraction et vérification automatique" },
  ];

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden" style={{ background: navy }}>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-[120px]" style={{ background: teal }} />

      <div className="container max-w-5xl relative z-10">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest mb-3 text-center" style={{ color: teal }}>Recommandations</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Ce que nous proposons
          </h2>
          <p className="text-slate-400 text-center max-w-xl mx-auto mb-16">
            Une transformation progressive et pragmatique, adaptée à la taille et aux moyens de l'entreprise.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 120}>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 hover:border-white/20 transition-all duration-300 h-full">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6" style={{ background: `${teal}20` }}>
                  <s.icon size={26} style={{ color: teal }} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   RESULTS
   ════════════════════════════════════════════════════════════ */
function Results() {
  const stats = [
    { icon: Clock, value: "+1 à 2h", label: "Gagnées par jour et par collaborateur" },
    { icon: Shield, value: "−90%", label: "D'erreurs et de tâches répétitives" },
    { icon: TrendingUp, value: "+30%", label: "De capacité d'activité sans recruter" },
    { icon: Zap, value: "Instantané", label: "Accès à l'information interne" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container max-w-5xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest mb-3 text-center" style={{ color: teal }}>Impact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: navy }}>
            Résultats concrets
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="text-center p-6 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow duration-300">
                <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: `${teal}12` }}>
                  <s.icon size={24} style={{ color: teal }} />
                </div>
                <p className="text-2xl font-extrabold mb-1" style={{ color: navy }}>{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   BEFORE / AFTER
   ════════════════════════════════════════════════════════════ */
function BeforeAfter() {
  return (
    <section className="py-20 lg:py-28" style={{ background: "#f8fafc" }}>
      <div className="container max-w-4xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest mb-3 text-center" style={{ color: teal }}>Transformation</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: navy }}>
            Ce que l'audit a vraiment apporté
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Before */}
          <Reveal delay={0}>
            <div className="rounded-2xl border border-red-100 bg-white p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                  <XCircle size={20} className="text-red-400" />
                </div>
                <h3 className="text-lg font-bold text-red-500">Avant l'audit</h3>
              </div>
              <ul className="space-y-4">
                {["Idées floues sur le potentiel de l'IA", "Doutes sur la faisabilité technique", "Hésitation face à la complexité et aux coûts"].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-slate-600 text-sm">
                    <XCircle size={16} className="text-red-300 shrink-0 mt-0.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* After */}
          <Reveal delay={150}>
            <div className="rounded-2xl border p-8 h-full" style={{ borderColor: `${teal}30`, background: `${teal}05` }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${teal}15` }}>
                  <CheckCircle2 size={20} style={{ color: teal }} />
                </div>
                <h3 className="text-lg font-bold" style={{ color: teal }}>Après l'audit</h3>
              </div>
              <ul className="space-y-4">
                {["Vision claire des opportunités concrètes", "Priorités définies avec estimation de ROI", "Roadmap actionnable et progressive"].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-slate-700 text-sm font-medium">
                    <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: teal }} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   FINAL MESSAGE
   ════════════════════════════════════════════════════════════ */
function FinalMessage() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container max-w-3xl text-center">
        <Reveal>
          <div className="w-16 h-16 rounded-2xl mx-auto mb-8 flex items-center justify-center" style={{ background: `${teal}15` }}>
            <Target size={32} style={{ color: teal }} />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: navy }}>
            Les entreprises ne manquent pas d'outils.
            <br />
            <span style={{ color: teal }}>Elles manquent de vision sur où appliquer l'IA.</span>
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
            L'audit permet de voir clair, décider vite et investir au bon endroit. C'est la première étape pour transformer concrètement votre entreprise.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════
   FINAL CTA
   ════════════════════════════════════════════════════════════ */
function FinalCTA() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${navy} 0%, #1e293b 100%)` }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-15 blur-[140px]" style={{ background: teal }} />

      <div className="container max-w-2xl relative z-10 text-center">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Et si vous saviez exactement où l'IA peut vous faire{" "}
            <span style={{ color: teal }}>gagner du temps et de l'argent</span> ?
          </h2>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            Prenez 30 minutes pour identifier vos premières opportunités concrètes.
          </p>
          <Link to="/audit-ia">
            <Button size="lg" className="text-base px-10 py-5 font-semibold text-white shadow-lg" style={{ background: teal }}>
              Demander mon audit IA <ArrowRight size={18} className="ml-2" />
            </Button>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
