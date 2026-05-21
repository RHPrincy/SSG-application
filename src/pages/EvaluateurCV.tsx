import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Loader2, Sparkles, FileDown, FileSpreadsheet, Copy, Plus, Trash2,
  CheckCircle2, AlertTriangle, XCircle, ClipboardList, FileText,
  ChevronDown, ChevronUp, Trophy, Users, ShieldCheck, ArrowRight, Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type Recommendation = "convoquer_priorite" | "convoquer" | "etudier" | "ecarter";
type Status = "Excellent" | "Bon" | "Moyen" | "À écarter";

interface BreakdownItem { score: number; max: number; comment: string }
interface CandidateResult {
  id: string;
  name: string;
  title: string;
  scoreGlobal: number;
  matchPercent: number;
  matchSentence: string;
  status: Status;
  recommendation: Recommendation;
  qualityBadge: string;
  confidence: number;
  breakdown: {
    experience: BreakdownItem;
    hardSkills: BreakdownItem;
    seniority: BreakdownItem;
    formation: BreakdownItem;
    stability: BreakdownItem;
  };
  strengths: string[];
  weaknesses: string[];
  summary: string;
}
interface Result {
  candidates: CandidateResult[];
  ranking: { id: string; rank: number }[];
  globalSynthesis: string;
}

interface CandidateInput { id: string; name: string; cv: string }

const seniorityLevels = ["Junior", "Confirmé", "Senior", "Lead", "Manager", "Directeur"];

const presets: Record<string, { job: string; seniority: string; cvs: { name: string; cv: string }[] }> = {
  "Développeur Full Stack": {
    seniority: "Senior",
    job: "Développeur Full Stack JavaScript (React / Node.js) — conception et développement d'une plateforme SaaS B2B. Stack : React, TypeScript, Node, PostgreSQL, AWS. Participation à l'architecture, revue de code, mentorat.",
    cvs: [
      { name: "Julien Dupont", cv: "Développeur Full Stack — 6 ans d'expérience. React/Node/TypeScript, PostgreSQL, AWS. Lead tech 2 ans dans une scale-up SaaS (50 personnes). Migration monolithe → microservices. Mentorat de 3 juniors. Master Informatique (EPITA). Contributions open-source." },
      { name: "Sophie Bernard", cv: "Développeuse Frontend — 3 ans. React, Vue.js, CSS. Stage backend Node. Licence pro développement web. Cherche à évoluer vers du full stack." },
      { name: "Marc Lefèvre", cv: "Ingénieur logiciel — 9 ans. Java/Spring, un peu de Node. Architecte applicatif dans une banque. Master CS, certifié AWS Solutions Architect. Peu d'exposition à React récemment." },
    ],
  },
  "Marketing Manager": {
    seniority: "Manager",
    job: "Responsable Marketing Digital B2B SaaS. Pilotage stratégie d'acquisition (SEO, SEA, content), management équipe de 3, suivi KPIs, HubSpot, GA4.",
    cvs: [
      { name: "Camille Roy", cv: "Responsable Marketing — 7 ans, dont 3 en management d'équipe (4 personnes). SaaS B2B. HubSpot expert, GA4, SEO/SEA. ROI x2 sur l'acquisition." },
      { name: "Thomas Petit", cv: "Chargé de marketing digital — 2 ans en agence. Maîtrise Google Ads, peu d'expérience SEO. Pas de management." },
    ],
  },
  "Commercial B2B": {
    seniority: "Confirmé",
    job: "Commercial B2B grands comptes — vente de solutions SaaS. Cycles longs (3-6 mois), prospection, qualification, closing. Salesforce, MEDDIC.",
    cvs: [
      { name: "Antoine Morel", cv: "Account Executive — 5 ans en vente B2B SaaS. MEDDIC, Salesforce. 120% des objectifs sur 2 années. Cycles longs grands comptes." },
      { name: "Léa Garnier", cv: "SDR — 2 ans, prospection sortante. Très bonne énergie commerciale, peu de closing autonome. Souhaite passer AE." },
    ],
  },
};

const recoMeta: Record<Recommendation, { label: string; classes: string; icon: typeof CheckCircle2 }> = {
  convoquer_priorite: { label: "À convoquer en priorité", classes: "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-400 dark:border-green-900", icon: Trophy },
  convoquer: { label: "À convoquer", classes: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900", icon: CheckCircle2 },
  etudier: { label: "À étudier", classes: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900", icon: AlertTriangle },
  ecarter: { label: "À écarter", classes: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900", icon: XCircle },
};

function scoreColor(score: number) {
  if (score >= 80) return "bg-green-500";
  if (score >= 65) return "bg-emerald-500";
  if (score >= 50) return "bg-amber-500";
  return "bg-red-500";
}
function statusBadge(status: Status) {
  switch (status) {
    case "Excellent": return "bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-400";
    case "Bon": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400";
    case "Moyen": return "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400";
    default: return "bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400";
  }
}

function uid() { return Math.random().toString(36).slice(2, 9); }

export default function EvaluateurCV() {
  const [jobDescription, setJobDescription] = useState(presets["Développeur Full Stack"].job);
  const [seniority, setSeniority] = useState("Senior");
  const [candidates, setCandidates] = useState<CandidateInput[]>(
    presets["Développeur Full Stack"].cvs.map((c) => ({ id: uid(), name: c.name, cv: c.cv })),
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [history, setHistory] = useState<{ id: string; date: string; title: string; count: number }[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("evaluateurCvHistory");
      if (raw) setHistory(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);

  const applyPreset = (key: keyof typeof presets) => {
    const p = presets[key];
    setJobDescription(p.job);
    setSeniority(p.seniority);
    setCandidates(p.cvs.map((c) => ({ id: uid(), name: c.name, cv: c.cv })));
    setResult(null);
    setCompareIds([]);
  };

  const addCandidate = () => setCandidates((c) => [...c, { id: uid(), name: "", cv: "" }]);
  const removeCandidate = (id: string) => setCandidates((c) => c.filter((x) => x.id !== id));
  const updateCandidate = (id: string, patch: Partial<CandidateInput>) =>
    setCandidates((c) => c.map((x) => (x.id === id ? { ...x, ...patch } : x)));

  const sorted = useMemo(() => {
    if (!result) return [];
    return [...result.candidates].sort((a, b) => b.scoreGlobal - a.scoreGlobal);
  }, [result]);

  const analyze = async () => {
    if (jobDescription.trim().length < 30) {
      toast({ title: "Fiche de poste trop courte", description: "Minimum 30 caractères.", variant: "destructive" });
      return;
    }
    const valid = candidates.filter((c) => c.cv.trim().length >= 50);
    if (valid.length === 0) {
      toast({ title: "Aucun CV valide", description: "Chaque CV doit faire au moins 50 caractères.", variant: "destructive" });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data, error } = await supabase.functions.invoke("evaluate-cvs", {
        body: {
          jobDescription,
          seniority,
          candidates: valid.map((c, i) => ({ id: c.id, name: c.name || `Candidat ${i + 1}`, cv: c.cv })),
        },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      const r = data.result as Result;
      setResult(r);
      const entry = { id: uid(), date: new Date().toISOString(), title: jobDescription.slice(0, 60), count: r.candidates.length };
      const next = [entry, ...history].slice(0, 20);
      setHistory(next);
      try { localStorage.setItem("evaluateurCvHistory", JSON.stringify(next)); } catch { /* ignore */ }
      toast({ title: "Analyse terminée", description: `${r.candidates.length} candidat(s) évalué(s).` });
      setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e) {
      toast({ title: "Erreur", description: e instanceof Error ? e.message : "Échec de l'analyse", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const copyRanking = async () => {
    if (!result) return;
    const lines = sorted.map((c, i) => `${i + 1}. ${c.name} — ${c.scoreGlobal}/100 (${c.status}) — ${recoMeta[c.recommendation].label}`);
    await navigator.clipboard.writeText(`Classement candidats\n\n${lines.join("\n")}\n\nSynthèse: ${result.globalSynthesis}`);
    toast({ title: "Classement copié" });
  };

  const exportPdf = () => window.print();

  const exportExcel = () => {
    if (!result) return;
    const headers = ["Rang", "Nom", "Titre", "Score", "Match %", "Statut", "Recommandation", "Expérience", "Hard Skills", "Séniorité", "Formation", "Stabilité", "Forces", "Faiblesses"];
    const rows = sorted.map((c, i) => [
      i + 1, c.name, c.title, c.scoreGlobal, c.matchPercent, c.status, recoMeta[c.recommendation].label,
      c.breakdown.experience.score, c.breakdown.hardSkills.score, c.breakdown.seniority.score, c.breakdown.formation.score, c.breakdown.stability.score,
      c.strengths.join(" | "), c.weaknesses.join(" | "),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "evaluation-cv.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const goToInterview = (c: CandidateResult) => {
    try {
      sessionStorage.setItem("starInterviewContext", JSON.stringify({
        jobDescription,
        candidateProfile: `${c.name} — ${c.title}\n\nForces: ${c.strengths.join(", ")}\nFaiblesses: ${c.weaknesses.join(", ")}\n\n${c.summary}`,
        seniority,
      }));
    } catch { /* ignore */ }
    window.location.href = "/generateur-questions-entretien";
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 2 ? [prev[1], id] : [...prev, id]
    );
  };

  const compareCandidates = compareIds
    .map((id) => result?.candidates.find((c) => c.id === id))
    .filter(Boolean) as CandidateResult[];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Évaluateur de CV Intelligent IA | STAR Interview Pro</title>
        <meta name="description" content="Scoring automatique de CV par IA selon des critères pondérés. Classement, forces, faiblesses, recommandation et export PDF/Excel." />
        <link rel="canonical" href="https://www.mak.agency/evaluateur-cv" />
      </Helmet>

      <Navbar />

      <main className="pt-24 pb-16 print:pt-0">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Suite nav */}
          <div className="flex flex-wrap gap-2 mb-6 print:hidden">
            <Link to="/generateur-questions-entretien">
              <Button variant="outline" size="sm"><ClipboardList className="mr-2 h-4 w-4" />Générateur de questions</Button>
            </Link>
            <Link to="/compte-rendu-entretien">
              <Button variant="outline" size="sm"><FileText className="mr-2 h-4 w-4" />Compte-rendu d'entretien</Button>
            </Link>
            <Button variant="default" size="sm" className="pointer-events-none">
              <Users className="mr-2 h-4 w-4" />Évaluateur de CV
            </Button>
          </div>

          <header className="mb-8 print:hidden">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
              <Sparkles className="h-3.5 w-3.5" />STAR Interview Pro
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Évaluateur de CV intelligent</h1>
            <p className="text-muted-foreground max-w-2xl">
              Déposez une fiche de poste et plusieurs CV — obtenez un scoring objectif pondéré (expérience 40% · hard skills 30% · séniorité 15% · formation 10% · stabilité 5%) et un classement clair.
            </p>
          </header>

          {/* Quick examples */}
          <div className="flex flex-wrap gap-2 mb-6 print:hidden">
            <span className="text-sm text-muted-foreground self-center mr-1">Exemples rapides :</span>
            {Object.keys(presets).map((p) => (
              <button
                key={p}
                onClick={() => applyPreset(p as keyof typeof presets)}
                className="px-3 py-1.5 rounded-full bg-muted hover:bg-muted/80 text-sm transition-colors border border-border"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Form */}
          <Card className="mb-8 print:hidden">
            <CardContent className="p-6 space-y-5">
              <div>
                <Label htmlFor="job">Fiche de poste *</Label>
                <Textarea id="job" rows={6} value={jobDescription} onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Collez ici la description complète du poste : missions, compétences attendues, stack, contexte…" />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label>Niveau de séniorité</Label>
                  <Select value={seniority} onValueChange={setSeniority}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {seniorityLevels.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Candidats ({candidates.length})</Label>
                  <Button type="button" size="sm" variant="outline" onClick={addCandidate}>
                    <Plus className="mr-1 h-4 w-4" />Ajouter un candidat
                  </Button>
                </div>
                <div className="space-y-4">
                  {candidates.map((c, i) => (
                    <div key={c.id} className="border border-border rounded-lg p-4 bg-card">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-semibold bg-muted px-2 py-1 rounded">#{i + 1}</span>
                        <Input
                          value={c.name}
                          onChange={(e) => updateCandidate(c.id, { name: e.target.value })}
                          placeholder="Nom du candidat"
                          className="flex-1"
                        />
                        {candidates.length > 1 && (
                          <Button type="button" size="icon" variant="ghost" onClick={() => removeCandidate(c.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                      <Textarea
                        rows={5}
                        value={c.cv}
                        onChange={(e) => updateCandidate(c.id, { cv: e.target.value })}
                        placeholder="Collez ici le CV complet du candidat (expériences, formations, compétences…)"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button onClick={analyze} disabled={loading} size="lg">
                  {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyse en cours…</> : <><Sparkles className="mr-2 h-4 w-4" />Analyser les candidatures</>}
                </Button>
                <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Analyse sans biais discriminatoire (RGPD-friendly)
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          {result && (
            <div id="results" className="space-y-6">
              {/* Header actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-amber-500" />
                  Classement des candidats
                </h2>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={copyRanking}><Copy className="mr-1 h-4 w-4" />Copier</Button>
                  <Button variant="outline" size="sm" onClick={exportExcel}><FileSpreadsheet className="mr-1 h-4 w-4" />Excel</Button>
                  <Button variant="outline" size="sm" onClick={exportPdf}><FileDown className="mr-1 h-4 w-4" />PDF</Button>
                </div>
              </div>

              {/* Ranking table */}
              <Card>
                <CardContent className="p-0 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50 text-left">
                      <tr>
                        <th className="px-4 py-3 font-medium">Rang</th>
                        <th className="px-4 py-3 font-medium">Candidat</th>
                        <th className="px-4 py-3 font-medium">Score</th>
                        <th className="px-4 py-3 font-medium">Statut</th>
                        <th className="px-4 py-3 font-medium">Recommandation</th>
                        <th className="px-4 py-3 font-medium text-right print:hidden">Comparer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sorted.map((c, i) => {
                        const Reco = recoMeta[c.recommendation].icon;
                        return (
                          <tr key={c.id} className="border-t border-border hover:bg-muted/30">
                            <td className="px-4 py-3 font-semibold">{i + 1}</td>
                            <td className="px-4 py-3">
                              <div className="font-medium">{c.name}</div>
                              <div className="text-xs text-muted-foreground">{c.title}</div>
                            </td>
                            <td className="px-4 py-3 min-w-[200px]">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold tabular-nums w-12">{c.scoreGlobal}/100</span>
                                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                  <div className={`h-full ${scoreColor(c.scoreGlobal)}`} style={{ width: `${c.scoreGlobal}%` }} />
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusBadge(c.status)}`}>{c.status}</span>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full border ${recoMeta[c.recommendation].classes}`}>
                                <Reco className="h-3 w-3" />{recoMeta[c.recommendation].label}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right print:hidden">
                              <Button
                                size="sm"
                                variant={compareIds.includes(c.id) ? "default" : "outline"}
                                onClick={() => toggleCompare(c.id)}
                              >
                                {compareIds.includes(c.id) ? "✓" : "+"}
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              {/* Global synthesis */}
              <Card className="bg-muted/30">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2 flex items-center gap-2"><Star className="h-4 w-4 text-amber-500" />Synthèse globale</h3>
                  <p className="text-sm text-muted-foreground">{result.globalSynthesis}</p>
                </CardContent>
              </Card>

              {/* Compare view */}
              {compareCandidates.length === 2 && (
                <Card className="border-primary/40 print:hidden">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">Comparaison côte à côte</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      {compareCandidates.map((c) => (
                        <div key={c.id} className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-semibold">{c.name}</div>
                              <div className="text-xs text-muted-foreground">{c.title}</div>
                            </div>
                            <span className="text-2xl font-bold tabular-nums">{c.scoreGlobal}</span>
                          </div>
                          {(["experience", "hardSkills", "seniority", "formation", "stability"] as const).map((k) => {
                            const b = c.breakdown[k];
                            const labels: Record<string, string> = { experience: "Expérience", hardSkills: "Hard Skills", seniority: "Séniorité", formation: "Formation", stability: "Stabilité" };
                            return (
                              <div key={k}>
                                <div className="flex justify-between text-xs mb-1">
                                  <span>{labels[k]}</span>
                                  <span className="tabular-nums">{b.score}/{b.max}</span>
                                </div>
                                <Progress value={(b.score / b.max) * 100} className="h-1.5" />
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Detailed cards */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Analyse détaillée par candidat</h3>
                {sorted.map((c) => {
                  const Reco = recoMeta[c.recommendation].icon;
                  const isOpen = !!expanded[c.id];
                  return (
                    <Card key={c.id} className="overflow-hidden">
                      <CardContent className="p-6">
                        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="text-lg font-bold">{c.name}</h4>
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusBadge(c.status)}`}>{c.qualityBadge || c.status}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{c.title}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-3xl font-bold tabular-nums">{c.scoreGlobal}<span className="text-base text-muted-foreground">/100</span></div>
                            <div className="text-xs text-muted-foreground">Match {c.matchPercent}% · Confiance {c.confidence}%</div>
                          </div>
                        </div>

                        <div className="mb-4">
                          <Progress value={c.scoreGlobal} className="h-2" />
                          <p className="text-sm mt-2 text-muted-foreground italic">{c.matchSentence}</p>
                        </div>

                        <div className={`inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full border mb-4 ${recoMeta[c.recommendation].classes}`}>
                          <Reco className="h-4 w-4" />{recoMeta[c.recommendation].label}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <h5 className="font-semibold text-sm mb-2 text-green-700 dark:text-green-400">✅ Forces</h5>
                            <ul className="text-sm space-y-1">
                              {c.strengths.map((s, i) => <li key={i} className="text-muted-foreground">• {s}</li>)}
                            </ul>
                          </div>
                          <div>
                            <h5 className="font-semibold text-sm mb-2 text-amber-700 dark:text-amber-400">⚠️ Faiblesses</h5>
                            <ul className="text-sm space-y-1">
                              {c.weaknesses.map((s, i) => <li key={i} className="text-muted-foreground">• {s}</li>)}
                            </ul>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4 border-l-2 border-primary/30 pl-3">{c.summary}</p>

                        {/* Breakdown toggle */}
                        <button
                          onClick={() => setExpanded((e) => ({ ...e, [c.id]: !isOpen }))}
                          className="text-sm font-medium text-primary flex items-center gap-1 hover:underline print:hidden"
                        >
                          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                          Détail du scoring
                        </button>

                        {(isOpen || typeof window !== "undefined") && (
                          <div className={`${isOpen ? "block" : "hidden print:block"} mt-4 grid sm:grid-cols-2 lg:grid-cols-5 gap-3`}>
                            {(["experience", "hardSkills", "seniority", "formation", "stability"] as const).map((k) => {
                              const labels: Record<string, string> = { experience: "Expérience (40)", hardSkills: "Hard Skills (30)", seniority: "Séniorité (15)", formation: "Formation (10)", stability: "Stabilité (5)" };
                              const b = c.breakdown[k];
                              return (
                                <div key={k} className="bg-muted/40 rounded-lg p-3">
                                  <div className="text-xs font-medium text-muted-foreground mb-1">{labels[k]}</div>
                                  <div className="text-lg font-bold tabular-nums">{b.score}<span className="text-xs text-muted-foreground">/{b.max}</span></div>
                                  <Progress value={(b.score / b.max) * 100} className="h-1 mt-1" />
                                  <p className="text-xs text-muted-foreground mt-2">{b.comment}</p>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2 mt-5 print:hidden">
                          <Button size="sm" onClick={() => goToInterview(c)}>
                            Passer à l'entretien <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => toggleCompare(c.id)}>
                            {compareIds.includes(c.id) ? "Retirer comparaison" : "Comparer"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* History */}
          {history.length > 0 && !result && (
            <Card className="mt-8 print:hidden">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Historique récent</h3>
                <ul className="space-y-2 text-sm">
                  {history.slice(0, 5).map((h) => (
                    <li key={h.id} className="flex justify-between border-b border-border pb-2 last:border-0">
                      <span className="truncate mr-3">{h.title}…</span>
                      <span className="text-muted-foreground whitespace-nowrap">
                        {h.count} candidat(s) · {new Date(h.date).toLocaleDateString("fr-FR")}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
