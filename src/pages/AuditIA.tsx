import { useState, useRef, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  XCircle,
  ClipboardList,
  Map,
  Bot,
  BarChart3,
  MessageSquare,
  Users,
  FileText,
  Megaphone,
  Lock,
  Rocket,
} from "lucide-react";

/* ─── Intersection Observer animation hook ─── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function RevealSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}>
      {children}
    </div>
  );
}

/* ─── Multi-step form types ─── */
interface FormData {
  prenom: string;
  nom: string;
  email: string;
  entreprise: string;
  secteur: string;
  taille: string;
  outilsIA: string[];
  niveauIA: number;
  baseConnaissances: string;
  tache1: string;
  tache2: string;
  tache3: string;
  tempsPerdu: string;
  deleguerIA: string;
  departements: string[];
  logiciels: string[];
  critereReussite: string;
  delaiMVP: string;
  budget: string;
}

const initialForm: FormData = {
  prenom: "", nom: "", email: "", entreprise: "", secteur: "", taille: "",
  outilsIA: [], niveauIA: 3, baseConnaissances: "",
  tache1: "", tache2: "", tache3: "", tempsPerdu: "", deleguerIA: "", departements: [],
  logiciels: [],
  critereReussite: "", delaiMVP: "", budget: "",
};

/* ─── SECTION: Hero ─── */
function HeroSection() {
  const scrollToForm = () => document.getElementById("formulaire")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section className="gradient-hero pt-32 pb-20 lg:pb-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="container relative text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light text-sm mb-8 animate-fade-in">
          <Sparkles size={14} />
          Diagnostic Offert • Audit IA gratuit • Sans Engagement
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6 animate-fade-in-up">
          Découvrez ce que l'IA peut{" "}
          <span className="text-gradient">automatiser dans votre entreprise</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
          Vous savez que l'Intelligence Artificielle peut transformer votre PME, mais par où commencer ? Notre Audit IA gratuit cartographie vos processus actuels et identifie les gisements de temps et d'argent que vous pouvez automatiser dès demain.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <Button variant="hero" size="lg" className="text-base px-8 py-4" onClick={scrollToForm}>
            🚀 Démarrer mon Audit Gratuit
          </Button>
          <a href="/services/audit-ia/exemple-pme" className="text-blue-light underline-offset-4 hover:underline text-base font-medium">
            Voir un exemple d'audit →
          </a>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto mt-14 animate-fade-in-up" style={{ animationDelay: "0.45s" }}>
          {[
            { value: "100%", label: "Gratuit" },
            { value: "48h", label: "Délai de réponse" },
            { value: "30 min", label: "Pour remplir le formulaire" },
          ].map((s) => (
            <div key={s.value} className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-primary-foreground">{s.value}</p>
              <p className="text-sm text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SECTION 2: Pourquoi ─── */
function WhySection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container max-w-6xl">
        <RevealSection>
          <p className="text-sm font-semibold text-blue uppercase tracking-widest mb-3 text-center">Notre approche</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-4">
            Pas de théorie. <span className="text-gradient">Des résultats concrets.</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-14">
            Chez MAK.Agency, nous ne vendons pas de l'IA théorique. Nous déployons des automatisations concrètes et des agents IA qui font gagner du temps réel à vos équipes.
          </p>
        </RevealSection>
        <div className="grid md:grid-cols-2 gap-8">
          <RevealSection>
            <Card className="h-full border-destructive/20 bg-card">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-foreground mb-6">Les 3 problèmes identifiés</h3>
                <ul className="space-y-4">
                  {[
                    "Vous perdez du temps sur des tâches répétitives sans fin",
                    "Vos données dormantes ne travaillent pas pour vous",
                    "Vous utilisez l'IA sans stratégie = coûts inutiles et opportunités manquées",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-muted-foreground">
                      <XCircle size={20} className="text-destructive shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </RevealSection>
          <RevealSection>
            <Card className="h-full border-blue/20 bg-card">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-foreground mb-6">Ce que vous obtenez</h3>
                <ul className="space-y-4">
                  {[
                    "Cartographie de vos processus clés",
                    "Identification des tâches automatisables (30 à 70%)",
                    "Estimation des gains en temps et argent",
                    "Recommandations d'outils adaptés",
                    "Roadmap priorisée",
                    "Proposition de MVP concret",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 size={20} className="text-blue shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}

/* ─── SECTION 3: Méthode ─── */
const steps = [
  { icon: ClipboardList, emoji: "📋", title: "Diagnostic rapide", desc: "Formulaire de 5 minutes sur vos douleurs opérationnelles et outils actuels." },
  { icon: Map, emoji: "🗺", title: "Cartographie des processus", desc: "Nous identifions vos flux clés : marketing, ventes, RH, finance, ops." },
  { icon: Bot, emoji: "🤖", title: "Détection des opportunités IA", desc: "Automatisation, agents IA autonomes, RAG sur vos données internes." },
  { icon: BarChart3, emoji: "📊", title: "Restitution & plan d'action", desc: "Un livrable clair, priorisé et directement actionnable vous est remis." },
];

function MethodSection() {
  return (
    <section className="py-20 gradient-hero relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/8 blur-[100px]" />
      <div className="container relative max-w-5xl">
        <RevealSection>
          <p className="text-sm font-semibold text-blue uppercase tracking-widest mb-3 text-center">Notre méthode</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground text-center mb-14">
            4 étapes vers votre <span className="text-gradient">plan d'action IA</span>
          </h2>
        </RevealSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <RevealSection key={s.title}>
              <Card className="bg-card border-border hover:border-blue/20 transition-all h-full">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mx-auto mb-4 text-lg">
                    {s.emoji}
                  </div>
                  <span className="text-xs font-semibold text-blue mb-2 block">Étape {i + 1}</span>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </CardContent>
              </Card>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SECTION 4: Exemples concrets ─── */
const exemples = [
  { icon: MessageSquare, title: "Service Client", sub: "Chatbot IA", badge: "-60% de temps de réponse", color: "bg-blue/10 text-blue" },
  { icon: Users, title: "RH", sub: "Tri CV automatisé", badge: "+80% de gain de temps", color: "bg-emerald-500/10 text-emerald-400" },
  { icon: FileText, title: "Comptabilité", sub: "Extraction automatique", badge: "Réduction des erreurs", color: "bg-blue/10 text-blue" },
  { icon: Megaphone, title: "Marketing", sub: "Génération de contenu IA", badge: "×3 productivité", color: "bg-emerald-500/10 text-emerald-400" },
];

function ExamplesSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container max-w-5xl">
        <RevealSection>
          <p className="text-sm font-semibold text-blue uppercase tracking-widest mb-3 text-center">Exemples concrets</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-14">
            Des gains mesurables, <span className="text-gradient">identifiés pour nos clients</span>
          </h2>
        </RevealSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {exemples.map((e) => (
            <RevealSection key={e.title}>
              <Card className="bg-card border-border hover:border-blue/20 transition-all h-full">
                <CardContent className="p-6">
                  <e.icon size={28} className="text-blue mb-4" />
                  <h3 className="font-semibold text-foreground mb-1">{e.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{e.sub}</p>
                  <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${e.color}`}>{e.badge}</span>
                </CardContent>
              </Card>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SECTION 5: Multi-step Form ─── */
const secteurs = ["E-commerce", "SaaS", "Cabinet conseil", "Industrie", "Santé", "Immobilier", "Formation", "Autre"];
const tailleOptions = ["1-5", "6-20", "21-50", "51-200", "200+"];
const outilsIAOptions = ["ChatGPT", "Claude", "Make.com", "Zapier", "Notion AI", "Midjourney", "Aucun", "Autre"];
const niveauLabels = ["Débutant", "Basique", "Intermédiaire", "Avancé", "Expert"];
const tempsPerduOptions = ["< 2h", "2-5h", "5-10h", "10h+"];
const deleguerOptions = ["Oui, clairement", "Peut-être", "J'ai besoin d'être convaincu"];
const departementsOptions = ["Marketing", "Ventes", "RH", "Finance", "Ops", "SAV", "Direction"];
const logicielsOptions = ["HubSpot", "Salesforce", "Notion", "Google Workspace", "Slack", "Airtable", "Monday", "Excel/Sheets", "Autre"];
const critereOptions = ["Réduire les coûts", "Gagner du temps", "Réduire les erreurs", "Scaler sans recruter"];
const delaiOptions = ["Dès que possible", "1-3 mois", "3-6 mois", "Je veux d'abord comprendre"];
const budgetOptions = ["Non défini", "< 1 000€", "1 000-5 000€", "5 000-15 000€", "15 000€+"];

function toggleArray(arr: string[], val: string) {
  return arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];
}

function FormSection() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const totalSteps = 5;

  const set = (key: keyof FormData, val: any) => setForm((f) => ({ ...f, [key]: val }));

  const validate = (): boolean => {
    const errs: string[] = [];
    if (step === 1) {
      if (!form.email) errs.push("Email professionnel requis");
      if (!form.entreprise) errs.push("Nom de l'entreprise requis");
    }
    setErrors(errs);
    return errs.length === 0;
  };

  const next = () => { if (validate()) setStep((s) => Math.min(s + 1, totalSteps)); };
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const submit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    setErrors([]);

    try {
      // 1. Save to database
      const { error: dbError } = await supabase.from("audit_submissions").insert({
        prenom: form.prenom,
        nom: form.nom,
        email: form.email,
        entreprise: form.entreprise,
        secteur: form.secteur,
        taille: form.taille,
        outils_ia: form.outilsIA,
        niveau_ia: form.niveauIA,
        base_connaissances: form.baseConnaissances,
        tache1: form.tache1,
        tache2: form.tache2,
        tache3: form.tache3,
        temps_perdu: form.tempsPerdu,
        deleguer_ia: form.deleguerIA,
        departements: form.departements,
        logiciels: form.logiciels,
        critere_reussite: form.critereReussite,
        delai_mvp: form.delaiMVP,
        budget: form.budget,
      });

      if (dbError) throw dbError;

      // 2. Send notification email to mak@madatours.com
      const submissionId = crypto.randomUUID();
      await supabase.functions.invoke("send-transactional-email", {
        body: {
          templateName: "audit-notification",
          recipientEmail: "mak@madatours.com",
          idempotencyKey: `audit-notif-${submissionId}`,
          templateData: {
            prenom: form.prenom,
            nom: form.nom,
            email: form.email,
            entreprise: form.entreprise,
            secteur: form.secteur,
            taille: form.taille,
            outilsIA: form.outilsIA,
            niveauIA: form.niveauIA,
            baseConnaissances: form.baseConnaissances,
            tache1: form.tache1,
            tache2: form.tache2,
            tache3: form.tache3,
            tempsPerdu: form.tempsPerdu,
            deleguerIA: form.deleguerIA,
            departements: form.departements,
            logiciels: form.logiciels,
            critereReussite: form.critereReussite,
            delaiMVP: form.delaiMVP,
            budget: form.budget,
          },
        },
      });

      setSubmitted(true);
    } catch (err: any) {
      console.error("Submission error:", err);
      setErrors(["Une erreur est survenue. Veuillez réessayer."]);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="formulaire" className="py-20 gradient-hero relative overflow-hidden">
        <div className="container max-w-2xl text-center">
          <div className="w-20 h-20 rounded-full gradient-blue flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Merci ! Votre audit est en cours d'analyse.</h2>
          <p className="text-lg text-gray-400">Nos experts vous contactent sous 48h ouvrées.</p>
        </div>
      </section>
    );
  }

  const inputClass = "bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-blue";
  const radioClass = (active: boolean) =>
    `px-4 py-2.5 rounded-xl border text-sm font-medium cursor-pointer transition-all ${
      active ? "border-blue bg-blue/10 text-blue" : "border-border bg-card text-muted-foreground hover:border-blue/40"
    }`;
  const checkClass = (active: boolean) =>
    `px-3 py-2 rounded-lg border text-sm cursor-pointer transition-all ${
      active ? "border-blue bg-blue/10 text-blue" : "border-border bg-card text-muted-foreground hover:border-blue/40"
    }`;

  return (
    <section id="formulaire" className="py-20 gradient-hero relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/8 blur-[100px]" />
      <div className="container relative max-w-3xl">
        <RevealSection>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground text-center mb-4">
            Réservez votre <span className="text-gradient">Audit IA Gratuit</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-6">
            Réservé aux entreprises sérieuses prêtes à passer à l'action. Nos experts analysent votre dossier et vous contactent sous 48h.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mb-10">
            {["🔒 Données confidentielles", "✅ 100% Gratuit", "📅 Réponse sous 48h"].map((b) => (
              <span key={b} className="text-xs font-medium px-3 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light">{b}</span>
            ))}
          </div>
        </RevealSection>

        <Card className="bg-card border-border">
          <CardContent className="p-6 md:p-8">
            {/* Progress */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-foreground">Étape {step}/{totalSteps}</span>
              <span className="text-xs text-muted-foreground">{Math.round((step / totalSteps) * 100)}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-border mb-8">
              <div className="h-2 rounded-full gradient-blue transition-all duration-500" style={{ width: `${(step / totalSteps) * 100}%` }} />
            </div>

            {errors.length > 0 && (
              <div className="mb-6 p-3 rounded-xl border border-destructive/30 bg-destructive/10 text-destructive text-sm">
                {errors.map((e) => <p key={e}>• {e}</p>)}
              </div>
            )}

            {/* Step 1 */}
            {step === 1 && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-foreground mb-4">Votre Entreprise</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Prénom" value={form.prenom} onChange={(e) => set("prenom", e.target.value)} className={inputClass} />
                  <Input placeholder="Nom" value={form.nom} onChange={(e) => set("nom", e.target.value)} className={inputClass} />
                </div>
                <Input placeholder="Email professionnel *" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputClass} />
                <Input placeholder="Nom de l'entreprise *" value={form.entreprise} onChange={(e) => set("entreprise", e.target.value)} className={inputClass} />
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Secteur d'activité</label>
                  <select value={form.secteur} onChange={(e) => set("secteur", e.target.value)} className={`w-full h-10 rounded-md px-3 text-sm ${inputClass}`}>
                    <option value="">Sélectionner...</option>
                    {secteurs.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Taille de l'équipe</label>
                  <div className="flex flex-wrap gap-2">
                    {tailleOptions.map((t) => (
                      <button key={t} type="button" onClick={() => set("taille", t)} className={radioClass(form.taille === t)}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-foreground mb-4">Maturité IA</h3>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Outils IA déjà utilisés</label>
                  <div className="flex flex-wrap gap-2">
                    {outilsIAOptions.map((o) => (
                      <button key={o} type="button" onClick={() => set("outilsIA", toggleArray(form.outilsIA, o))} className={checkClass(form.outilsIA.includes(o))}>{o}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">
                    Niveau de maîtrise IA : <span className="font-semibold text-foreground">{niveauLabels[form.niveauIA - 1]}</span>
                  </label>
                  <input type="range" min={1} max={5} value={form.niveauIA} onChange={(e) => set("niveauIA", Number(e.target.value))}
                    className="w-full accent-blue" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Débutant</span><span>Expert</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Base de connaissances centralisée ?</label>
                  <div className="flex flex-wrap gap-2">
                    {["Oui", "Non", "En cours"].map((o) => (
                      <button key={o} type="button" onClick={() => set("baseConnaissances", o)} className={radioClass(form.baseConnaissances === o)}>{o}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-foreground mb-4">Vos Douleurs</h3>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">3 tâches les plus chronophages</label>
                  <div className="space-y-3">
                    <Input placeholder="Tâche 1" value={form.tache1} onChange={(e) => set("tache1", e.target.value)} className={inputClass} />
                    <Input placeholder="Tâche 2" value={form.tache2} onChange={(e) => set("tache2", e.target.value)} className={inputClass} />
                    <Input placeholder="Tâche 3" value={form.tache3} onChange={(e) => set("tache3", e.target.value)} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Temps perdu estimé par semaine</label>
                  <div className="flex flex-wrap gap-2">
                    {tempsPerduOptions.map((t) => (
                      <button key={t} type="button" onClick={() => set("tempsPerdu", t)} className={radioClass(form.tempsPerdu === t)}>{t}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Souhait de déléguer à l'IA</label>
                  <div className="flex flex-wrap gap-2">
                    {deleguerOptions.map((o) => (
                      <button key={o} type="button" onClick={() => set("deleguerIA", o)} className={radioClass(form.deleguerIA === o)}>{o}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Départements prioritaires</label>
                  <div className="flex flex-wrap gap-2">
                    {departementsOptions.map((d) => (
                      <button key={d} type="button" onClick={() => set("departements", toggleArray(form.departements, d))} className={checkClass(form.departements.includes(d))}>{d}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-foreground mb-4">Votre Écosystème</h3>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Logiciels utilisés</label>
                  <div className="flex flex-wrap gap-2">
                    {logicielsOptions.map((l) => (
                      <button key={l} type="button" onClick={() => set("logiciels", toggleArray(form.logiciels, l))} className={checkClass(form.logiciels.includes(l))}>{l}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 5 */}
            {step === 5 && (
              <div className="space-y-5">
                <h3 className="text-lg font-bold text-foreground mb-4">Vos Attentes</h3>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Critère de réussite principal</label>
                  <div className="flex flex-wrap gap-2">
                    {critereOptions.map((c) => (
                      <button key={c} type="button" onClick={() => set("critereReussite", c)} className={radioClass(form.critereReussite === c)}>{c}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Délai souhaité pour un MVP</label>
                  <select value={form.delaiMVP} onChange={(e) => set("delaiMVP", e.target.value)} className={`w-full h-10 rounded-md px-3 text-sm ${inputClass}`}>
                    <option value="">Sélectionner...</option>
                    {delaiOptions.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Budget alloué</label>
                  <div className="flex flex-wrap gap-2">
                    {budgetOptions.map((b) => (
                      <button key={b} type="button" onClick={() => set("budget", b)} className={radioClass(form.budget === b)}>{b}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              {step > 1 ? (
                <Button variant="ghost" onClick={prev} className="text-muted-foreground">
                  <ArrowLeft size={16} /> Précédent
                </Button>
              ) : <div />}
              {step < totalSteps ? (
                <Button variant="hero" onClick={next}>
                  Suivant <ArrowRight size={16} />
                </Button>
              ) : (
                <Button variant="hero" className="px-8" onClick={submit} disabled={submitting}>
                  {submitting ? "Envoi en cours..." : "📤 Envoyer mon Audit IA Gratuit"} <ArrowRight size={16} />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground text-center mt-6 flex items-center justify-center gap-1">
          <Lock size={12} /> Vos données sont confidentielles et ne seront jamais revendues. Conformément au RGPD, vous pouvez exercer vos droits à tout moment.
        </p>
      </div>
    </section>
  );
}

/* ─── SECTION 6: FAQ ─── */
const faqItems = [
  { q: "C'est vraiment gratuit ?", a: "Oui, à 100%. Notre audit est offert sans condition ni obligation d'achat. Nous analysons votre situation et vous proposons un plan d'action concret. La suite dépend entièrement de vous." },
  { q: "Faut-il des compétences techniques ?", a: "Aucune. Notre formulaire est conçu pour être compris par n'importe quel dirigeant ou manager, sans bagage technique." },
  { q: "Que se passe-t-il après l'envoi du formulaire ?", a: "Un expert MAK.Agency analyse votre dossier sous 48h et vous contacte pour planifier une restitution personnalisée (30-45 min)." },
];

function FAQSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container max-w-3xl">
        <RevealSection>
          <p className="text-sm font-semibold text-blue uppercase tracking-widest mb-3 text-center">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">Questions fréquentes</h2>
        </RevealSection>
        <RevealSection>
          <Accordion type="single" collapsible className="space-y-3">
            {faqItems.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl bg-card px-6">
                <AccordionTrigger className="text-foreground font-semibold text-left hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </RevealSection>
      </div>
    </section>
  );
}

/* ─── CTA Final ─── */
function CtaFinal() {
  const scrollToForm = () => document.getElementById("formulaire")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section className="py-20 gradient-hero relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/8 blur-[100px]" />
      <div className="container relative text-center max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
          Prêt à identifier vos premières automatisations ?
        </h2>
        <Button variant="hero" size="lg" className="text-base px-8" onClick={scrollToForm}>
          🚀 Démarrer mon Audit Gratuit <ArrowRight size={18} />
        </Button>
      </div>
    </section>
  );
}

/* ─── PAGE ─── */
export default function AuditIAPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <WhySection />
      <MethodSection />
      <ExamplesSection />
      <FormSection />
      <FAQSection />
      <CtaFinal />
      <Footer />
    </div>
  );
}
