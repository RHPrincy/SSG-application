import { useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import SuiteNav from "@/components/SuiteNav";
import PrivacyBanner from "@/components/PrivacyBanner";
import { Loader2, Sparkles, FileDown, FileText, Pencil, RefreshCw, Wand2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type FormState = {
  title: string;
  company: string;
  location: string;
  contract: string;
  experience: string;
  sector: string;
  romeCode: string;
  description: string;
  salaryMin: string;
  salaryMax: string;
  remote: boolean;
  management: boolean;
  travel: boolean;
  languages: boolean;
  missions: string;
  hardSkillsInput: string;
  softSkillsInput: string;
};

type Fiche = {
  identification: { intitule: string; codeRome: string; service: string; lieu: string; date: string };
  rattachement: string;
  missionsPrincipales: string[];
  activitesSecondaires: string[];
  hardSkills: string[];
  softSkills: string[];
  profilFormation: { formation: string; experience: string; qualites: string[] };
  conditionsEmploi: { contrat: string; remuneration: string; lieuTravail: string; avantages: string[] };
};

const empty: FormState = {
  title: "", company: "", location: "", contract: "", experience: "", sector: "",
  romeCode: "", description: "", salaryMin: "", salaryMax: "",
  remote: false, management: false, travel: false, languages: false,
  missions: "", hardSkillsInput: "", softSkillsInput: "",
};

const presets: Record<string, Partial<FormState>> = {
  "Développeur Full Stack": {
    title: "Développeur Full Stack",
    sector: "IT",
    contract: "CDI",
    experience: "3-5 ans",
    location: "Hybride",
    salaryMin: "45000", salaryMax: "60000",
    description: "Rejoignez une équipe produit pour développer une plateforme SaaS en React/Node.js, contribuer à l'architecture et accompagner la montée en compétences des juniors.",
    remote: true,
  },
  "Responsable Marketing": {
    title: "Responsable Marketing",
    sector: "Marketing",
    contract: "CDI",
    experience: "5-10 ans",
    location: "Paris",
    salaryMin: "55000", salaryMax: "70000",
    description: "Pilotez la stratégie marketing B2B (acquisition, contenu, événementiel), encadrez une équipe de 4 personnes et travaillez en étroite collaboration avec le commercial.",
    management: true,
  },
  "Chef de projet": {
    title: "Chef de projet",
    sector: "Industrie",
    contract: "CDI",
    experience: "3-5 ans",
    location: "Lyon",
    salaryMin: "42000", salaryMax: "55000",
    description: "Pilotage de projets industriels transverses, coordination des parties prenantes, suivi budgétaire et reporting direction.",
    travel: true,
  },
};

export default function GenerateurFichePoste() {
  const [form, setForm] = useState<FormState>(empty);
  const [loading, setLoading] = useState(false);
  const [fiche, setFiche] = useState<Fiche | null>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const ficheRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const applyPreset = (name: keyof typeof presets) => {
    setForm({ ...empty, ...presets[name] });
    setFiche(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const generate = async () => {
    if (!form.title.trim()) {
      toast({ title: "Intitulé requis", description: "Merci de renseigner l'intitulé du poste.", variant: "destructive" });
      return;
    }
    if (form.salaryMin && form.salaryMax && Number(form.salaryMin) > Number(form.salaryMax)) {
      toast({ title: "Rémunération incohérente", description: "Le minimum doit être ≤ au maximum.", variant: "destructive" });
      return;
    }
    setLoading(true);
    setFiche(null);
    try {
      const { data, error } = await supabase.functions.invoke("generate-job-description", { body: form });
      if (error) throw error;
      if ((data as any)?.error) throw new Error((data as any).error);
      setFiche((data as any).fiche as Fiche);
      setTimeout(() => ficheRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Une erreur est survenue.";
      toast({ title: "Génération impossible", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const exportPDF = () => window.print();

  const exportWord = () => {
    if (!fiche) return;
    const html = ficheRef.current?.innerHTML ?? "";
    const doc = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset="utf-8"><title>Fiche de poste</title></head><body>${html}</body></html>`;
    const blob = new Blob(["\ufeff", doc], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fiche-poste-${(fiche.identification?.intitule || "poste").replace(/\s+/g, "-").toLowerCase()}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setForm(empty);
    setFiche(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Générateur de Fiche de Poste IA – Gratuit | Mak.Agency</title>
        <meta name="description" content="Générez une fiche de poste professionnelle, structurée et conforme aux standards français en quelques secondes grâce à l'IA. Gratuit et instantané." />
        <link rel="canonical" href="https://www.mak.agency/generateur-fiche-poste" />
      </Helmet>

      <Navbar />

      {/* Nav entre outils RH */}
      <div className="container mx-auto px-4 pt-20 print:hidden">
        <div className="max-w-4xl mx-auto">
          <SuiteNav />
          <PrivacyBanner variant="compact" className="mt-4" />
        </div>
      </div>

      {/* Hero */}
      <section className="gradient-hero text-primary-foreground py-16 md:py-20 print:hidden">
        <div className="container max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue/20 border border-blue/30 text-sm mb-5">
            <Sparkles className="w-4 h-4" /> Propulsé par l'IA — gratuit
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Générateur de Fiche de Poste IA</h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Créez une fiche de poste complète, structurée et professionnelle en moins de 30 secondes.
            Renseignez les informations clés, l'IA s'occupe du reste.
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="text-sm text-gray-400 self-center mr-2">Essayer avec :</span>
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
              <div className="grid md:grid-cols-2 gap-5">
                <Field label="Intitulé du poste *" htmlFor="title">
                  <Input id="title" value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Ex: Développeur Full Stack" />
                </Field>
                <Field label="Entreprise / Service" htmlFor="company">
                  <Input id="company" value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="Ex: Direction Tech" />
                </Field>

                <Field label="Lieu de travail" htmlFor="location">
                  <Select value={form.location} onValueChange={(v) => set("location", v)}>
                    <SelectTrigger id="location"><SelectValue placeholder="Choisir un lieu" /></SelectTrigger>
                    <SelectContent>
                      {["Paris", "Lyon", "Marseille", "Bordeaux", "Toulouse", "Nantes", "Remote", "Hybride", "Autre"].map((l) => (
                        <SelectItem key={l} value={l}>{l}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Type de contrat" htmlFor="contract">
                  <Select value={form.contract} onValueChange={(v) => set("contract", v)}>
                    <SelectTrigger id="contract"><SelectValue placeholder="Choisir un contrat" /></SelectTrigger>
                    <SelectContent>
                      {["CDI", "CDD", "Alternance", "Stage", "Freelance"].map((l) => (
                        <SelectItem key={l} value={l}>{l}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Niveau d'expérience" htmlFor="experience">
                  <Select value={form.experience} onValueChange={(v) => set("experience", v)}>
                    <SelectTrigger id="experience"><SelectValue placeholder="Choisir un niveau" /></SelectTrigger>
                    <SelectContent>
                      {["Débutant", "1-3 ans", "3-5 ans", "5-10 ans", "Expert"].map((l) => (
                        <SelectItem key={l} value={l}>{l}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Secteur d'activité" htmlFor="sector">
                  <Select value={form.sector} onValueChange={(v) => set("sector", v)}>
                    <SelectTrigger id="sector"><SelectValue placeholder="Choisir un secteur" /></SelectTrigger>
                    <SelectContent>
                      {["IT", "Marketing", "Finance", "Santé", "Industrie", "Commerce", "RH", "Éducation", "BTP", "Autre"].map((l) => (
                        <SelectItem key={l} value={l}>{l}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Code ROME (optionnel)" htmlFor="rome">
                  <Input id="rome" value={form.romeCode} onChange={(e) => set("romeCode", e.target.value)} placeholder="Ex: M1805" />
                </Field>

                <div className="grid grid-cols-2 gap-3">
                  <Field label="Salaire min (€/an)" htmlFor="smin">
                    <Input id="smin" type="number" value={form.salaryMin} onChange={(e) => set("salaryMin", e.target.value)} placeholder="45000" />
                  </Field>
                  <Field label="Salaire max (€/an)" htmlFor="smax">
                    <Input id="smax" type="number" value={form.salaryMax} onChange={(e) => set("salaryMax", e.target.value)} placeholder="60000" />
                  </Field>
                </div>
              </div>

              <Field label="Description / contexte" htmlFor="desc">
                <Textarea id="desc" rows={4} value={form.description} onChange={(e) => set("description", e.target.value)}
                  placeholder="Décrivez les missions principales, l'environnement, les défis du poste..." />
              </Field>

              <Field label="Missions principales *" htmlFor="missions">
                <Textarea id="missions" rows={5} value={form.missions} onChange={(e) => set("missions", e.target.value)}
                  placeholder={"Décrivez les missions principales du poste, par exemple :\n- Piloter la stratégie marketing digitale\n- Manager une équipe de 3 personnes\n- Définir et suivre les KPIs"} />
              </Field>

              <Field label="Compétences techniques requises *" htmlFor="hardSkillsInput">
                <Textarea id="hardSkillsInput" rows={5} value={form.hardSkillsInput} onChange={(e) => set("hardSkillsInput", e.target.value)}
                  placeholder={"Listez les compétences techniques, par exemple :\n- Maîtrise de Google Analytics et Google Ads\n- SEO / SEA / SEM\n- CRM (Salesforce, HubSpot)"} />
              </Field>

              <Field label="Soft skills recherchés" htmlFor="softSkillsInput">
                <Textarea id="softSkillsInput" rows={5} value={form.softSkillsInput} onChange={(e) => set("softSkillsInput", e.target.value)}
                  placeholder={"Optionnel. Par exemple :\n- Leadership et capacité à fédérer\n- Esprit d'analyse et de synthèse\n- Excellente communication orale et écrite"} />
              </Field>

              <div>
                <Label className="block mb-3">Options supplémentaires</Label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <CheckRow checked={form.remote} onChange={(v) => set("remote", v)} label="Télétravail possible" />
                  <CheckRow checked={form.management} onChange={(v) => set("management", v)} label="Management d'équipe" />
                  <CheckRow checked={form.travel} onChange={(v) => set("travel", v)} label="Déplacements fréquents" />
                  <CheckRow checked={form.languages} onChange={(v) => set("languages", v)} label="Langues étrangères requises" />
                </div>
              </div>

              <Button onClick={generate} disabled={loading} variant="hero" size="lg" className="w-full text-base h-12">
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Génération en cours...</>
                ) : (
                  <><Wand2 className="w-5 h-5" /> Générer la fiche de poste avec l'IA</>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Result */}
      {(loading || fiche) && (
        <section className="pb-20">
          <div className="container max-w-4xl">
            {loading && (
              <Card className="shadow-card">
                <CardContent className="p-10 text-center space-y-3">
                  <Loader2 className="w-10 h-10 animate-spin text-blue mx-auto" />
                  <p className="text-muted-foreground">L'IA rédige votre fiche de poste...</p>
                </CardContent>
              </Card>
            )}
            {fiche && (
              <>
                <Card className="shadow-card print:shadow-none print:border-0">
                  <CardContent className="p-6 md:p-10" ref={ficheRef}>
                    <FicheView f={fiche} />
                  </CardContent>
                </Card>

                {/* Quick edit: regenerate without reloading */}
                <Card className="shadow-card mt-6 print:hidden">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-navy font-semibold">
                      <Wand2 className="w-4 h-4 text-blue" />
                      Affiner la fiche — modifiez puis régénérez
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <Field label="Missions principales" htmlFor="missions-quick">
                        <Textarea id="missions-quick" rows={5} value={form.missions}
                          onChange={(e) => set("missions", e.target.value)}
                          placeholder="- Piloter…&#10;- Manager…&#10;- Définir les KPIs" />
                      </Field>
                      <Field label="Compétences techniques" htmlFor="hard-quick">
                        <Textarea id="hard-quick" rows={5} value={form.hardSkillsInput}
                          onChange={(e) => set("hardSkillsInput", e.target.value)}
                          placeholder="- Google Analytics&#10;- SEO / SEA&#10;- CRM" />
                      </Field>
                      <Field label="Soft skills" htmlFor="soft-quick">
                        <Textarea id="soft-quick" rows={5} value={form.softSkillsInput}
                          onChange={(e) => set("softSkillsInput", e.target.value)}
                          placeholder="- Leadership&#10;- Analyse&#10;- Communication" />
                      </Field>
                    </div>
                    <Button onClick={generate} disabled={loading} variant="hero" className="w-full">
                      {loading ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Régénération en cours...</>
                      ) : (
                        <><RefreshCw className="w-4 h-4" /> Régénérer la fiche</>
                      )}
                    </Button>
                  </CardContent>
                </Card>

                <div className="mt-6 flex flex-wrap gap-3 justify-center print:hidden">
                  <Button onClick={exportPDF} variant="default"><FileDown className="w-4 h-4" /> Exporter en PDF</Button>
                  <Button onClick={exportWord} variant="outline"><FileText className="w-4 h-4" /> Exporter en Word</Button>
                  <Button onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth" })} variant="outline">
                    <Pencil className="w-4 h-4" /> Modifier tout le formulaire
                  </Button>
                  <Button onClick={reset} variant="ghost"><RefreshCw className="w-4 h-4" /> Nouvelle génération</Button>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      <div className="print:hidden"><Footer /></div>
    </div>
  );
}

// --- Sub-components ---

function Field({ label, htmlFor, children }: { label: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div>
      <Label htmlFor={htmlFor} className="block mb-1.5">{label}</Label>
      {children}
    </div>
  );
}

function CheckRow({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-center gap-2 p-3 rounded-lg border border-border hover:bg-secondary/50 cursor-pointer transition-colors">
      <Checkbox checked={checked} onCheckedChange={(v) => onChange(Boolean(v))} />
      <span className="text-sm">{label}</span>
    </label>
  );
}

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-7">
      <h2 className="text-lg md:text-xl font-bold text-navy mb-3 flex items-center gap-3">
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue text-primary-foreground text-sm">{n}</span>
        {title}
      </h2>
      <div className="text-foreground/90 leading-relaxed pl-10">{children}</div>
    </div>
  );
}

function Bullets({ items }: { items?: string[] }) {
  if (!items?.length) return <p className="text-muted-foreground italic">—</p>;
  return (
    <ul className="list-disc list-outside ml-5 space-y-1.5">
      {items.map((it, i) => <li key={i}>{it}</li>)}
    </ul>
  );
}

function KV({ k, v }: { k: string; v?: string }) {
  if (!v) return null;
  return <p><span className="font-semibold text-navy">{k} :</span> {v}</p>;
}

function FicheView({ f }: { f: Fiche }) {
  return (
    <div>
      <div className="border-b border-border pb-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-navy">{f.identification?.intitule || "Fiche de poste"}</h1>
        <p className="text-sm text-muted-foreground mt-1">Fiche générée le {f.identification?.date}</p>
      </div>

      <Section n={1} title="Identification du poste">
        <div className="grid sm:grid-cols-2 gap-1">
          <KV k="Intitulé" v={f.identification?.intitule} />
          <KV k="Code ROME" v={f.identification?.codeRome} />
          <KV k="Service" v={f.identification?.service} />
          <KV k="Lieu" v={f.identification?.lieu} />
        </div>
      </Section>

      <Section n={2} title="Rattachement hiérarchique">
        <p>{f.rattachement}</p>
      </Section>

      <Section n={3} title="Missions principales">
        <Bullets items={f.missionsPrincipales} />
      </Section>

      <Section n={4} title="Activités secondaires">
        <Bullets items={f.activitesSecondaires} />
      </Section>

      <Section n={5} title="Compétences techniques (Hard Skills)">
        <Bullets items={f.hardSkills} />
      </Section>

      <Section n={6} title="Compétences comportementales (Soft Skills)">
        <Bullets items={f.softSkills} />
      </Section>

      <Section n={7} title="Profil et formation requis">
        <KV k="Formation" v={f.profilFormation?.formation} />
        <KV k="Expérience" v={f.profilFormation?.experience} />
        {f.profilFormation?.qualites?.length ? (
          <div className="mt-2">
            <p className="font-semibold text-navy mb-1">Qualités attendues :</p>
            <Bullets items={f.profilFormation.qualites} />
          </div>
        ) : null}
      </Section>

      <Section n={8} title="Conditions d'emploi">
        <KV k="Contrat" v={f.conditionsEmploi?.contrat} />
        <KV k="Rémunération" v={f.conditionsEmploi?.remuneration} />
        <KV k="Lieu de travail" v={f.conditionsEmploi?.lieuTravail} />
        {f.conditionsEmploi?.avantages?.length ? (
          <div className="mt-2">
            <p className="font-semibold text-navy mb-1">Avantages :</p>
            <Bullets items={f.conditionsEmploi.avantages} />
          </div>
        ) : null}
      </Section>
    </div>
  );
}
