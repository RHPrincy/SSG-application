import { useState, useRef, useEffect, FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Scale, Upload, FileText, Sparkles, Send, Loader2, X, AlertTriangle,
  CheckCircle2, FileSearch, FilePlus2, Download, MessageSquare, Shield,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { parseFileToText } from "@/lib/fileParsers";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;

type ChatMessage = { role: "user" | "assistant"; content: string };
type ChatDoc = { name: string; text: string };

const LEXORA_INTRO =
  "Bonjour, je suis **Lexora**, votre assistant IA juridique spécialisé en droit français des affaires, droit du numérique / RGPD et droit de la consommation.\n\nJe peux **analyser vos documents**, **extraire les clauses clés**, **identifier les risques** et **synthétiser la jurisprudence**.\n\n⚠️ Je ne me substitue pas à un avocat — mes analyses sont des aides à la décision documentaires.\n\n👉 **Téléchargez un premier document** ou posez-moi directement votre question.";

const DOC_TEMPLATES = [
  { value: "CGV B2B", label: "CGV — Conditions Générales de Vente B2B" },
  { value: "CGV B2C", label: "CGV — Conditions Générales de Vente B2C" },
  { value: "Mentions légales", label: "Mentions légales (site web)" },
  { value: "Politique de confidentialité RGPD", label: "Politique de confidentialité RGPD" },
  { value: "Contrat de prestation de services", label: "Contrat de prestation de services" },
  { value: "NDA (Accord de confidentialité)", label: "NDA — Accord de confidentialité" },
  { value: "Contrat de cession de droits", label: "Contrat de cession de droits d'auteur" },
  { value: "Conditions d'utilisation (CGU)", label: "Conditions générales d'utilisation (CGU)" },
  { value: "Contrat d'apporteur d'affaires", label: "Contrat d'apporteur d'affaires" },
  { value: "Contrat d'influence", label: "Contrat d'influence (créateur de contenu)" },
];

export default function AssistantIAJuridique() {
  const [tab, setTab] = useState("chat");

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Lexora — Assistant IA Juridique pour avocats & juristes | Mak.Agency</title>
        <meta
          name="description"
          content="Lexora, l'assistant IA juridique français : chat expert, analyse de contrats (PDF/DOCX), génération de documents (CGV, NDA, mentions légales). Droit des affaires, numérique, RGPD."
        />
        <link rel="canonical" href="https://www.mak.agency/assistant-ia-juridique" />
      </Helmet>

      <Navbar />

      <main className="pt-24 pb-16">
        {/* HERO */}
        <section className="container mb-10">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4 gap-1.5">
              <Scale className="size-3.5" /> Assistant IA Juridique
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              <span className="text-primary">Lexora</span> — votre collaborateur juridique IA
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Analyse de contrats, recherche dans vos dossiers, génération de documents conformes au droit français.
              Conçu pour les avocats, juristes d'entreprise et dirigeants.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {["Droit des affaires", "Contrats commerciaux", "RGPD & Loi IA", "Cybersécurité", "E-commerce", "Concurrence déloyale"].map(
                (t) => (
                  <Badge key={t} variant="outline" className="font-normal">{t}</Badge>
                )
              )}
            </div>
          </div>
        </section>

        {/* TABS */}
        <section className="container px-2 sm:px-4 md:px-8">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="flex md:grid w-full md:max-w-2xl md:grid-cols-3 h-auto p-1.5 gap-1 overflow-x-auto md:overflow-visible">
              <TabsTrigger value="chat" className="gap-2 py-2.5 flex-shrink-0 whitespace-nowrap">
                <MessageSquare className="size-4 shrink-0" /> Chat expert
              </TabsTrigger>
              <TabsTrigger value="analyse" className="gap-2 py-2.5 flex-shrink-0 whitespace-nowrap">
                <FileSearch className="size-4 shrink-0" /> Analyse de contrat
              </TabsTrigger>
              <TabsTrigger value="generation" className="gap-2 py-2.5 flex-shrink-0 whitespace-nowrap">
                <FilePlus2 className="size-4 shrink-0" /> Génération
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chat" className="mt-6"><ChatTab /></TabsContent>
            <TabsContent value="analyse" className="mt-6"><AnalyseTab /></TabsContent>
            <TabsContent value="generation" className="mt-6"><GenerationTab /></TabsContent>
          </Tabs>
        </section>

        {/* DISCLAIMER */}
        <section className="container mt-12">
          <Card className="p-5 bg-muted/40 border-muted">
            <div className="flex gap-3 text-sm text-muted-foreground">
              <Shield className="size-5 text-primary shrink-0 mt-0.5" />
              <p>
                <strong className="text-foreground">Avertissement :</strong> Lexora est un outil d'aide à la décision documentaire.
                Les analyses, synthèses et documents générés ne se substituent pas à l'avis d'un avocat. Vérifiez systématiquement
                avant tout usage juridique opposable.
              </p>
            </div>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/* =========================================================
   CHAT TAB — Streaming + documents context
   ========================================================= */
function ChatTab() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: LEXORA_INTRO },
  ]);
  const [input, setInput] = useState("");
  const [docs, setDocs] = useState<ChatDoc[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function handleFiles(files: FileList | null) {
    if (!files) return;
    for (const f of Array.from(files)) {
      try {
        toast.loading(`Lecture de ${f.name}…`, { id: f.name });
        const text = await parseFileToText(f);
        setDocs((d) => [...d, { name: f.name, text }]);
        toast.success(`${f.name} ajouté au contexte`, { id: f.name });
      } catch (e) {
        toast.error(`Erreur sur ${f.name}: ${e instanceof Error ? e.message : "inconnu"}`, { id: f.name });
      }
    }
  }

  async function send(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    // Optimistic empty assistant message we'll fill via streaming
    setMessages((m) => [...m, { role: "assistant", content: "" }]);

    try {
      const resp = await fetch(`${SUPABASE_URL}/functions/v1/lexora-chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, documents: docs }),
      });

      if (!resp.ok || !resp.body) {
        const errJson = await resp.json().catch(() => ({}));
        throw new Error(errJson.error || `HTTP ${resp.status}`);
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let assistantText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const data = trimmed.slice(5).trim();
          if (data === "[DONE]") continue;
          try {
            const json = JSON.parse(data);
            const delta = json?.choices?.[0]?.delta?.content;
            if (delta) {
              assistantText += delta;
              setMessages((m) => {
                const copy = [...m];
                copy[copy.length - 1] = { role: "assistant", content: assistantText };
                return copy;
              });
            }
          } catch { /* ignore parse errors on partial chunks */ }
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erreur inconnue";
      toast.error(msg);
      setMessages((m) => {
        const copy = [...m];
        if (copy[copy.length - 1].role === "assistant" && copy[copy.length - 1].content === "") {
          copy.pop();
        }
        return copy;
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="overflow-hidden">
      {/* Document chips */}
      {docs.length > 0 && (
        <div className="px-4 py-3 border-b bg-muted/30 flex flex-wrap gap-2">
          {docs.map((d, i) => (
            <Badge key={i} variant="secondary" className="gap-1.5 pl-2.5 pr-1.5 py-1.5">
              <FileText className="size-3.5" />
              <span className="max-w-[200px] truncate">{d.name}</span>
              <button
                type="button"
                onClick={() => setDocs((arr) => arr.filter((_, idx) => idx !== i))}
                className="ml-1 hover:bg-background/60 rounded p-0.5"
                aria-label="Retirer"
              >
                <X className="size-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      <div ref={scrollRef} className="h-[520px] overflow-y-auto">
        <div className="p-3 sm:p-6 space-y-5">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-2 sm:gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
              {m.role === "assistant" && (
                <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Scale className="size-4 text-primary" />
                </div>
              )}
              <div
                className={
                  m.role === "user"
                    ? "max-w-[85%] rounded-2xl rounded-tr-sm bg-primary text-primary-foreground px-4 py-2.5 text-sm"
                    : "max-w-[90%] text-sm min-w-0"
                }
              >
                {m.role === "user" ? (
                  <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
                ) : m.content === "" ? (
                  <Loader2 className="size-4 animate-spin text-muted-foreground" />
                ) : (
                  <div className="prose prose-sm max-w-none break-words prose-headings:font-semibold prose-p:leading-relaxed prose-table:text-xs prose-th:bg-muted prose-th:font-semibold prose-td:py-1.5 prose-td:px-2 prose-th:py-1.5 prose-th:px-2 prose-table:border prose-table:border-border [&_table]:border-collapse [&_td]:border [&_th]:border [&_td]:border-border [&_th]:border-border [&_pre]:overflow-x-auto">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={send} className="border-t bg-background p-3">
        <div className="flex items-end gap-2">
          <label className="cursor-pointer">
            <input
              type="file"
              multiple
              accept=".pdf,.docx,.txt"
              className="hidden"
              onChange={(e) => { handleFiles(e.target.files); e.currentTarget.value = ""; }}
            />
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-input hover:bg-accent transition-colors" title="Joindre un document">
              <Upload className="size-4" />
            </span>
          </label>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Posez votre question juridique ou demandez une analyse…"
            className="min-h-[44px] max-h-32 resize-none"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(e as any); }
            }}
          />
          <Button type="submit" size="icon" disabled={loading || !input.trim()}>
            {loading ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground mt-2 pl-1">
          PDF / DOCX / TXT — les documents sont envoyés à chaque message pour contexte.
        </p>
      </form>
    </Card>
  );
}

/* =========================================================
   ANALYSE CONTRAT TAB
   ========================================================= */
type ContractAnalysis = {
  synthese: string;
  typeContrat: string;
  parties: string[];
  scoreEquilibre: number;
  niveauRisque: string;
  clausesCles: { titre: string; article: string; contenu: string; evaluation: string; commentaire: string }[];
  risques: { intitule: string; gravite: string; description: string; fondementJuridique: string }[];
  clausesManquantes: string[];
  recommandations: { priorite: string; action: string }[];
  obligationsParties: { partie: string; obligations: string[] }[];
  delaisCles: { type: string; duree: string; article: string }[];
  questionsSuivi: string[];
};

function AnalyseTab() {
  const [fileName, setFileName] = useState("");
  const [text, setText] = useState("");
  const [perspective, setPerspective] = useState("neutre");
  const [focus, setFocus] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ContractAnalysis | null>(null);

  async function handleFile(f?: File) {
    if (!f) return;
    try {
      toast.loading("Lecture du document…", { id: "parse" });
      const t = await parseFileToText(f);
      setText(t);
      setFileName(f.name);
      toast.success(`${f.name} chargé (${t.length.toLocaleString()} caractères)`, { id: "parse" });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Erreur de lecture", { id: "parse" });
    }
  }

  async function analyse() {
    if (text.trim().length < 50) {
      toast.error("Document trop court ou vide.");
      return;
    }
    setLoading(true);
    setAnalysis(null);
    try {
      const resp = await fetch(`${SUPABASE_URL}/functions/v1/lexora-analyze-contract`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentName: fileName || "Contrat",
          documentText: text,
          perspective,
          focus: focus || undefined,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      setAnalysis(data.analysis);
      toast.success("Analyse terminée");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-[420px_1fr] gap-6">
      {/* Input panel */}
      <Card className="p-5 h-fit lg:sticky lg:top-24">
        <h2 className="font-semibold mb-4 flex items-center gap-2"><FileSearch className="size-4 text-primary" /> Document à analyser</h2>

        <label className="block mb-3">
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0] || undefined)}
          />
          <span className="flex items-center justify-center gap-2 h-24 rounded-lg border-2 border-dashed border-muted-foreground/30 hover:border-primary/60 hover:bg-accent/50 cursor-pointer transition-colors text-sm text-muted-foreground">
            <Upload className="size-4" />
            {fileName || "Glissez un PDF / DOCX ou cliquez"}
          </span>
        </label>

        <div className="space-y-3">
          <div>
            <Label className="text-xs">Ou collez le texte du contrat</Label>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Texte intégral du contrat…"
              className="min-h-[140px] mt-1.5 text-xs font-mono"
            />
            {text && (
              <p className="text-[11px] text-muted-foreground mt-1">{text.length.toLocaleString()} caractères</p>
            )}
          </div>

          <div>
            <Label className="text-xs">Perspective d'analyse</Label>
            <Select value={perspective} onValueChange={setPerspective}>
              <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="neutre">Neutre / équilibrée</SelectItem>
                <SelectItem value="partie cliente / acheteuse">Côté client / acheteur</SelectItem>
                <SelectItem value="partie prestataire / vendeuse">Côté prestataire / vendeur</SelectItem>
                <SelectItem value="employeur">Côté employeur</SelectItem>
                <SelectItem value="salarié">Côté salarié</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-xs">Points à examiner en priorité (optionnel)</Label>
            <Input
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
              placeholder="ex: non-concurrence, RGPD, résiliation…"
              className="mt-1.5"
            />
          </div>
        </div>

        <Button onClick={analyse} disabled={loading} className="w-full mt-5" size="lg">
          {loading ? <><Loader2 className="size-4 animate-spin" /> Analyse en cours…</> : <><Sparkles className="size-4" /> Analyser le contrat</>}
        </Button>
      </Card>

      {/* Result panel */}
      <div className="min-w-0">
        {!analysis && !loading && (
          <Card className="p-10 text-center text-muted-foreground">
            <FileSearch className="size-12 mx-auto mb-4 opacity-30" />
            <p>Chargez un contrat puis lancez l'analyse.</p>
          </Card>
        )}
        {loading && (
          <Card className="p-10 text-center">
            <Loader2 className="size-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-sm text-muted-foreground">Lexora analyse votre contrat (cela peut prendre 20-40 secondes)…</p>
          </Card>
        )}
        {analysis && <AnalysisView a={analysis} />}
      </div>
    </div>
  );
}

function riskColor(level: string) {
  const l = level.toLowerCase();
  if (l.includes("critique") || l.includes("élev")) return "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-300";
  if (l.includes("modér")) return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300";
  return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300";
}
function evalColor(e: string) {
  const l = e.toLowerCase();
  if (l.includes("abusiv") || l.includes("défavorable")) return "text-red-600";
  if (l.includes("favorable")) return "text-emerald-600";
  return "text-muted-foreground";
}

function AnalysisView({ a }: { a: ContractAnalysis }) {
  return (
    <div className="space-y-5">
      {/* Header KPIs */}
      <Card className="p-5">
        <div className="flex flex-wrap items-start gap-4 justify-between mb-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Type de contrat</p>
            <h3 className="text-lg font-semibold">{a.typeContrat}</h3>
            <p className="text-xs text-muted-foreground mt-1">Parties : {a.parties?.join(" • ")}</p>
          </div>
          <div className="flex gap-3">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{a.scoreEquilibre}<span className="text-base text-muted-foreground">/100</span></div>
              <p className="text-[11px] text-muted-foreground uppercase tracking-wide">Équilibre</p>
            </div>
            <div className="text-center">
              <Badge className={`text-sm py-1.5 px-3 ${riskColor(a.niveauRisque)}`} variant="outline">{a.niveauRisque}</Badge>
              <p className="text-[11px] text-muted-foreground uppercase tracking-wide mt-1">Risque</p>
            </div>
          </div>
        </div>
        <p className="text-sm leading-relaxed">{a.synthese}</p>
      </Card>

      {/* Clauses clés */}
      <Card className="p-5">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><FileText className="size-4 text-primary" /> Clauses clés</h3>
        <div className="space-y-3">
          {a.clausesCles?.map((c, i) => (
            <div key={i} className="border-l-2 border-primary/30 pl-4 py-1">
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <h4 className="font-medium">{c.titre}</h4>
                <span className="text-xs text-muted-foreground">{c.article}</span>
                <span className={`text-xs font-medium ml-auto ${evalColor(c.evaluation)}`}>{c.evaluation}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">{c.contenu}</p>
              <p className="text-xs italic">{c.commentaire}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Risques */}
      <Card className="p-5">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><AlertTriangle className="size-4 text-amber-600" /> Risques identifiés</h3>
        <div className="space-y-3">
          {a.risques?.map((r, i) => (
            <div key={i} className={`rounded-md border p-3 ${riskColor(r.gravite)}`}>
              <div className="flex items-center justify-between gap-2 mb-1">
                <h4 className="font-medium text-sm">{r.intitule}</h4>
                <Badge variant="outline" className="bg-background/60 text-foreground text-[10px]">{r.gravite}</Badge>
              </div>
              <p className="text-xs mb-1 text-foreground/80">{r.description}</p>
              <p className="text-[11px] italic opacity-80">📖 {r.fondementJuridique}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Two columns */}
      <div className="grid md:grid-cols-2 gap-5">
        <Card className="p-5">
          <h3 className="font-semibold mb-3 text-sm">Clauses manquantes</h3>
          <ul className="space-y-2 text-sm">
            {a.clausesManquantes?.map((c, i) => (
              <li key={i} className="flex gap-2"><X className="size-4 text-red-500 shrink-0 mt-0.5" /><span>{c}</span></li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold mb-3 text-sm">Délais clés</h3>
          <div className="space-y-2">
            {a.delaisCles?.map((d, i) => (
              <div key={i} className="flex items-baseline justify-between text-sm border-b last:border-0 pb-1.5">
                <span>{d.type}</span>
                <span className="font-medium">{d.duree}</span>
                <span className="text-xs text-muted-foreground ml-2">{d.article}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Obligations */}
      <Card className="p-5">
        <h3 className="font-semibold mb-3 text-sm">Obligations des parties</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {a.obligationsParties?.map((p, i) => (
            <div key={i}>
              <h4 className="text-sm font-medium text-primary mb-2">{p.partie}</h4>
              <ul className="space-y-1.5 text-sm">
                {p.obligations.map((o, j) => (
                  <li key={j} className="flex gap-2"><CheckCircle2 className="size-3.5 text-emerald-600 shrink-0 mt-0.5" /><span>{o}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      {/* Recommandations */}
      <Card className="p-5">
        <h3 className="font-semibold mb-3 text-sm flex items-center gap-2"><Sparkles className="size-4 text-primary" /> Recommandations</h3>
        <div className="space-y-2">
          {a.recommandations?.map((r, i) => (
            <div key={i} className="flex items-start gap-3 text-sm">
              <Badge variant={r.priorite === "Haute" ? "destructive" : "secondary"} className="text-[10px] mt-0.5">{r.priorite}</Badge>
              <p>{r.action}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Questions suivi */}
      {a.questionsSuivi && a.questionsSuivi.length > 0 && (
        <Card className="p-5 bg-primary/5 border-primary/20">
          <h3 className="font-semibold mb-3 text-sm">Pour aller plus loin</h3>
          <ul className="space-y-2 text-sm">
            {a.questionsSuivi.map((q, i) => (
              <li key={i}>👉 {q}</li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}

/* =========================================================
   GENERATION TAB
   ========================================================= */
type GeneratedDoc = {
  titre: string;
  preambule: string;
  articles: { numero: string; titre: string; contenu: string }[];
  clausesFinales: string;
  signature: string;
  mentionsLegalesRappel: string[];
  recommandations: string[];
};

function GenerationTab() {
  const [documentType, setDocumentType] = useState(DOC_TEMPLATES[0].value);
  const [context, setContext] = useState("");
  const [parties, setParties] = useState("");
  const [duree, setDuree] = useState("");
  const [remuneration, setRemuneration] = useState("");
  const [juridiction, setJuridiction] = useState("Tribunaux français compétents");
  const [optionsSpecifiques, setOptionsSpecifiques] = useState("");
  const [loading, setLoading] = useState(false);
  const [doc, setDoc] = useState<GeneratedDoc | null>(null);

  async function generate() {
    if (!context.trim()) { toast.error("Décrivez le contexte / besoin."); return; }
    setLoading(true);
    setDoc(null);
    try {
      const resp = await fetch(`${SUPABASE_URL}/functions/v1/lexora-generate-document`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documentType, context, parties, duree, remuneration, juridiction, optionsSpecifiques }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      setDoc(data.document);
      toast.success("Document généré");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }

  function buildHtml(d: GeneratedDoc): string {
    const articles = d.articles.map(
      (a) => `<h2>Article ${a.numero} — ${escapeHtml(a.titre)}</h2><div>${escapeHtml(a.contenu).replace(/\n/g, "<br/>")}</div>`
    ).join("");
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHtml(d.titre)}</title>
<style>body{font-family:Georgia,serif;max-width:800px;margin:40px auto;padding:0 20px;line-height:1.6;color:#111}h1{text-align:center;font-size:22px;margin-bottom:30px}h2{font-size:14px;margin-top:24px;text-transform:uppercase;border-bottom:1px solid #ddd;padding-bottom:4px}.preambule,.final{font-style:italic;margin:20px 0;padding:12px;background:#f7f7f7;border-left:3px solid #3B82F6}.signature{margin-top:50px;white-space:pre-line}</style>
</head><body>
<h1>${escapeHtml(d.titre)}</h1>
<div class="preambule">${escapeHtml(d.preambule).replace(/\n/g, "<br/>")}</div>
${articles}
<h2>Clauses finales</h2><div>${escapeHtml(d.clausesFinales).replace(/\n/g, "<br/>")}</div>
<div class="signature">${escapeHtml(d.signature)}</div>
</body></html>`;
  }

  function escapeHtml(s: string) {
    return (s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
  }

  function downloadWord() {
    if (!doc) return;
    const blob = new Blob([buildHtml(doc)], { type: "application/msword" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${doc.titre.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.doc`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function printPdf() {
    if (!doc) return;
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(buildHtml(doc));
    w.document.close();
    setTimeout(() => w.print(), 300);
  }

  return (
    <div className="grid lg:grid-cols-[420px_1fr] gap-6">
      <Card className="p-5 h-fit lg:sticky lg:top-24">
        <h2 className="font-semibold mb-4 flex items-center gap-2"><FilePlus2 className="size-4 text-primary" /> Document à générer</h2>

        <div className="space-y-3">
          <div>
            <Label className="text-xs">Type de document</Label>
            <Select value={documentType} onValueChange={setDocumentType}>
              <SelectTrigger className="mt-1.5"><SelectValue /></SelectTrigger>
              <SelectContent>
                {DOC_TEMPLATES.map((d) => <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-xs">Contexte / objet *</Label>
            <Textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Ex: agence web qui vend des prestations de développement à des PME françaises…"
              className="min-h-[100px] mt-1.5"
            />
          </div>

          <div>
            <Label className="text-xs">Parties</Label>
            <Input value={parties} onChange={(e) => setParties(e.target.value)} placeholder="Ex: Mak.Agency SAS / Client" className="mt-1.5" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs">Durée</Label>
              <Input value={duree} onChange={(e) => setDuree(e.target.value)} placeholder="12 mois" className="mt-1.5" />
            </div>
            <div>
              <Label className="text-xs">Rémunération</Label>
              <Input value={remuneration} onChange={(e) => setRemuneration(e.target.value)} placeholder="Forfait, TJM…" className="mt-1.5" />
            </div>
          </div>

          <div>
            <Label className="text-xs">Juridiction</Label>
            <Input value={juridiction} onChange={(e) => setJuridiction(e.target.value)} className="mt-1.5" />
          </div>

          <div>
            <Label className="text-xs">Options spécifiques</Label>
            <Textarea
              value={optionsSpecifiques}
              onChange={(e) => setOptionsSpecifiques(e.target.value)}
              placeholder="Ex: clause de non-concurrence 2 ans, RGPD DPA, propriété intellectuelle cédée…"
              className="min-h-[70px] mt-1.5"
            />
          </div>
        </div>

        <Button onClick={generate} disabled={loading} className="w-full mt-5" size="lg">
          {loading ? <><Loader2 className="size-4 animate-spin" /> Génération…</> : <><Sparkles className="size-4" /> Générer le document</>}
        </Button>
      </Card>

      <div className="min-w-0">
        {!doc && !loading && (
          <Card className="p-10 text-center text-muted-foreground">
            <FilePlus2 className="size-12 mx-auto mb-4 opacity-30" />
            <p>Choisissez un type de document et décrivez votre besoin.</p>
          </Card>
        )}
        {loading && (
          <Card className="p-10 text-center">
            <Loader2 className="size-8 animate-spin mx-auto mb-4 text-primary" />
            <p className="text-sm text-muted-foreground">Lexora rédige votre document (20-40 sec)…</p>
          </Card>
        )}
        {doc && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 justify-end">
              <Button variant="outline" size="sm" onClick={downloadWord}><Download className="size-4" /> Word (.doc)</Button>
              <Button variant="outline" size="sm" onClick={printPdf}><Download className="size-4" /> PDF (impression)</Button>
            </div>

            <Card className="p-8">
              <h1 className="text-2xl font-bold text-center mb-6">{doc.titre}</h1>
              <div className="bg-muted/40 border-l-2 border-primary p-4 italic text-sm mb-6 whitespace-pre-line">
                {doc.preambule}
              </div>
              {doc.articles.map((a, i) => (
                <div key={i} className="mb-5">
                  <h2 className="text-sm font-bold uppercase tracking-wide border-b pb-1 mb-2">
                    Article {a.numero} — {a.titre}
                  </h2>
                  <div className="text-sm leading-relaxed whitespace-pre-line">{a.contenu}</div>
                </div>
              ))}
              <div className="mt-8">
                <h2 className="text-sm font-bold uppercase tracking-wide border-b pb-1 mb-2">Clauses finales</h2>
                <div className="text-sm leading-relaxed whitespace-pre-line">{doc.clausesFinales}</div>
              </div>
              <div className="mt-10 text-sm whitespace-pre-line">{doc.signature}</div>
            </Card>

            {doc.mentionsLegalesRappel?.length > 0 && (
              <Card className="p-5 bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900">
                <h3 className="font-semibold mb-2 text-sm flex items-center gap-2"><AlertTriangle className="size-4 text-amber-600" /> Mentions obligatoires à vérifier</h3>
                <ul className="space-y-1 text-sm">
                  {doc.mentionsLegalesRappel.map((m, i) => <li key={i}>• {m}</li>)}
                </ul>
              </Card>
            )}

            {doc.recommandations?.length > 0 && (
              <Card className="p-5 bg-primary/5 border-primary/20">
                <h3 className="font-semibold mb-2 text-sm flex items-center gap-2"><Sparkles className="size-4 text-primary" /> Recommandations</h3>
                <ul className="space-y-1 text-sm">
                  {doc.recommandations.map((r, i) => <li key={i}>✅ {r}</li>)}
                </ul>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
