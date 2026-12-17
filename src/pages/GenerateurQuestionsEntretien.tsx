import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Loader2, Sparkles, FileDown, FileText, Copy, Plus, Trash2,
  Wand2, Settings, Users, Search, ShieldAlert, ArrowUp, ArrowDown,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import SuiteNav from "@/components/SuiteNav";
import PrivacyBanner from "@/components/PrivacyBanner";

type CategoryType = "technique" | "comportementale" | "points_a_creuser";

type Question = {
  question: string;
  relances: { situation: string; tache: string; action: string; resultat: string };
  evaluation: string[];
  noteLabels: string[];
  score?: number;
  notes?: string;
};

type Category = { type: CategoryType; label: string; questions: Question[] };
type Guide = { summary: string; categories: Category[] };

const presets: Record<string, { job: string; profile: string; seniority: string }> = {
  "Développeur Full Stack": {
    job: "Développeur Full Stack JavaScript (React / Node.js). Conception et développement d'une plateforme SaaS B2B. Participation à l'architecture, revue de code, mentorat des juniors. Stack : React, TypeScript, Node, PostgreSQL, AWS.",
    profile: "5 ans d'expérience en développement web, ancien lead technique dans une scale-up SaaS, contributions open-source, intéressé par l'architecture distribuée.",
    seniority: "Senior",
  },
  "Responsable Marketing Digital": {
    job: "Responsable Marketing Digital B2B. Pilotage de la stratégie d'acquisition (SEO, SEA, content), management d'une équipe de 3, suivi des KPIs et reporting direction.",
    profile: "7 ans en marketing digital, dont 3 en management d'équipe, expérience SaaS B2B, maîtrise HubSpot et Google Analytics 4.",
    seniority: "Manager",
  },
  "Commercial B2B": {
    job: "Commercial B2B grands comptes — vente de solutions logicielles. Prospection, qualification, closing de cycles longs (3 à 6 mois), gestion d'un portefeuille existant.",
    profile: "4 ans en vente B2B SaaS, maîtrise de la vente complexe (MEDDIC), CRM Salesforce, dépassement régulier des objectifs.",
    seniority: "Confirmé",
  },
  "Assistant RH": {
    job: "Assistant(e) RH — Administration du personnel, suivi des contrats, onboarding, support au recrutement, gestion des plannings.",
    profile: "Diplômé(e) en RH, première expérience en alternance, à l'aise avec les outils SIRH.",
    seniority: "Junior",
  },
  "Product Manager": {
    job: "Product Manager — Définition de la roadmap, discovery utilisateur, priorisation, collaboration étroite avec design et tech.",
    profile: "4 ans en product management, expérience SaaS, maîtrise des frameworks de discovery et des KPIs produit.",
    seniority: "Confirmé",
  },
  "Data Analyst": {
    job: "Data Analyst — Analyse de données business, conception de dashboards, support à la décision, requêtes SQL avancées.",
    profile: "3 ans d'expérience, maîtrise de SQL, Python, Looker / Power BI, sensibilité business.",
    seniority: "Confirmé",
  },
};

const seniorityLevels = ["Junior", "Confirmé", "Senior", "Lead", "Manager", "Directeur"];

const categoryMeta: Record<CategoryType, { icon: typeof Settings; color: string; emoji: string }> = {
  technique: { icon: Settings, color: "text-blue", emoji: "⚙️" },
  comportementale: { icon: Users, color: "text-green-600", emoji: "👥" },
  points_a_creuser: { icon: Search, color: "text-amber-600", emoji: "🔍" },
};

export default function GenerateurQuestionsEntretien() {
  const [jobDescription, setJobDescription] = useState(presets["Développeur Full Stack"].job);
  const [candidateProfile, setCandidateProfile] = useState(presets["Développeur Full Stack"].profile);
  const [seniority, setSeniority] = useState("Senior");
  const [questionCount, setQuestionCount] = useState(9);
  const [loading, setLoading] = useState(false);
  const [guide, setGuide] = useState<Guide | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const applyPreset = (name: keyof typeof presets) => {
    const p = presets[name];
    setJobDescription(p.job);
    setCandidateProfile(p.profile);
    setSeniority(p.seniority);
    setGuide(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const generate = async () => {
    if (!jobDescription.trim() || jobDescription.trim().length < 10) {
      toast({ title: "Fiche de poste requise", description: "Merci de décrire le poste (10 caractères min).", variant: "destructive" });
      return;
    }
    setLoading(true);
    setGuide(null);
    try {
      const { data, error } = await supabase.functions.invoke("generate-interview-questions", {
        body: { jobDescription, candidateProfile, seniority, questionCount },
      });
      if (error) throw error;
      if ((data as any)?.error) throw new Error((data as any).error);
      const raw = (data as any)?.guide;
      if (!raw || !Array.isArray(raw.categories)) {
        throw new Error("Réponse IA invalide : aucune catégorie générée.");
      }
      setGuide(normalizeGuide(raw));
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Une erreur est survenue.";
      toast({ title: "Génération impossible", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const normalizeGuide = (raw: any): Guide => {
    const defaultLabels = ["Insuffisant", "À développer", "Conforme", "Très bon", "Excellent"];
    const labelByType: Record<CategoryType, string> = {
      technique: "Questions Techniques",
      comportementale: "Questions Comportementales",
      points_a_creuser: "Points à creuser",
    };
    const validTypes: CategoryType[] = ["technique", "comportementale", "points_a_creuser"];
    const categories: Category[] = (Array.isArray(raw.categories) ? raw.categories : []).map((c: any) => {
      const type: CategoryType = validTypes.includes(c?.type) ? c.type : "technique";
      return {
        type,
        label: typeof c?.label === "string" && c.label ? c.label : labelByType[type],
        questions: (Array.isArray(c?.questions) ? c.questions : []).map((q: any): Question => ({
          question: typeof q?.question === "string" ? q.question : "",
          relances: {
            situation: q?.relances?.situation ?? "",
            tache: q?.relances?.tache ?? "",
            action: q?.relances?.action ?? "",
            resultat: q?.relances?.resultat ?? "",
          },
          evaluation: Array.isArray(q?.evaluation) ? q.evaluation.filter((x: any) => typeof x === "string") : [],
          noteLabels: Array.isArray(q?.noteLabels) && q.noteLabels.length === 5 ? q.noteLabels : defaultLabels,
        })),
      };
    });
    return {
      summary: typeof raw.summary === "string" ? raw.summary : "",
      categories,
    };
  };

  const updateQuestion = (catIdx: number, qIdx: number, patch: Partial<Question>) => {
    if (!guide) return;
    const next = { ...guide, categories: guide.categories.map((c, i) => i !== catIdx ? c : {
      ...c, questions: c.questions.map((q, j) => j !== qIdx ? q : { ...q, ...patch }),
    })};
    setGuide(next);
  };

  const deleteQuestion = (catIdx: number, qIdx: number) => {
    if (!guide) return;
    setGuide({ ...guide, categories: guide.categories.map((c, i) => i !== catIdx ? c : {
      ...c, questions: c.questions.filter((_, j) => j !== qIdx),
    })});
  };

  const moveQuestion = (catIdx: number, qIdx: number, dir: -1 | 1) => {
    if (!guide) return;
    const cat = guide.categories[catIdx];
    const newIdx = qIdx + dir;
    if (newIdx < 0 || newIdx >= cat.questions.length) return;
    const qs = [...cat.questions];
    [qs[qIdx], qs[newIdx]] = [qs[newIdx], qs[qIdx]];
    setGuide({ ...guide, categories: guide.categories.map((c, i) => i !== catIdx ? c : { ...c, questions: qs }) });
  };

  const addQuestion = (catIdx: number) => {
    if (!guide) return;
    const blank: Question = {
      question: "Nouvelle question…",
      relances: { situation: "", tache: "", action: "", resultat: "" },
      evaluation: [],
      noteLabels: ["Insuffisant", "À développer", "Conforme", "Très bon", "Excellent"],
    };
    setGuide({ ...guide, categories: guide.categories.map((c, i) => i !== catIdx ? c : { ...c, questions: [...c.questions, blank] }) });
  };

  const totalQuestions = guide?.categories.reduce((s, c) => s + c.questions.length, 0) ?? 0;
  const totalScore = guide?.categories.reduce((s, c) => s + c.questions.reduce((s2, q) => s2 + (q.score || 0), 0), 0) ?? 0;
  const maxScore = totalQuestions * 5;
  const scoredCount = guide?.categories.reduce((s, c) => s + c.questions.filter(q => q.score).length, 0) ?? 0;
  const progressPct = totalQuestions > 0 ? Math.round((scoredCount / totalQuestions) * 100) : 0;

  const buildTextExport = () => {
    if (!guide) return "";
    let out = `GUIDE D'ENTRETIEN — Méthode STAR\n${"=".repeat(50)}\n\n`;
    out += `Séniorité visée : ${seniority}\n${guide.summary}\n\n`;
    guide.categories.forEach((cat) => {
      out += `\n${categoryMeta[cat.type].emoji} ${cat.label.toUpperCase()} (${cat.questions.length})\n${"-".repeat(50)}\n`;
      cat.questions.forEach((q, i) => {
        out += `\n${i + 1}. ${q.question}\n`;
        out += `   Situation : ${q.relances.situation}\n`;
        out += `   Tâche     : ${q.relances.tache}\n`;
        out += `   Action    : ${q.relances.action}\n`;
        out += `   Résultat  : ${q.relances.resultat}\n`;
        if (q.evaluation?.length) {
          out += `   À évaluer : ${q.evaluation.join(" · ")}\n`;
        }
      });
    });
    return out;
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(buildTextExport());
    toast({ title: "Copié", description: "Toutes les questions ont été copiées." });
  };

  const exportPDF = () => window.print();

  const exportWord = () => {
    if (!guide) return;
    const html = resultRef.current?.innerHTML ?? "";
    const doc = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset="utf-8"><title>Guide d'entretien STAR</title></head><body>${html}</body></html>`;
    const blob = new Blob(["\ufeff", doc], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `guide-entretien-star.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Générateur de Questions d'Entretien STAR – Gratuit | Mak.Agency</title>
        <meta name="description" content="Préparez des entretiens structurés avec la méthode STAR. Générez en quelques secondes des questions techniques, comportementales et personnalisées." />
        <link rel="canonical" href="https://www.mak.agency/generateur-questions-entretien" />
      </Helmet>

      <Navbar />

      {/* Nav entre outils STAR */}
      <div className="container mx-auto px-4 pt-20 print:hidden">
        <div className="max-w-4xl mx-auto">
          <SuiteNav
            onNavigate={() => {
              try {
                sessionStorage.setItem("starInterviewContext", JSON.stringify({ jobDescription, candidateProfile, seniority }));
              } catch { /* ignore */ }
            }}
          />
          <PrivacyBanner variant="compact" className="mt-4" />
        </div>
      </div>


      {/* Hero */}
      <section className="gradient-hero text-primary-foreground py-16 md:py-20 print:hidden">
        <div className="container max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue/20 border border-blue/30 text-sm mb-5">
            <Sparkles className="w-4 h-4" /> Méthode STAR — propulsé par l'IA
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Générateur de Questions d'Entretien STAR</h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Construisez un guide d'entretien structuré, non-discriminant et prêt à l'emploi.
            Questions techniques, comportementales et points à creuser, adaptés au poste et au profil.
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="text-sm text-gray-400 self-center mr-2">Exemples rapides :</span>
            {Object.keys(presets).map((p) => (
              <button
                key={p}
                onClick={() => applyPreset(p as keyof typeof presets)}
                className="px-3 py-1.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 text-sm hover:bg-primary-foreground/20 transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section ref={formRef} className="py-12 md:py-16 print:hidden">
        <div className="container max-w-4xl">
          <Card className="shadow-card">
            <CardContent className="p-6 md:p-8 space-y-6">
              <div>
                <Label htmlFor="job" className="mb-2 block">Fiche de poste *</Label>
                <Textarea id="job" rows={6} value={jobDescription} onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Collez ici la fiche de poste ou décrivez les missions, compétences attendues, stack, contexte…" />
              </div>

              <div>
                <Label htmlFor="profile" className="mb-2 block">Profil du candidat</Label>
                <Textarea id="profile" rows={4} value={candidateProfile} onChange={(e) => setCandidateProfile(e.target.value)}
                  placeholder="Notes, CV résumé, expériences clés, parcours…" />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="sen" className="mb-2 block">Niveau de séniorité</Label>
                  <Select value={seniority} onValueChange={setSeniority}>
                    <SelectTrigger id="sen"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {seniorityLevels.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="mb-2 block">Nombre de questions</Label>
                  <div className="flex gap-2">
                    {[6, 9, 12].map((n) => (
                      <Button key={n} type="button" variant={questionCount === n ? "default" : "outline"}
                        onClick={() => setQuestionCount(n)} className="flex-1">
                        {n}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 p-3 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-sm">
                <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" />
                <span>L'IA exclut automatiquement les questions discriminantes (âge, origine, situation familiale, etc.) conformément au cadre légal français.</span>
              </div>

              <Button onClick={generate} disabled={loading} variant="hero" size="lg" className="w-full text-base h-12">
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Génération en cours...</>
                ) : (
                  <><Wand2 className="w-5 h-5" /> Générer les questions d'entretien</>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Result */}
      {(loading || guide) && (
        <section className="pb-32">
          <div className="container max-w-4xl">
            {loading && (
              <Card className="shadow-card">
                <CardContent className="p-10 text-center space-y-3">
                  <Loader2 className="w-10 h-10 animate-spin text-blue mx-auto" />
                  <p className="text-muted-foreground">L'IA prépare votre guide d'entretien STAR…</p>
                </CardContent>
              </Card>
            )}

            {guide && (
              <div ref={resultRef} className="space-y-6">
                {/* Summary card */}
                <Card className="shadow-card print:shadow-none">
                  <CardContent className="p-6 md:p-8 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-navy">Guide d'entretien prêt</h2>
                        <p className="text-sm text-muted-foreground mt-1">{guide.summary}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-navy">{totalScore}<span className="text-muted-foreground text-base">/{maxScore}</span></div>
                        <div className="text-xs text-muted-foreground">Note globale</div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Progression de l'évaluation</span><span>{progressPct}%</span>
                      </div>
                      <Progress value={progressPct} />
                    </div>
                  </CardContent>
                </Card>

                {/* Categories */}
                {guide.categories.map((cat, catIdx) => {
                  const meta = categoryMeta[cat.type] ?? categoryMeta.technique;
                  const Icon = meta.icon;
                  return (
                    <div key={catIdx} className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-md bg-secondary ${meta.color}`}><Icon className="w-5 h-5" /></div>
                        <h3 className="text-xl font-bold text-navy">
                          {meta.emoji} {cat.label}
                          <span className="ml-2 text-sm font-normal text-muted-foreground">({cat.questions.length})</span>
                        </h3>
                      </div>

                      {cat.questions.map((q, qIdx) => (
                        <Card key={qIdx} className="shadow-card print:shadow-none">
                          <CardContent className="p-5 md:p-6 space-y-4">
                            <div className="flex items-start gap-3">
                              <div className="text-sm text-muted-foreground font-semibold mt-1">{qIdx + 1}.</div>
                              <Textarea value={q.question} rows={2}
                                onChange={(e) => updateQuestion(catIdx, qIdx, { question: e.target.value })}
                                className="font-semibold text-navy text-base flex-1" />
                              <div className="flex flex-col gap-1 print:hidden">
                                <Button size="icon" variant="ghost" onClick={() => moveQuestion(catIdx, qIdx, -1)} title="Monter"><ArrowUp className="w-4 h-4" /></Button>
                                <Button size="icon" variant="ghost" onClick={() => moveQuestion(catIdx, qIdx, 1)} title="Descendre"><ArrowDown className="w-4 h-4" /></Button>
                                <Button size="icon" variant="ghost" onClick={() => deleteQuestion(catIdx, qIdx)} title="Supprimer" className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                              </div>
                            </div>

                            <div className="rounded-md border bg-secondary/40 p-4 space-y-2 text-sm">
                              <div className="font-semibold text-navy mb-2">Relances STAR suggérées</div>
                              {(["situation", "tache", "action", "resultat"] as const).map((k) => (
                                <div key={k} className="flex gap-2">
                                  <span className="font-semibold uppercase text-xs text-blue w-20 shrink-0 pt-0.5">{k === "tache" ? "Tâche" : k === "resultat" ? "Résultat" : k.charAt(0).toUpperCase() + k.slice(1)}</span>
                                  <span className="text-foreground">{q.relances[k]}</span>
                                </div>
                              ))}
                            </div>

                            {q.evaluation?.length > 0 && (
                              <div>
                                <div className="font-semibold text-navy text-sm mb-2">Ce que l'on évalue</div>
                                <ul className="list-disc list-inside text-sm space-y-1 text-foreground">
                                  {q.evaluation.map((e, i) => <li key={i}>{e}</li>)}
                                </ul>
                              </div>
                            )}

                            <div className="grid md:grid-cols-2 gap-4 pt-2 border-t">
                              <div>
                                <Label className="text-sm mb-2 block">Note (1-5)</Label>
                                <div className="flex gap-1">
                                  {[1, 2, 3, 4, 5].map((n) => (
                                    <Button key={n} size="sm" variant={q.score === n ? "default" : "outline"}
                                      onClick={() => updateQuestion(catIdx, qIdx, { score: q.score === n ? undefined : n })}
                                      className="flex-1 h-9 px-0">
                                      {n}
                                    </Button>
                                  ))}
                                </div>
                                {q.score && (
                                  <div className="text-xs text-muted-foreground mt-1">{q.noteLabels?.[q.score - 1]}</div>
                                )}
                              </div>
                              <div>
                                <Label htmlFor={`notes-${catIdx}-${qIdx}`} className="text-sm mb-2 block">Notes libres</Label>
                                <Textarea id={`notes-${catIdx}-${qIdx}`} rows={2}
                                  value={q.notes || ""} onChange={(e) => updateQuestion(catIdx, qIdx, { notes: e.target.value })}
                                  placeholder="Observations, citations clés…" />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}

                      <Button onClick={() => addQuestion(catIdx)} variant="outline" className="w-full print:hidden">
                        <Plus className="w-4 h-4" /> Ajouter une question à « {cat.label} »
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Floating action bar */}
      {guide && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 print:hidden">
          <div className="flex flex-wrap gap-2 bg-background border shadow-card rounded-full px-3 py-2">
            <Button size="sm" variant="ghost" onClick={copyAll}><Copy className="w-4 h-4" /> Copier</Button>
            <Button size="sm" variant="ghost" onClick={exportPDF}><FileDown className="w-4 h-4" /> PDF</Button>
            <Button size="sm" variant="ghost" onClick={exportWord}><FileText className="w-4 h-4" /> Word</Button>
            <Button size="sm" variant="default" onClick={generate} disabled={loading}>
              <Wand2 className="w-4 h-4" /> Régénérer
            </Button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
