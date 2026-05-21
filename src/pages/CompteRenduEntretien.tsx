import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Loader2, Sparkles, FileDown, FileText, Copy, Plus, CheckCircle2,
  AlertTriangle, XCircle, ListChecks, Star, ClipboardList, Edit3, Share2,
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

type Recommendation = "go" | "no_go" | "go_avec_reserves";

interface Report {
  completeness: number;
  summary: string;
  technicalSkills: { skill: string; score: number; comment: string }[];
  softSkills: { skill: string; score: number; comment: string; starExample: string }[];
  strengths: string[];
  improvements: string[];
  starHighlights: { situation: string; tache: string; action: string; resultat: string }[];
  recommendation: Recommendation;
  recommendationJustification: string;
  globalScore: number;
  scoreJustification: string;
  salaryAnalysis: string;
  risks: string[];
  additionalObservations: string;
  missingFollowUpQuestions: string[];
}

const seniorityLevels = ["Junior", "Confirmé", "Senior", "Lead", "Manager", "Directeur"];

const recoMeta: Record<Recommendation, { label: string; icon: typeof CheckCircle2; classes: string }> = {
  go: { label: "Go", icon: CheckCircle2, classes: "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-400 dark:border-green-900" },
  go_avec_reserves: { label: "Go avec réserves", icon: AlertTriangle, classes: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900" },
  no_go: { label: "No-Go", icon: XCircle, classes: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900" },
};

const PLACEHOLDER_NOTES = `Saisissez ici toutes vos notes brutes, observations, réponses du candidat, impressions, éléments STAR observés, points positifs, points d'amélioration, etc. (style brut et désorganisé accepté)`;

const EXAMPLE_NOTES = `Entretien avec Julien D. pour poste dev full stack senior.
- Présentation parcours : 6 ans React/Node, 2 dernières années lead tech dans scale-up SaaS (50 pers).
- Q technique React : explique bien hooks, memoization, parle de useMemo vs useCallback. Bon niveau.
- Q archi : a migré un monolithe vers microservices (situation), devait réduire latence (tache), a découpé en 4 services + mis Kafka (action), latence /3 et déploiements x5 (resultat). Très bon STAR.
- Q gestion conflit équipe : un peu vague, donne exemple mais reste générique. À approfondir.
- Soft skills : à l'écoute, structuré, parle posément. Curiosité technique (parle de Rust en perso).
- Motivation : cherche plus d'impact produit, veut sortir du pur tech.
- Salaire souhaité : 75k, fourchette poste 65-78k. OK.
- Disponibilité : 2 mois préavis.
- Points vigilance : peu d'expérience management direct (max 3 personnes), poste demande plus.
- Impression globale : profil solide tech, à challenger sur le leadership en 2e entretien.`;

export default function CompteRenduEntretien() {
  const [candidateName, setCandidateName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [candidateProfile, setCandidateProfile] = useState("");
  const [interviewDate, setInterviewDate] = useState(new Date().toISOString().slice(0, 10));
  const [duration, setDuration] = useState("45 min");
  const [recruiter, setRecruiter] = useState("");
  const [seniority, setSeniority] = useState("Confirmé");
  const [salaryExpected, setSalaryExpected] = useState("");
  const [salaryRange, setSalaryRange] = useState("");
  const [rawNotes, setRawNotes] = useState(EXAMPLE_NOTES);
  const [recommendationOverride, setRecommendationOverride] = useState<Recommendation | "">("");

  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<Report | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [history, setHistory] = useState<{ id: string; candidate: string; job: string; date: string; report: Report }[]>([]);

  // Pre-fill from question generator if available
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("starInterviewContext");
      if (stored) {
        const ctx = JSON.parse(stored);
        if (ctx.jobDescription) setJobDescription(ctx.jobDescription);
        if (ctx.candidateProfile) setCandidateProfile(ctx.candidateProfile);
        if (ctx.seniority) setSeniority(ctx.seniority);
      }
      const hist = localStorage.getItem("starInterviewReports");
      if (hist) setHistory(JSON.parse(hist));
    } catch { /* ignore */ }
  }, []);

  const noteCompleteness = Math.min(100, Math.round((rawNotes.trim().length / 600) * 100));

  const generate = async () => {
    if (rawNotes.trim().length < 30) {
      toast({ title: "Notes trop courtes", description: "Ajoutez au moins quelques lignes de notes." });
      return;
    }
    setLoading(true);
    setReport(null);
    try {
      const { data, error } = await supabase.functions.invoke("generate-interview-report", {
        body: {
          candidateName, jobTitle, jobDescription, candidateProfile,
          interviewDate, duration, recruiter, seniority,
          salaryExpected, salaryRange, rawNotes,
        },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      const r: Report = data.report;
      setReport(r);
      setRecommendationOverride("");
      // Save to history
      const entry = {
        id: crypto.randomUUID(),
        candidate: candidateName || "Candidat",
        job: jobTitle || "Poste",
        date: interviewDate,
        report: r,
      };
      const newHist = [entry, ...history].slice(0, 20);
      setHistory(newHist);
      localStorage.setItem("starInterviewReports", JSON.stringify(newHist));
      toast({ title: "Compte-rendu généré", description: "Vous pouvez maintenant le modifier ou l'exporter." });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Erreur inconnue";
      toast({ title: "Échec de la génération", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setReport(null);
    setEditMode(false);
    setCandidateName("");
    setJobTitle("");
    setRawNotes("");
    setSalaryExpected("");
    setSalaryRange("");
    toast({ title: "Nouvel entretien", description: "Formulaire réinitialisé." });
  };

  const buildPlainText = (r: Report) => {
    const reco = (recommendationOverride || r.recommendation) as Recommendation;
    return `COMPTE-RENDU D'ENTRETIEN
========================
Candidat : ${candidateName || "-"}
Poste : ${jobTitle || "-"}
Date : ${interviewDate} | Durée : ${duration}
Recruteur : ${recruiter || "-"}
Séniorité : ${seniority}

RÉSUMÉ
------
${r.summary}

COMPÉTENCES TECHNIQUES
----------------------
${r.technicalSkills.map(s => `• ${s.skill} (${s.score}/5) — ${s.comment}`).join("\n")}

COMPÉTENCES COMPORTEMENTALES
----------------------------
${r.softSkills.map(s => `• ${s.skill} (${s.score}/5) — ${s.comment}\n  STAR : ${s.starExample}`).join("\n")}

POINTS FORTS
------------
${r.strengths.map(x => "• " + x).join("\n")}

AXES D'AMÉLIORATION
-------------------
${r.improvements.map(x => "• " + x).join("\n")}

ÉLÉMENTS STAR MARQUANTS
-----------------------
${r.starHighlights.map((x, i) => `${i + 1}. S: ${x.situation}\n   T: ${x.tache}\n   A: ${x.action}\n   R: ${x.resultat}`).join("\n\n")}

RECOMMANDATION : ${recoMeta[reco].label.toUpperCase()}
Score global : ${r.globalScore}/100
${r.recommendationJustification}
${r.scoreJustification}

SALAIRE
-------
${r.salaryAnalysis}

RISQUES IDENTIFIÉS
------------------
${r.risks.map(x => "• " + x).join("\n")}

OBSERVATIONS COMPLÉMENTAIRES
----------------------------
${r.additionalObservations}

QUESTIONS DE RELANCE SUGGÉRÉES
------------------------------
${r.missingFollowUpQuestions.map(x => "• " + x).join("\n")}
`;
  };

  const copyReport = async () => {
    if (!report) return;
    await navigator.clipboard.writeText(buildPlainText(report));
    toast({ title: "Copié", description: "Compte-rendu copié dans le presse-papier." });
  };

  const exportPDF = () => {
    window.print();
  };

  const exportWord = () => {
    if (!report) return;
    const html = `<html><head><meta charset="utf-8"><title>Compte-rendu ${candidateName}</title></head><body><pre style="font-family: Calibri, Arial; font-size: 12pt; white-space: pre-wrap;">${buildPlainText(report).replace(/</g, "&lt;")}</pre></body></html>`;
    const blob = new Blob(["\ufeff", html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `compte-rendu-${(candidateName || "candidat").replace(/\s+/g, "-").toLowerCase()}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareEmail = () => {
    if (!report) return;
    const subject = encodeURIComponent(`Compte-rendu entretien — ${candidateName || "Candidat"} (${jobTitle || "Poste"})`);
    const body = encodeURIComponent(buildPlainText(report));
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const loadFromHistory = (id: string) => {
    const entry = history.find(h => h.id === id);
    if (!entry) return;
    setReport(entry.report);
    setCandidateName(entry.candidate);
    setJobTitle(entry.job);
    setInterviewDate(entry.date);
    setEditMode(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentReco: Recommendation = (recommendationOverride || report?.recommendation || "go") as Recommendation;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Compte-rendu d'entretien automatisé STAR | STAR Interview Pro</title>
        <meta name="description" content="Transformez vos notes brutes d'entretien en un compte-rendu professionnel structuré selon la méthode STAR. Export PDF/Word, recommandation Go/No-Go, scoring global." />
      </Helmet>
      <Navbar />

      <main className="pt-24 pb-16 print:pt-0">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Tabs nav entre les deux outils */}
          <div className="flex flex-wrap gap-2 mb-6 print:hidden">
            <Link to="/generateur-questions-entretien">
              <Button variant="outline" size="sm">
                <ClipboardList className="mr-2 h-4 w-4" />Générateur de questions
              </Button>
            </Link>
            <Button variant="default" size="sm" className="pointer-events-none">
              <FileText className="mr-2 h-4 w-4" />Compte-rendu d'entretien
            </Button>
            <Link to="/evaluateur-cv">
              <Button variant="outline" size="sm">Évaluateur de CV</Button>
            </Link>
          </div>

          <header className="mb-8 print:hidden">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
              <Sparkles className="h-3.5 w-3.5" />STAR Interview Pro
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Compte-rendu d'entretien automatisé</h1>
            <p className="text-muted-foreground max-w-2xl">
              Saisissez vos notes brutes — l'IA génère un compte-rendu professionnel, structuré et objectif basé sur la méthode STAR.
            </p>
          </header>

          {!report && (
            <div className="grid gap-6 lg:grid-cols-3 print:hidden">
              <Card className="lg:col-span-2">
                <CardContent className="p-6 space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label htmlFor="candidate">Nom du candidat</Label>
                      <Input id="candidate" value={candidateName} onChange={e => setCandidateName(e.target.value)} placeholder="Julien Dupont" />
                    </div>
                    <div>
                      <Label htmlFor="job">Poste</Label>
                      <Input id="job" value={jobTitle} onChange={e => setJobTitle(e.target.value)} placeholder="Développeur Full Stack Senior" />
                    </div>
                    <div>
                      <Label htmlFor="date">Date de l'entretien</Label>
                      <Input id="date" type="date" value={interviewDate} onChange={e => setInterviewDate(e.target.value)} />
                    </div>
                    <div>
                      <Label htmlFor="duration">Durée</Label>
                      <Input id="duration" value={duration} onChange={e => setDuration(e.target.value)} placeholder="45 min" />
                    </div>
                    <div>
                      <Label htmlFor="recruiter">Recruteur</Label>
                      <Input id="recruiter" value={recruiter} onChange={e => setRecruiter(e.target.value)} placeholder="Marie Martin" />
                    </div>
                    <div>
                      <Label>Séniorité visée</Label>
                      <Select value={seniority} onValueChange={setSeniority}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {seniorityLevels.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="salExpected">Salaire souhaité</Label>
                      <Input id="salExpected" value={salaryExpected} onChange={e => setSalaryExpected(e.target.value)} placeholder="75k €" />
                    </div>
                    <div>
                      <Label htmlFor="salRange">Fourchette du poste</Label>
                      <Input id="salRange" value={salaryRange} onChange={e => setSalaryRange(e.target.value)} placeholder="65-78k €" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="jd">Fiche de poste</Label>
                    <Textarea id="jd" rows={3} value={jobDescription} onChange={e => setJobDescription(e.target.value)} placeholder="Missions, stack, contexte..." />
                  </div>
                  <div>
                    <Label htmlFor="profile">Profil du candidat</Label>
                    <Textarea id="profile" rows={2} value={candidateProfile} onChange={e => setCandidateProfile(e.target.value)} placeholder="CV, expériences, compétences clés..." />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label htmlFor="notes">Notes brutes de l'entretien</Label>
                      <span className="text-xs text-muted-foreground">
                        Complétude : {noteCompleteness}%
                      </span>
                    </div>
                    <Textarea
                      id="notes"
                      rows={12}
                      value={rawNotes}
                      onChange={e => setRawNotes(e.target.value)}
                      placeholder={PLACEHOLDER_NOTES}
                      className="font-mono text-sm"
                    />
                    <Progress value={noteCompleteness} className="h-1.5 mt-2" />
                  </div>

                  <Button onClick={generate} disabled={loading} size="lg" className="w-full">
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                    Générer le compte-rendu professionnel
                  </Button>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <Card>
                  <CardContent className="p-5">
                    <h3 className="font-semibold mb-3 flex items-center gap-2"><ListChecks className="h-4 w-4 text-primary" />Méthode</h3>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Vos notes restent confidentielles.</li>
                      <li>• L'IA structure selon la méthode STAR.</li>
                      <li>• Aucun biais discriminatoire généré.</li>
                      <li>• Vous pouvez éditer et exporter le résultat.</li>
                    </ul>
                  </CardContent>
                </Card>

                {history.length > 0 && (
                  <Card>
                    <CardContent className="p-5">
                      <h3 className="font-semibold mb-3 flex items-center gap-2"><FileText className="h-4 w-4 text-primary" />Historique</h3>
                      <div className="space-y-2 max-h-72 overflow-auto">
                        {history.map(h => (
                          <button
                            key={h.id}
                            onClick={() => loadFromHistory(h.id)}
                            className="w-full text-left p-2 rounded-md hover:bg-muted transition-colors text-sm"
                          >
                            <div className="font-medium truncate">{h.candidate}</div>
                            <div className="text-xs text-muted-foreground truncate">{h.job} · {h.date}</div>
                          </button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          )}

          {report && (
            <div className="space-y-6">
              {/* Actions bar */}
              <div className="flex flex-wrap gap-2 print:hidden">
                <Button variant="outline" size="sm" onClick={() => setEditMode(!editMode)}>
                  <Edit3 className="mr-2 h-4 w-4" />{editMode ? "Terminer l'édition" : "Modifier"}
                </Button>
                <Button variant="outline" size="sm" onClick={copyReport}><Copy className="mr-2 h-4 w-4" />Copier</Button>
                <Button variant="outline" size="sm" onClick={exportPDF}><FileDown className="mr-2 h-4 w-4" />Exporter PDF</Button>
                <Button variant="outline" size="sm" onClick={exportWord}><FileText className="mr-2 h-4 w-4" />Exporter Word</Button>
                <Button variant="outline" size="sm" onClick={shareEmail}><Share2 className="mr-2 h-4 w-4" />Partager</Button>
                <Button variant="default" size="sm" onClick={reset}><Plus className="mr-2 h-4 w-4" />Nouvel entretien</Button>
              </div>

              {/* Header card */}
              <Card>
                <CardContent className="p-6">
                  <div className="grid gap-3 md:grid-cols-5 text-sm">
                    <div><div className="text-muted-foreground text-xs">Candidat</div><div className="font-semibold">{candidateName || "—"}</div></div>
                    <div><div className="text-muted-foreground text-xs">Poste</div><div className="font-semibold">{jobTitle || "—"}</div></div>
                    <div><div className="text-muted-foreground text-xs">Date</div><div className="font-semibold">{interviewDate}</div></div>
                    <div><div className="text-muted-foreground text-xs">Durée</div><div className="font-semibold">{duration}</div></div>
                    <div><div className="text-muted-foreground text-xs">Recruteur</div><div className="font-semibold">{recruiter || "—"}</div></div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendation banner */}
              <Card className={`border-2 ${recoMeta[currentReco].classes}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:justify-between">
                    <div className="flex items-center gap-3">
                      {(() => { const Icon = recoMeta[currentReco].icon; return <Icon className="h-8 w-8" />; })()}
                      <div>
                        <div className="text-xs uppercase tracking-wide opacity-70">Recommandation</div>
                        <div className="text-2xl font-bold">{recoMeta[currentReco].label}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs uppercase tracking-wide opacity-70">Score global</div>
                      <div className="text-3xl font-bold">{report.globalScore}<span className="text-base opacity-70">/100</span></div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm">{report.recommendationJustification}</p>
                  <p className="mt-1 text-sm opacity-80">{report.scoreJustification}</p>
                  <div className="mt-4 flex flex-wrap gap-2 print:hidden">
                    {(Object.keys(recoMeta) as Recommendation[]).map(k => (
                      <Button key={k} size="sm" variant={currentReco === k ? "default" : "outline"} onClick={() => setRecommendationOverride(k)}>
                        {recoMeta[k].label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Summary */}
              <Section title="1. Résumé des échanges">
                {editMode ? (
                  <Textarea rows={5} value={report.summary} onChange={e => setReport({ ...report, summary: e.target.value })} />
                ) : (
                  <p className="text-sm leading-relaxed">{report.summary}</p>
                )}
              </Section>

              {/* Skills */}
              <div className="grid gap-6 md:grid-cols-2">
                <Section title="2a. Compétences techniques">
                  <div className="space-y-3">
                    {report.technicalSkills.map((s, i) => (
                      <SkillRow key={i} skill={s.skill} score={s.score} comment={s.comment} />
                    ))}
                  </div>
                </Section>
                <Section title="2b. Soft skills (STAR)">
                  <div className="space-y-3">
                    {report.softSkills.map((s, i) => (
                      <div key={i} className="p-3 rounded-md border bg-muted/30">
                        <SkillRow skill={s.skill} score={s.score} comment={s.comment} />
                        <div className="mt-2 text-xs text-muted-foreground italic"><strong>STAR :</strong> {s.starExample}</div>
                      </div>
                    ))}
                  </div>
                </Section>
              </div>

              {/* Strengths / improvements */}
              <div className="grid gap-6 md:grid-cols-2">
                <Section title="3a. Points forts" accent="green">
                  <ul className="space-y-2 text-sm">
                    {report.strengths.map((s, i) => (
                      <li key={i} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-green-600 shrink-0 mt-0.5" /><span>{s}</span></li>
                    ))}
                  </ul>
                </Section>
                <Section title="3b. Axes d'amélioration" accent="amber">
                  <ul className="space-y-2 text-sm">
                    {report.improvements.map((s, i) => (
                      <li key={i} className="flex gap-2"><AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" /><span>{s}</span></li>
                    ))}
                  </ul>
                </Section>
              </div>

              {/* STAR highlights */}
              <Section title="3c. Éléments STAR marquants">
                <div className="space-y-3">
                  {report.starHighlights.map((h, i) => (
                    <div key={i} className="p-4 rounded-md border bg-muted/30 text-sm space-y-1">
                      <div><strong className="text-primary">S</strong>ituation : {h.situation}</div>
                      <div><strong className="text-primary">T</strong>âche : {h.tache}</div>
                      <div><strong className="text-primary">A</strong>ction : {h.action}</div>
                      <div><strong className="text-primary">R</strong>ésultat : {h.resultat}</div>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Salary */}
              <Section title="4. Analyse salariale">
                <p className="text-sm">{report.salaryAnalysis}</p>
              </Section>

              {/* Risks & observations */}
              <div className="grid gap-6 md:grid-cols-2">
                <Section title="5a. Risques identifiés" accent="red">
                  {report.risks.length === 0
                    ? <p className="text-sm text-muted-foreground">Aucun risque majeur identifié.</p>
                    : <ul className="space-y-2 text-sm">{report.risks.map((r, i) => (
                        <li key={i} className="flex gap-2"><XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" /><span>{r}</span></li>
                      ))}</ul>}
                </Section>
                <Section title="5b. Observations complémentaires">
                  <p className="text-sm leading-relaxed">{report.additionalObservations}</p>
                </Section>
              </div>

              {/* Suggested follow-up questions */}
              {report.missingFollowUpQuestions?.length > 0 && (
                <Section title="6. Questions de relance suggérées" accent="blue">
                  <ul className="space-y-2 text-sm">
                    {report.missingFollowUpQuestions.map((q, i) => (
                      <li key={i} className="flex gap-2"><Star className="h-4 w-4 text-primary shrink-0 mt-0.5" /><span>{q}</span></li>
                    ))}
                  </ul>
                </Section>
              )}

              {/* Completeness */}
              <Card className="print:hidden">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Complétude des notes analysées</span>
                    <span className="font-semibold">{report.completeness}%</span>
                  </div>
                  <Progress value={report.completeness} className="h-2" />
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function Section({ title, children, accent }: { title: string; children: React.ReactNode; accent?: "green" | "amber" | "red" | "blue" }) {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-4">{title}</h2>
        {children}
      </CardContent>
    </Card>
  );
}

function SkillRow({ skill, score, comment }: { skill: string; score: number; comment: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="font-medium text-sm">{skill}</span>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map(n => (
            <Star key={n} className={`h-3.5 w-3.5 ${n <= score ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
          ))}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{comment}</p>
    </div>
  );
}
