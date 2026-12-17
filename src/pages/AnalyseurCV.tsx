import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import SuiteNav from "@/components/SuiteNav";
import PrivacyBanner from "@/components/PrivacyBanner";
import {
  Loader2, Sparkles, Upload, X, FileText, ChevronDown, ChevronUp,
  Trophy, TrendingUp, FileDown, RefreshCw, Shield, MessageSquare,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { parseFileToText } from "@/lib/fileParsers";

type Candidate = {
  id: string;
  name?: string;
  cv: string;
  coverLetter?: string;
  cvFileName?: string;
  lmFileName?: string;
};

type Weights = {
  experience: number;
  hardSkills: number;
  softSkills: number;
  coverLetter: number;
  fit: number;
};

type AnalysisResult = {
  candidates: Array<{
    id: string;
    name: string;
    title: string;
    scoreCv: number;
    scoreCoverLetter: number;
    scoreGlobal: number;
    breakdown: Weights;
    cvAnalysis: {
      experiences: string[];
      formations: string[];
      competences: string[];
      pointsForts: string[];
      pointsFaibles: string[];
    };
    coverLetterAnalysis: {
      scoreAccroche: number;
      scorePersonnalisation: number;
      scoreMotivations: number;
      scoreRedaction: number;
      scorePertinence: number;
      pointsForts: string[];
      axesAmelioration: string[];
      synthese: string;
    };
    matching: string[];
    commentaireIA: string;
    questionsEntretien: Array<{
      situation: string;
      tache: string;
      action: string;
      resultat: string;
    }>;
  }>;
  scoreMoyen: number;
  synthese: string;
};

const DEFAULT_WEIGHTS: Weights = {
  experience: 30, hardSkills: 25, softSkills: 10, coverLetter: 20, fit: 15,
};

const scoreColor = (s: number) =>
  s >= 80 ? "text-green-600 bg-green-50 border-green-200"
  : s >= 60 ? "text-amber-600 bg-amber-50 border-amber-200"
  : "text-red-600 bg-red-50 border-red-200";

const scoreBar = (s: number) =>
  s >= 80 ? "bg-green-500" : s >= 60 ? "bg-amber-500" : "bg-red-500";

function newCandidate(): Candidate {
  return { id: crypto.randomUUID(), cv: "", coverLetter: "" };
}

const n = (v: unknown, d = 0): number => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? Math.round(x) : d;
};
const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const str = (v: unknown, d = ""): string => (typeof v === "string" ? v : d);

function normalizeResult(raw: any): AnalysisResult {
  const candidates = arr<any>(raw?.candidates).map((c: any) => {
    const cv = c?.cvAnalysis ?? {};
    const lm = c?.coverLetterAnalysis ?? {};
    const bd = c?.breakdown ?? {};
    return {
      id: str(c?.id, crypto.randomUUID()),
      name: str(c?.name, "Candidat"),
      title: str(c?.title, "—"),
      scoreCv: n(c?.scoreCv),
      scoreCoverLetter: n(c?.scoreCoverLetter),
      scoreGlobal: n(c?.scoreGlobal),
      breakdown: {
        experience: n(bd.experience),
        hardSkills: n(bd.hardSkills),
        softSkills: n(bd.softSkills),
        coverLetter: n(bd.coverLetter),
        fit: n(bd.fit),
      },
      cvAnalysis: {
        experiences: arr<string>(cv.experiences),
        formations: arr<string>(cv.formations),
        competences: arr<string>(cv.competences),
        pointsForts: arr<string>(cv.pointsForts),
        pointsFaibles: arr<string>(cv.pointsFaibles),
      },
      coverLetterAnalysis: {
        scoreAccroche: n(lm.scoreAccroche),
        scorePersonnalisation: n(lm.scorePersonnalisation),
        scoreMotivations: n(lm.scoreMotivations),
        scoreRedaction: n(lm.scoreRedaction),
        scorePertinence: n(lm.scorePertinence),
        pointsForts: arr<string>(lm.pointsForts),
        axesAmelioration: arr<string>(lm.axesAmelioration),
        synthese: str(lm.synthese),
      },
      matching: arr<string>(c?.matching),
      commentaireIA: str(c?.commentaireIA),
      questionsEntretien: arr<any>(c?.questionsEntretien).map((q: any) => ({
        situation: str(q?.situation),
        tache: str(q?.tache),
        action: str(q?.action),
        resultat: str(q?.resultat),
      })),
    };
  });
  return {
    candidates,
    scoreMoyen: n(raw?.scoreMoyen),
    synthese: str(raw?.synthese),
  };
}

export default function AnalyseurCV() {
  const [jobDescription, setJobDescription] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [sector, setSector] = useState("");
  const [prioritizeCoverLetter, setPrioritizeCoverLetter] = useState(false);
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const [candidates, setCandidates] = useState<Candidate[]>([newCandidate()]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"global" | "cv" | "lm">("global");
  const [zipProgress, setZipProgress] = useState<{ current: number; total: number; label: string } | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const totalWeight = weights.experience + weights.hardSkills + weights.softSkills + weights.coverLetter + weights.fit;

  function updateCandidate(id: string, patch: Partial<Candidate>) {
    setCandidates(cs => cs.map(c => c.id === id ? { ...c, ...patch } : c));
  }
  function addCandidate() {
    if (candidates.length >= 5) {
      toast({ title: "Maximum 5 candidats", description: "Cette version est limitée à 5 candidats par analyse." });
      return;
    }
    setCandidates(cs => [...cs, newCandidate()]);
  }
  function removeCandidate(id: string) {
    setCandidates(cs => cs.length === 1 ? cs : cs.filter(c => c.id !== id));
  }

  async function handleFile(id: string, file: File, kind: "cv" | "lm") {
    try {
      const text = await parseFileToText(file);
      if (text.length < 30) {
        toast({ title: "Fichier vide ou illisible", description: file.name, variant: "destructive" });
        return;
      }
      updateCandidate(id, kind === "cv"
        ? { cv: text, cvFileName: file.name }
        : { coverLetter: text, lmFileName: file.name });
    } catch (e: any) {
      toast({ title: "Erreur de lecture", description: e?.message ?? String(e), variant: "destructive" });
    }
  }

  async function analyze() {
    if (jobDescription.trim().length < 30) {
      toast({ title: "Fiche de poste requise", description: "Collez la fiche de poste (min. 30 caractères).", variant: "destructive" });
      return;
    }
    const valid = candidates.filter(c => c.cv.trim().length >= 50);
    if (valid.length === 0) {
      toast({ title: "Aucun CV valide", description: "Ajoutez au moins un CV (min. 50 caractères).", variant: "destructive" });
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data, error } = await supabase.functions.invoke("analyze-applications", {
        body: {
          jobDescription, jobTitle, sector, prioritizeCoverLetter, weights,
          candidates: valid.map(c => ({
            id: c.id, name: c.name, cv: c.cv, coverLetter: c.coverLetter,
          })),
        },
      });
      if (error) throw error;
      if ((data as any)?.error) throw new Error((data as any).error);
      const raw = (data as any)?.result;
      if (!raw || !Array.isArray(raw.candidates)) {
        throw new Error("Réponse IA invalide : aucun candidat analysé.");
      }
      setResult(normalizeResult(raw));
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (e: any) {
      toast({ title: "Erreur d'analyse", description: e?.message ?? String(e), variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  function loadPreset() {
    setJobTitle("Développeur Full Stack");
    setSector("IT / Tech");
    setJobDescription(`Nous recherchons un Développeur Full Stack (React / Node.js) pour rejoindre notre équipe produit SaaS B2B.
Missions : développer de nouvelles features, contribuer à l'architecture, code reviews, accompagner les juniors.
Stack : React, TypeScript, Node.js, PostgreSQL, AWS. 3-5 ans d'expérience minimum. Anglais professionnel.
Soft skills : autonomie, esprit d'équipe, force de proposition.`);
    setCandidates([
      {
        id: crypto.randomUUID(),
        name: "Alice Martin",
        cv: `Alice Martin — Développeuse Full Stack, 5 ans d'expérience.
EXPÉRIENCES :
- Lead Dev chez SaaSCo (2022-2025) : React/Node/PostgreSQL, refonte plateforme, mentoring de 3 juniors.
- Dev Full Stack chez StartupX (2020-2022) : React, TypeScript, AWS.
FORMATION : Master Info, Paris-Saclay (2020).
COMPÉTENCES : React, TypeScript, Node.js, PostgreSQL, AWS, Docker, GraphQL. Anglais courant.`,
        coverLetter: `Madame, Monsieur,
Votre offre m'a immédiatement séduite : votre stack correspond parfaitement à mon parcours et votre culture produit me parle.
Lead Dev depuis 3 ans, j'ai piloté une refonte React/Node ayant divisé par 2 les temps de chargement. J'aime particulièrement le mentoring et serais ravie d'accompagner vos juniors.
Disponible sous 1 mois, je serais heureuse d'échanger.
Cordialement, Alice Martin`,
      },
      {
        id: crypto.randomUUID(),
        name: "Bob Dupont",
        cv: `Bob Dupont — Développeur Web, 2 ans d'expérience.
EXPÉRIENCES : Dev front chez AgenceWeb (2023-2025) : React, Vue, WordPress.
FORMATION : Licence Pro Dev Web, 2023.
COMPÉTENCES : React, Vue, JavaScript, HTML/CSS, PHP. Anglais scolaire.`,
        coverLetter: `Bonjour, je postule à votre offre. J'ai 2 ans d'expérience en développement web. Je suis motivé. Cordialement, Bob.`,
      },
      {
        id: crypto.randomUUID(),
        name: "Camille Lefevre",
        cv: `Camille Lefevre — Ingénieur Full Stack Senior, 8 ans.
EXPÉRIENCES :
- Architecte logiciel chez FintechCo (2021-2025) : Node/React/AWS, équipe de 6.
- Senior Dev chez ScaleUp (2017-2021) : Microservices Node, PostgreSQL.
FORMATION : Ingénieur INSA Lyon.
COMPÉTENCES : Node.js, React, TypeScript, PostgreSQL, AWS, Kubernetes, GraphQL. Anglais courant. Allemand.`,
        coverLetter: `Madame, Monsieur,
8 années d'expérience en environnement SaaS B2B, dont 4 en tant qu'architecte. Votre produit et votre approche orientée impact m'attirent particulièrement.
J'ai conçu et industrialisé plusieurs plateformes React/Node servant des millions d'utilisateurs. Je suis également passionné par la transmission : j'anime régulièrement des tech talks internes.
Je serais ravi d'échanger sur la vision long terme de votre produit.
Bien cordialement, Camille Lefevre`,
      },
    ]);
  }

  // Sort & filter visible candidates in results
  const sortedCandidates = result
    ? [...result.candidates].sort((a, b) => {
        const k = sortBy === "global" ? "scoreGlobal" : sortBy === "cv" ? "scoreCv" : "scoreCoverLetter";
        return (b[k] as number) - (a[k] as number);
      })
    : [];

  function exportReport() {
    if (!result) return;
    const html = buildReportHtml(result, jobTitle, jobDescription);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `rapport-candidatures-${Date.now()}.html`;
    a.click(); URL.revokeObjectURL(url);
  }

  async function exportPdf() {
    if (!result) return;
    await renderHtmlToPdf(buildReportHtml(result, jobTitle, jobDescription, false), `rapport-candidatures-${Date.now()}.pdf`);
  }

  function slugifyName(name?: string, fallback = "candidat"): string {
    const base = (name || "").trim();
    if (!base) return fallback;
    const slug = base
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")           // strip accents
      .replace(/['’`]/g, "")                       // drop apostrophes
      .replace(/&/g, "et")
      .replace(/[^a-zA-Z0-9]+/g, "-")             // non-alnum → dash
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase()
      .slice(0, 60);
    return slug || fallback;
  }

  async function exportCandidatePdf(candidateId: string) {
    if (!result) return;
    const c = result.candidates.find(x => x.id === candidateId);
    if (!c) return;
    const safe = slugifyName(c.name);
    await renderHtmlToPdf(buildCandidateHtml(c, jobTitle), `fiche-${safe}-${Date.now()}.pdf`);
  }

  async function renderHtmlToPdfBlob(html: string): Promise<Blob> {
    const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
      import("jspdf"),
      import("html2canvas"),
    ]);
    const container = document.createElement("div");
    container.style.cssText = "position:fixed;left:-10000px;top:0;width:800px;background:#fff;";
    container.innerHTML = `<iframe style="border:0;width:800px;height:10px"></iframe>`;
    document.body.appendChild(container);
    const iframe = container.querySelector("iframe")!;
    iframe.srcdoc = html;
    await new Promise<void>(res => iframe.addEventListener("load", () => res(), { once: true }));
    const doc = iframe.contentDocument!;
    const body = doc.body;
    await new Promise(r => setTimeout(r, 200));
    iframe.style.height = body.scrollHeight + "px";

    const canvas = await html2canvas(body, { scale: 2, backgroundColor: "#ffffff", useCORS: true });
    document.body.removeChild(container);

    const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4" });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const margin = 10;
    const footerH = 10;
    const usableW = pageW - margin * 2;
    const usableH = pageH - margin - footerH;

    const imgW = usableW;
    const pxPerMm = canvas.width / usableW;
    const sliceHpx = usableH * pxPerMm;
    const totalPages = Math.max(1, Math.ceil(canvas.height / sliceHpx));

    for (let i = 0; i < totalPages; i++) {
      if (i > 0) pdf.addPage();
      const sY = i * sliceHpx;
      const sH = Math.min(sliceHpx, canvas.height - sY);
      const slice = document.createElement("canvas");
      slice.width = canvas.width;
      slice.height = sH;
      slice.getContext("2d")!.drawImage(canvas, 0, sY, canvas.width, sH, 0, 0, canvas.width, sH);
      const dataUrl = slice.toDataURL("image/jpeg", 0.92);
      pdf.addImage(dataUrl, "JPEG", margin, margin, imgW, (sH / pxPerMm));
      pdf.setFontSize(9);
      pdf.setTextColor(100);
      pdf.text(`Mak.Agency — Analyseur Multi-CV IA`, margin, pageH - 4);
      pdf.text(`${i + 1} / ${totalPages}`, pageW - margin, pageH - 4, { align: "right" });
    }
    return pdf.output("blob");
  }

  async function renderHtmlToPdf(html: string, filename: string) {
    try {
      setLoading(true);
      const blob = await renderHtmlToPdfBlob(html);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = filename; a.click();
      URL.revokeObjectURL(url);
      toast({ title: "PDF généré", description: filename });
    } catch (e: any) {
      toast({ title: "Erreur PDF", description: e?.message ?? String(e), variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  async function exportAllCandidatesZip() {
    if (!result) return;
    const total = result.candidates.length + 1;
    try {
      setLoading(true);
      setZipProgress({ current: 0, total, label: "Préparation…" });
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();

      setZipProgress({ current: 0, total, label: "Rapport global" });
      const globalBlob = await renderHtmlToPdfBlob(buildReportHtml(result, jobTitle, jobDescription, false));
      zip.file(`rapport-global.pdf`, globalBlob);
      setZipProgress({ current: 1, total, label: "Rapport global" });

      let i = 1;
      const used = new Set<string>(["rapport-global"]);
      const pad = String(result.candidates.length).length;
      for (const c of result.candidates) {
        setZipProgress({ current: i, total, label: c.name || `Candidat ${i}` });
        const slug = slugifyName(c.name, `candidat-${String(i).padStart(pad, "0")}`);
        let base = `${String(i).padStart(pad, "0")}-${slug}`;
        let unique = base;
        let n = 2;
        while (used.has(unique)) unique = `${base}-${n++}`;
        used.add(unique);
        const blob = await renderHtmlToPdfBlob(buildCandidateHtml(c, jobTitle));
        zip.file(`fiche-${unique}.pdf`, blob);
        i++;
        setZipProgress({ current: i, total, label: c.name || `Candidat ${i - 1}` });
      }

      setZipProgress({ current: total, total, label: "Compression de l'archive…" });
      const zipBlob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `fiches-candidats-${Date.now()}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      toast({ title: "Archive ZIP générée", description: `${result.candidates.length + 1} fiches incluses.` });
    } catch (e: any) {
      toast({ title: "Erreur ZIP", description: e?.message ?? String(e), variant: "destructive" });
    } finally {
      setLoading(false);
      setZipProgress(null);
    }
  }



  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Analyseur Multi-CV & Lettres de Motivation IA | Mak.Agency</title>
        <meta name="description" content="Analysez et comparez jusqu'à 5 candidatures (CV + lettre de motivation) en quelques secondes grâce à l'IA. Scoring pondéré, matching intelligent." />
        <link rel="canonical" href="https://www.mak.agency/analyseur-cv" />
      </Helmet>
      <Navbar />

      <main className="container mx-auto px-4 pt-28 pb-16">
        <SuiteNav className="mb-8 justify-center" />
        <div className="max-w-4xl mx-auto mb-6">
          <PrivacyBanner />
        </div>
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge className="mb-4" variant="secondary">
            <Sparkles className="w-3 h-3 mr-1" /> Outil RH gratuit
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            Analyseur Multi-CV & Lettres de Motivation IA
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Comparez jusqu'à 5 candidatures en quelques secondes : scoring pondéré, analyse fine du CV et de la lettre de motivation, questions d'entretien personnalisées.
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Button variant="outline" size="sm" onClick={loadPreset}>
              <Sparkles className="w-4 h-4" /> Essayer avec 3 candidatures Dev Full Stack
            </Button>
          </div>
        </div>

        {/* Form */}
        <Card className="max-w-5xl mx-auto mb-8">
          <CardContent className="p-6 md:p-8 space-y-6">
            {/* Job description */}
            <div className="space-y-2">
              <Label htmlFor="jd" className="text-base font-semibold">
                Fiche de poste <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="jd" value={jobDescription} onChange={e => setJobDescription(e.target.value)}
                rows={8}
                placeholder="Collez ici la fiche de poste complète : intitulé, missions, compétences requises, profil recherché, conditions..."
                className="resize-y"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Intitulé du poste</Label>
                <Input id="title" value={jobTitle} onChange={e => setJobTitle(e.target.value)} placeholder="Ex: Développeur Full Stack" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sector">Secteur</Label>
                <Input id="sector" value={sector} onChange={e => setSector(e.target.value)} placeholder="Ex: IT / Marketing / Finance" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="prio" checked={prioritizeCoverLetter} onCheckedChange={v => setPrioritizeCoverLetter(!!v)} />
              <Label htmlFor="prio" className="font-normal cursor-pointer">
                Prioriser la lettre de motivation dans l'analyse
              </Label>
            </div>

            {/* Weights */}
            <details className="border rounded-lg p-4 bg-muted/30">
              <summary className="cursor-pointer font-semibold text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> Pondération du scoring (total : {totalWeight}%)
              </summary>
              <div className="mt-4 space-y-3">
                {([
                  ["experience", "Expérience & parcours"],
                  ["hardSkills", "Compétences techniques"],
                  ["softSkills", "Soft skills & valeurs"],
                  ["coverLetter", "Qualité Lettre de motivation"],
                  ["fit", "Adéquation globale"],
                ] as const).map(([k, label]) => (
                  <div key={k}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{label}</span>
                      <span className="font-mono">{weights[k]}%</span>
                    </div>
                    <Slider
                      value={[weights[k]]} min={0} max={50} step={5}
                      onValueChange={([v]) => setWeights(w => ({ ...w, [k]: v }))}
                    />
                  </div>
                ))}
                <Button variant="ghost" size="sm" onClick={() => setWeights(DEFAULT_WEIGHTS)}>
                  Réinitialiser
                </Button>
              </div>
            </details>

            {/* Candidates */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">Candidatures ({candidates.length}/5)</Label>
                <Button type="button" variant="outline" size="sm" onClick={addCandidate} disabled={candidates.length >= 5}>
                  + Ajouter un candidat
                </Button>
              </div>

              {candidates.map((c, idx) => (
                <CandidateBlock
                  key={c.id}
                  index={idx}
                  candidate={c}
                  onChange={(patch) => updateCandidate(c.id, patch)}
                  onRemove={() => removeCandidate(c.id)}
                  canRemove={candidates.length > 1}
                  onFile={(file, kind) => handleFile(c.id, file, kind)}
                />
              ))}
            </div>

            <Button onClick={analyze} disabled={loading} size="lg" variant="hero" className="w-full">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyse en cours…</> : <><Sparkles className="w-4 h-4" /> Analyser les CVs + Lettres de Motivation</>}
            </Button>

            <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-2">
              <Shield className="w-3 h-3" /> Aucune donnée n'est conservée. Conforme RGPD.
            </p>
          </CardContent>
        </Card>

        {/* Loading skeleton */}
        {loading && (
          <Card className="max-w-5xl mx-auto">
            <CardContent className="p-8 text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">L'IA analyse les candidatures, croise les compétences et évalue les lettres de motivation…</p>
            </CardContent>
          </Card>
        )}

        {/* Results */}
        {result && !loading && (
          <div ref={resultsRef} className="max-w-5xl mx-auto space-y-6">
            <Card>
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <Trophy className="w-6 h-6 text-amber-500" />
                  <h2 className="text-2xl font-bold">Vue d'ensemble</h2>
                  <Badge variant="outline" className="ml-auto">Score moyen : {result.scoreMoyen}/100</Badge>
                </div>
                <p className="text-muted-foreground mb-6">{result.synthese}</p>

                <div className="flex items-center gap-3 mb-3 text-sm">
                  <span>Trier par :</span>
                  {(["global", "cv", "lm"] as const).map(k => (
                    <Button key={k} variant={sortBy === k ? "default" : "outline"} size="sm" onClick={() => setSortBy(k)}>
                      Score {k === "global" ? "global" : k === "cv" ? "CV" : "Lettre"}
                    </Button>
                  ))}
                </div>

                {/* Comparison table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left">
                        <th className="py-2">#</th>
                        <th>Candidat</th>
                        <th>Score CV</th>
                        <th>Score Lettre</th>
                        <th>Score Global</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedCandidates.map((c, i) => (
                        <tr key={c.id} className="border-b hover:bg-muted/40 cursor-pointer" onClick={() => setExpanded(expanded === c.id ? null : c.id)}>
                          <td className="py-3 font-semibold">{i + 1}</td>
                          <td><div className="font-medium">{c.name}</div><div className="text-xs text-muted-foreground">{c.title}</div></td>
                          <td><ScorePill value={c.scoreCv} /></td>
                          <td><ScorePill value={c.scoreCoverLetter} /></td>
                          <td><ScorePill value={c.scoreGlobal} big /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t">
                  <Button onClick={exportPdf} variant="hero"><FileDown className="w-4 h-4" /> Télécharger en PDF</Button>
                  <Button onClick={exportAllCandidatesZip} variant="outline" disabled={loading}>
                    <FileDown className="w-4 h-4" /> Toutes les fiches (ZIP)
                  </Button>
                  <Button onClick={exportReport} variant="outline"><FileDown className="w-4 h-4" /> Exporter (HTML)</Button>
                  <Button onClick={() => { setResult(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} variant="outline">
                    <RefreshCw className="w-4 h-4" /> Analyser d'autres candidatures
                  </Button>
                </div>

                {zipProgress && (
                  <div className="mt-4 p-4 rounded-lg border bg-muted/30">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="flex items-center gap-2 font-medium">
                        <Loader2 className="w-4 h-4 animate-spin text-primary" />
                        Génération du ZIP — {zipProgress.label}
                      </span>
                      <span className="text-muted-foreground tabular-nums">
                        {Math.min(zipProgress.current, zipProgress.total)} / {zipProgress.total}
                      </span>
                    </div>
                    <Progress value={(zipProgress.current / zipProgress.total) * 100} />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Per-candidate details */}
            {sortedCandidates.map((c, i) => (
              <Card key={c.id} className={expanded === c.id ? "ring-2 ring-primary/40" : ""}>
                <CardContent className="p-6">
                  <button
                    className="w-full flex items-center justify-between text-left"
                    onClick={() => setExpanded(expanded === c.id ? null : c.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                        {c.name?.[0] ?? "?"}
                      </div>
                      <div>
                        <div className="font-bold text-lg">#{i + 1} — {c.name}</div>
                        <div className="text-sm text-muted-foreground">{c.title}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <ScorePill value={c.scoreGlobal} big />
                      {expanded === c.id ? <ChevronUp /> : <ChevronDown />}
                    </div>
                  </button>

                  {expanded === c.id && (
                    <div className="mt-6 space-y-6 pt-6 border-t">
                      <p className="italic text-foreground/90 bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                        “{c.commentaireIA}”
                      </p>

                      {/* Breakdown */}
                      <div>
                        <h3 className="font-semibold mb-3 flex items-center gap-2"><TrendingUp className="w-4 h-4" /> Détail du scoring</h3>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {([
                            ["experience", "Expérience"],
                            ["hardSkills", "Hard skills"],
                            ["softSkills", "Soft skills"],
                            ["coverLetter", "Lettre"],
                            ["fit", "Adéquation"],
                          ] as const).map(([k, label]) => (
                            <div key={k}>
                              <div className="flex justify-between text-xs mb-1">
                                <span>{label}</span>
                                <span className="font-mono">{c.breakdown[k]}/100</span>
                              </div>
                              <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div className={`h-full ${scoreBar(c.breakdown[k])}`} style={{ width: `${c.breakdown[k]}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CV analysis */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-card border rounded-lg p-4">
                          <h4 className="font-semibold text-sm mb-2 text-green-700">✓ Points forts</h4>
                          <ul className="space-y-1 text-sm">
                            {c.cvAnalysis.pointsForts.map((p, i) => <li key={i}>• {p}</li>)}
                          </ul>
                        </div>
                        <div className="bg-card border rounded-lg p-4">
                          <h4 className="font-semibold text-sm mb-2 text-amber-700">⚠ Points d'attention</h4>
                          <ul className="space-y-1 text-sm">
                            {c.cvAnalysis.pointsFaibles.map((p, i) => <li key={i}>• {p}</li>)}
                          </ul>
                        </div>
                      </div>

                      <details className="border rounded-lg p-4 bg-muted/30">
                        <summary className="cursor-pointer font-semibold text-sm">Extraction structurée du CV</summary>
                        <div className="mt-3 space-y-3 text-sm">
                          <div><strong>Expériences :</strong> <ul className="list-disc list-inside mt-1">{c.cvAnalysis.experiences.map((e, i) => <li key={i}>{e}</li>)}</ul></div>
                          <div><strong>Formations :</strong> <ul className="list-disc list-inside mt-1">{c.cvAnalysis.formations.map((e, i) => <li key={i}>{e}</li>)}</ul></div>
                          <div><strong>Compétences :</strong> {c.cvAnalysis.competences.join(" • ")}</div>
                        </div>
                      </details>

                      {/* Cover letter section — highly visible */}
                      <div className="border-2 border-indigo-200 dark:border-indigo-900 bg-indigo-50/40 dark:bg-indigo-950/20 rounded-lg p-5">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-bold flex items-center gap-2 text-indigo-900 dark:text-indigo-200">
                            <FileText className="w-5 h-5" /> Analyse de la Lettre de Motivation
                          </h3>
                          <ScorePill value={c.scoreCoverLetter} big />
                        </div>
                        <p className="text-sm mb-4 italic">{c.coverLetterAnalysis.synthese}</p>
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
                          {([
                            ["scoreAccroche", "Accroche"],
                            ["scorePersonnalisation", "Perso."],
                            ["scoreMotivations", "Motivat."],
                            ["scoreRedaction", "Rédaction"],
                            ["scorePertinence", "Pertinence"],
                          ] as const).map(([k, label]) => (
                            <div key={k} className="text-center bg-background rounded-md p-2 border">
                              <div className="text-xs text-muted-foreground">{label}</div>
                              <div className={`font-bold ${scoreColor(c.coverLetterAnalysis[k]).split(" ")[0]}`}>
                                {c.coverLetterAnalysis[k]}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="grid md:grid-cols-2 gap-3 text-sm">
                          <div>
                            <strong className="text-green-700">Points forts</strong>
                            <ul className="mt-1 space-y-1">{c.coverLetterAnalysis.pointsForts.map((p, i) => <li key={i}>• {p}</li>)}</ul>
                          </div>
                          <div>
                            <strong className="text-amber-700">Axes d'amélioration</strong>
                            <ul className="mt-1 space-y-1">{c.coverLetterAnalysis.axesAmelioration.map((p, i) => <li key={i}>• {p}</li>)}</ul>
                          </div>
                        </div>
                      </div>

                      {/* Matching */}
                      <div>
                        <h3 className="font-semibold mb-2">Matching avec la fiche de poste</h3>
                        <ul className="space-y-1 text-sm">
                          {c.matching.map((m, i) => <li key={i}>✓ {m}</li>)}
                        </ul>
                      </div>

                      {/* Interview questions */}
                      <div className="bg-primary/5 rounded-lg p-4">
                        <h3 className="font-semibold mb-2 flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Questions d'entretien suggérées (STAR)</h3>
                        <ol className="space-y-4 text-sm list-decimal list-inside">
                          {c.questionsEntretien.map((q, i) => (
                            <li key={i} className="space-y-1">
                              <div><span className="font-semibold text-primary">Situation :</span> {q.situation}</div>
                              <div><span className="font-semibold text-primary">Tâche :</span> {q.tache}</div>
                              <div><span className="font-semibold text-primary">Action :</span> {q.action}</div>
                              <div><span className="font-semibold text-primary">Résultat :</span> {q.resultat}</div>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="pt-2">
                        <Button onClick={() => exportCandidatePdf(c.id)} variant="outline" size="sm">
                          <FileDown className="w-4 h-4" /> Télécharger la fiche PDF de {c.name}
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

function ScorePill({ value, big = false }: { value: number; big?: boolean }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-full border font-bold ${scoreColor(value)} ${big ? "px-3 py-1 text-base min-w-[60px]" : "px-2 py-0.5 text-xs min-w-[44px]"}`}>
      {value}
    </span>
  );
}

function CandidateBlock({
  index, candidate, onChange, onRemove, canRemove, onFile,
}: {
  index: number;
  candidate: Candidate;
  onChange: (p: Partial<Candidate>) => void;
  onRemove: () => void;
  canRemove: boolean;
  onFile: (file: File, kind: "cv" | "lm") => void;
}) {
  const [tab, setTab] = useState<"file" | "paste">("file");
  return (
    <div className="border rounded-lg p-4 bg-muted/20">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 flex-1">
          <span className="font-semibold text-sm">Candidat {index + 1}</span>
          <Input
            placeholder="Nom (optionnel)"
            value={candidate.name ?? ""}
            onChange={e => onChange({ name: e.target.value })}
            className="h-8 max-w-xs"
          />
        </div>
        {canRemove && (
          <Button variant="ghost" size="icon" onClick={onRemove}><X className="w-4 h-4" /></Button>
        )}
      </div>

      <div className="flex gap-2 mb-3 text-xs">
        <button onClick={() => setTab("file")} className={`px-3 py-1 rounded ${tab === "file" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>Fichier</button>
        <button onClick={() => setTab("paste")} className={`px-3 py-1 rounded ${tab === "paste" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>Coller le texte</button>
      </div>

      {tab === "file" ? (
        <div className="grid sm:grid-cols-2 gap-3">
          <FileDrop label="CV (PDF/DOCX)" fileName={candidate.cvFileName} hasContent={candidate.cv.length > 0} onFile={f => onFile(f, "cv")} />
          <FileDrop label="Lettre de motivation (optionnel)" fileName={candidate.lmFileName} hasContent={!!candidate.coverLetter} onFile={f => onFile(f, "lm")} />
        </div>
      ) : (
        <div className="space-y-2">
          <Textarea
            placeholder="Collez le CV ici…" rows={4}
            value={candidate.cv} onChange={e => onChange({ cv: e.target.value, cvFileName: undefined })}
          />
          <Textarea
            placeholder="Collez la lettre de motivation ici (optionnel)…" rows={3}
            value={candidate.coverLetter ?? ""} onChange={e => onChange({ coverLetter: e.target.value, lmFileName: undefined })}
          />
        </div>
      )}
    </div>
  );
}

function FileDrop({ label, fileName, hasContent, onFile }: { label: string; fileName?: string; hasContent: boolean; onFile: (f: File) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  return (
    <label
      onDragOver={e => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={e => {
        e.preventDefault(); setOver(false);
        const f = e.dataTransfer.files?.[0];
        if (f) onFile(f);
      }}
      className={`block border-2 border-dashed rounded-lg p-3 text-center cursor-pointer transition-colors text-xs ${
        over ? "border-primary bg-primary/5" : hasContent ? "border-green-300 bg-green-50/50" : "border-muted-foreground/30 hover:border-primary/50"
      }`}
    >
      <input
        ref={inputRef} type="file" accept=".pdf,.docx,.txt"
        className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) onFile(f); }}
      />
      <Upload className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
      <div className="font-medium">{label}</div>
      <div className="text-muted-foreground mt-1">
        {fileName ? `✓ ${fileName}` : hasContent ? "✓ Texte chargé" : "Cliquer ou glisser-déposer"}
      </div>
    </label>
  );
}

function buildReportHtml(r: AnalysisResult, jobTitle: string, _jd: string, forPrint = false): string {
  const css = `body{font-family:Inter,Arial,sans-serif;max-width:900px;margin:2rem auto;padding:0 1rem;color:#0f172a;line-height:1.5}h1,h2,h3{color:#1e293b}.score{display:inline-block;padding:.2rem .6rem;border-radius:999px;font-weight:bold;border:1px solid;font-size:.85rem}.s-hi{background:#dcfce7;color:#15803d;border-color:#86efac}.s-mid{background:#fef3c7;color:#b45309;border-color:#fcd34d}.s-lo{background:#fee2e2;color:#b91c1c;border-color:#fca5a5}table{width:100%;border-collapse:collapse;margin:1rem 0}td,th{padding:.5rem;border-bottom:1px solid #e2e8f0;text-align:left}.card{border:1px solid #e2e8f0;border-radius:8px;padding:1rem;margin:1rem 0;page-break-inside:avoid}.pf{color:#15803d}.pa{color:#b45309}.star-q{margin-bottom:1rem}.star-q div{margin:.15rem 0}.star-label{font-weight:bold;color:#1e3a5f}@media print{body{margin:.5rem auto;max-width:100%}.card{break-inside:avoid}}`;
  const cls = (s: number) => s >= 80 ? "s-hi" : s >= 60 ? "s-mid" : "s-lo";
  const starHtml = (q: AnalysisResult["candidates"][number]["questionsEntretien"][number]) => `<div class="star-q"><div><span class="star-label">Situation :</span> ${q.situation}</div><div><span class="star-label">Tâche :</span> ${q.tache}</div><div><span class="star-label">Action :</span> ${q.action}</div><div><span class="star-label">Résultat :</span> ${q.resultat}</div></div>`;
  const sorted = r.candidates.slice().sort((a, b) => b.scoreGlobal - a.scoreGlobal);
  const body = `
<h1>Rapport d'analyse des candidatures</h1>
<p><strong>Poste :</strong> ${jobTitle || "—"}</p>
<p><strong>Score moyen :</strong> <span class="score ${cls(r.scoreMoyen)}">${r.scoreMoyen}/100</span></p>
<p>${r.synthese}</p>
<h2>Classement</h2>
<table><tr><th>#</th><th>Candidat</th><th>CV</th><th>Lettre</th><th>Global</th></tr>
${sorted.map((c, i) => `<tr><td>${i + 1}</td><td>${c.name}</td><td><span class="score ${cls(c.scoreCv)}">${c.scoreCv}</span></td><td><span class="score ${cls(c.scoreCoverLetter)}">${c.scoreCoverLetter}</span></td><td><span class="score ${cls(c.scoreGlobal)}">${c.scoreGlobal}</span></td></tr>`).join("")}
</table>
${sorted.map((c, i) => `<div class="card">
<h2>#${i + 1} — ${c.name} <span class="score ${cls(c.scoreGlobal)}">${c.scoreGlobal}/100</span></h2>
<p><strong>${c.title}</strong></p>
<p><em>${c.commentaireIA}</em></p>
<p><strong>Scores :</strong> CV <span class="score ${cls(c.scoreCv)}">${c.scoreCv}</span> · Lettre <span class="score ${cls(c.scoreCoverLetter)}">${c.scoreCoverLetter}</span></p>
<h3 class="pf">Points forts</h3><ul>${c.cvAnalysis.pointsForts.map(p => `<li>${p}</li>`).join("")}</ul>
<h3 class="pa">Points d'attention</h3><ul>${c.cvAnalysis.pointsFaibles.map(p => `<li>${p}</li>`).join("")}</ul>
<h3>Lettre de motivation (${c.scoreCoverLetter}/100)</h3><p>${c.coverLetterAnalysis.synthese}</p>
<p><strong class="pf">Forts :</strong> ${c.coverLetterAnalysis.pointsForts.join(" · ")}</p>
<p><strong class="pa">À améliorer :</strong> ${c.coverLetterAnalysis.axesAmelioration.join(" · ")}</p>
<h3>Matching avec la fiche de poste</h3><ul>${c.matching.map(m => `<li>${m}</li>`).join("")}</ul>
<h3>Questions d'entretien suggérées (STAR)</h3>
${c.questionsEntretien.map((q, idx) => `<p><strong>Question ${idx + 1}</strong></p>${starHtml(q)}`).join("")}
</div>`).join("")}
<hr><p style="font-size:.75rem;color:#64748b">Généré par Mak.Agency — Analyseur Multi-CV IA</p>`;
  const autoPrint = forPrint ? `<script>window.addEventListener("load",()=>setTimeout(()=>window.print(),300));</script>` : "";
  return `<!doctype html><html><head><meta charset="utf-8"><title>Rapport candidatures</title><style>${css}</style></head><body>${body}${autoPrint}</body></html>`;
}

function buildCandidateHtml(c: AnalysisResult["candidates"][number], jobTitle: string): string {
  const css = `body{font-family:Inter,Arial,sans-serif;max-width:900px;margin:2rem auto;padding:0 1rem;color:#0f172a;line-height:1.5}h1,h2,h3{color:#1e293b}.score{display:inline-block;padding:.2rem .6rem;border-radius:999px;font-weight:bold;border:1px solid;font-size:.85rem}.s-hi{background:#dcfce7;color:#15803d;border-color:#86efac}.s-mid{background:#fef3c7;color:#b45309;border-color:#fcd34d}.s-lo{background:#fee2e2;color:#b91c1c;border-color:#fca5a5}.card{border:1px solid #e2e8f0;border-radius:8px;padding:1rem;margin:1rem 0;page-break-inside:avoid}.pf{color:#15803d}.pa{color:#b45309}.grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem}.kpi{display:inline-block;background:#f1f5f9;padding:.3rem .6rem;border-radius:6px;margin:.15rem;font-size:.8rem}.star-q{margin-bottom:1rem}.star-q div{margin:.15rem 0}.star-label{font-weight:bold;color:#1e3a5f}@media print{body{margin:.5rem auto;max-width:100%}.card{break-inside:avoid}}`;
  const cls = (s: number) => s >= 80 ? "s-hi" : s >= 60 ? "s-mid" : "s-lo";
  const starHtml = (q: AnalysisResult["candidates"][number]["questionsEntretien"][number]) => `<div class="star-q"><div><span class="star-label">Situation :</span> ${q.situation}</div><div><span class="star-label">Tâche :</span> ${q.tache}</div><div><span class="star-label">Action :</span> ${q.action}</div><div><span class="star-label">Résultat :</span> ${q.resultat}</div></div>`;
  const body = `
<h1>Fiche candidat — ${c.name}</h1>
<p><strong>Poste visé :</strong> ${jobTitle || "—"}</p>
<p><strong>${c.title}</strong></p>
<p>
  Score global <span class="score ${cls(c.scoreGlobal)}">${c.scoreGlobal}/100</span>
  · CV <span class="score ${cls(c.scoreCv)}">${c.scoreCv}</span>
  · Lettre <span class="score ${cls(c.scoreCoverLetter)}">${c.scoreCoverLetter}</span>
</p>
<p><em>${c.commentaireIA}</em></p>

<div class="card">
  <h2>Détail du scoring</h2>
  <span class="kpi">Expérience : ${c.breakdown.experience}/100</span>
  <span class="kpi">Hard skills : ${c.breakdown.hardSkills}/100</span>
  <span class="kpi">Soft skills : ${c.breakdown.softSkills}/100</span>
  <span class="kpi">Lettre : ${c.breakdown.coverLetter}/100</span>
  <span class="kpi">Adéquation : ${c.breakdown.fit}/100</span>
</div>

<div class="card">
  <div class="grid">
    <div>
      <h3 class="pf">✓ Points forts</h3>
      <ul>${c.cvAnalysis.pointsForts.map(p => `<li>${p}</li>`).join("")}</ul>
    </div>
    <div>
      <h3 class="pa">⚠ Points d'attention</h3>
      <ul>${c.cvAnalysis.pointsFaibles.map(p => `<li>${p}</li>`).join("")}</ul>
    </div>
  </div>
</div>

<div class="card">
  <h2>Extraction du CV</h2>
  <p><strong>Expériences :</strong></p>
  <ul>${c.cvAnalysis.experiences.map(e => `<li>${e}</li>`).join("")}</ul>
  <p><strong>Formations :</strong></p>
  <ul>${c.cvAnalysis.formations.map(e => `<li>${e}</li>`).join("")}</ul>
  <p><strong>Compétences :</strong> ${c.cvAnalysis.competences.join(" • ")}</p>
</div>

<div class="card">
  <h2>Lettre de motivation <span class="score ${cls(c.scoreCoverLetter)}">${c.scoreCoverLetter}/100</span></h2>
  <p>${c.coverLetterAnalysis.synthese}</p>
  <p>
    <span class="kpi">Accroche : ${c.coverLetterAnalysis.scoreAccroche}</span>
    <span class="kpi">Perso. : ${c.coverLetterAnalysis.scorePersonnalisation}</span>
    <span class="kpi">Motivations : ${c.coverLetterAnalysis.scoreMotivations}</span>
    <span class="kpi">Rédaction : ${c.coverLetterAnalysis.scoreRedaction}</span>
    <span class="kpi">Pertinence : ${c.coverLetterAnalysis.scorePertinence}</span>
  </p>
  <div class="grid">
    <div><strong class="pf">Points forts</strong><ul>${c.coverLetterAnalysis.pointsForts.map(p => `<li>${p}</li>`).join("")}</ul></div>
    <div><strong class="pa">Axes d'amélioration</strong><ul>${c.coverLetterAnalysis.axesAmelioration.map(p => `<li>${p}</li>`).join("")}</ul></div>
  </div>
</div>

<div class="card">
  <h2>Matching avec la fiche de poste</h2>
  <ul>${c.matching.map(m => `<li>${m}</li>`).join("")}</ul>
</div>

<div class="card">
  <h2>Questions d'entretien suggérées (STAR)</h2>
  ${c.questionsEntretien.map((q, idx) => `<p><strong>Question ${idx + 1}</strong></p>${starHtml(q)}`).join("")}
</div>

<hr><p style="font-size:.75rem;color:#64748b">Généré par Mak.Agency — Analyseur Multi-CV IA</p>`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>Fiche ${c.name}</title><style>${css}</style></head><body>${body}</body></html>`;
}


