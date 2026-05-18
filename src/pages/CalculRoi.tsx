import { useState, useMemo, useEffect } from "react";
import QRCode from "qrcode";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/hooks/use-scroll-reveal";
import {
  Calculator,
  Users,
  Clock,
  Euro,
  Zap,
  TrendingUp,
  PiggyBank,
  Timer,
  Sparkles,
  HelpCircle,
  ArrowRight,
  CheckCircle2,
  Rocket,
  Link,
  Check,
  RotateCcw,
} from "lucide-react";

const fmtEur = (n: number) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Math.round(n));

const fmtNum = (n: number) =>
  new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(
    Math.round(n)
  );

const ROI_MULTIPLIER = 5.2; // moyenne constatée entre 3x et 8x
const PROJECT_COST = 12000; // coût moyen d'un projet IA accompagné

const CalculRoi = () => {
  const [employees, setEmployees] = useState(5);
  const [hours, setHours] = useState(10);
  const [hourlyCost, setHourlyCost] = useState(25);
  const [automation, setAutomation] = useState(45);
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  // Initialise les valeurs depuis l'URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pEmp = params.get("e");
    const pHours = params.get("h");
    const pCost = params.get("c");
    const pAuto = params.get("a");
    if (pEmp) setEmployees(Math.max(1, Math.min(100, parseInt(pEmp, 10) || 5)));
    if (pHours) setHours(Math.max(5, Math.min(40, parseInt(pHours, 10) || 10)));
    if (pCost) setHourlyCost(Math.max(15, Math.min(150, parseInt(pCost, 10) || 25)));
    if (pAuto) setAutomation(Math.max(30, Math.min(90, parseInt(pAuto, 10) || 45)));
  }, []);

  // Met à jour l'URL quand les valeurs changent
  useEffect(() => {
    const params = new URLSearchParams();
    if (employees !== 5) params.set("e", String(employees));
    if (hours !== 10) params.set("h", String(hours));
    if (hourlyCost !== 25) params.set("c", String(hourlyCost));
    if (automation !== 45) params.set("a", String(automation));
    const query = params.toString();
    const url = `${window.location.pathname}${query ? "?" + query : ""}`;
    window.history.replaceState({}, "", url);
  }, [employees, hours, hourlyCost, automation]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback silencieux
    }
  };

  const handleReset = () => {
    setEmployees(5);
    setHours(10);
    setHourlyCost(25);
    setAutomation(45);
    setShowQr(false);
    setQrDataUrl(null);
  };

  // Génère / régénère le QR code automatiquement quand il est visible
  useEffect(() => {
    if (!showQr) return;
    let cancelled = false;
    QRCode.toDataURL(window.location.href, { width: 200, margin: 2 })
      .then((url) => { if (!cancelled) setQrDataUrl(url); })
      .catch(() => { /* fallback silencieux */ });
    return () => { cancelled = true; };
  }, [employees, hours, hourlyCost, automation, showQr]);

  const results = useMemo(() => {
    const totalHoursYear = employees * hours * 52;
    const automatedHours = totalHoursYear * (automation / 100);
    const grossSavings = automatedHours * hourlyCost;
    const monthlySavings = grossSavings / 12;
    const roi = ROI_MULTIPLIER;
    const paybackMonths = Math.max(
      1,
      Math.round((PROJECT_COST / grossSavings) * 12)
    );
    const currentCost = totalHoursYear * hourlyCost;
    const newHours = totalHoursYear - automatedHours;
    const newCost = newHours * hourlyCost;
    const reductionPct = automation;
    return {
      totalHoursYear,
      automatedHours,
      grossSavings,
      monthlySavings,
      roi,
      paybackMonths,
      currentCost,
      newHours,
      newCost,
      reductionPct,
    };
  }, [employees, hours, hourlyCost, automation]);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Calculateur de ROI | Mak.Agency</title>
        <meta
          name="description"
          content="Estimez en quelques clics les économies et le retour sur investissement de vos automatisations IA et de vos applications internes développées avec l'IA générative."
        />
        <link rel="canonical" href="https://www.mak.agency/calcul-roi" />
      </Helmet>
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 pb-16 bg-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-blue/20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

        <div className="container relative">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-6 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20">
                <Sparkles size={14} className="mr-1.5" /> Outil gratuit
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 tracking-tight">
                Calculateur de ROI{" "}
                <span className="text-blue">IA</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Estimez en quelques clics les économies et le retour sur
                investissement que votre équipe peut réaliser en créant des
                applications et outils internes avec l'IA générative et
                Mak.Agency.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {/* Paramètres */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <div className="bg-card rounded-2xl shadow-card border border-border p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-blue/10 flex items-center justify-center">
                      <Calculator className="text-blue" size={20} />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">
                      Vos paramètres
                    </h2>
                  </div>

                  <TooltipProvider delayDuration={150}>
                    <div className="space-y-8">
                      <SliderField
                        icon={Users}
                        label="Personnes concernées"
                        tooltip="Nombre d'employés, développeurs ou collaborateurs qui réaliseront ou bénéficieront des applications créées."
                        value={employees}
                        min={1}
                        max={100}
                        step={1}
                        unit=""
                        onChange={setEmployees}
                        display={`${employees} ${employees > 1 ? "personnes" : "personne"}`}
                      />

                      <SliderField
                        icon={Clock}
                        label="Heures hebdo sur développement & tâches répétitives (par personne)"
                        tooltip="Temps moyen passé chaque semaine sur du développement, de la maintenance ou des tâches répétitives automatisables."
                        value={hours}
                        min={5}
                        max={40}
                        step={1}
                        unit="h/sem"
                        onChange={setHours}
                        display={`${hours} h / semaine`}
                      />

                      <SliderField
                        icon={Euro}
                        label="Coût horaire chargé moyen"
                        tooltip="Salaire brut + charges patronales divisé par le temps de travail. En France : 50–90 €/h pour un développeur."
                        value={hourlyCost}
                        min={15}
                        max={150}
                        step={5}
                        unit="€/h"
                        onChange={setHourlyCost}
                        display={`${hourlyCost} € / heure`}
                      />

                      <SliderField
                        icon={Zap}
                        label="Pourcentage de tâches automatisables avec l'IA"
                        tooltip="Part des tâches actuelles qui peuvent être remplacées ou accélérées par des apps créées avec l'IA générative."
                        value={automation}
                        min={30}
                        max={90}
                        step={5}
                        unit="%"
                        onChange={setAutomation}
                        display={`${automation} %`}
                        note="Notre moyenne constatée : 60-80% des tâches de développement et maintenance"
                      />
                    </div>
                  </TooltipProvider>
                </div>
              </ScrollReveal>
            </div>

            {/* Résultats */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 space-y-4">
                <ResultCard
                  primary
                  icon={PiggyBank}
                  label="Économies annuelles estimées"
                  value={fmtEur(results.grossSavings)}
                  sub={`Soit ${fmtEur(results.monthlySavings)} / mois`}
                />
                <div className="grid grid-cols-1 gap-4">
                  <ResultCard
                    icon={Timer}
                    label="Heures libérées par an"
                    value={`${fmtNum(results.automatedHours)} h`}
                  />
                  <ResultCard
                    icon={TrendingUp}
                    label="ROI potentiel"
                    value={`x${results.roi.toFixed(1)}`}
                  />
                  <ResultCard
                    icon={Rocket}
                    label="Retour sur investissement"
                    value={`${results.paybackMonths} mois`}
                  />
                </div>

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full text-base border-border hover:bg-accent"
                  onClick={handleReset}
                >
                  <RotateCcw size={18} />
                  Réinitialiser
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full text-base border-border hover:bg-accent"
                  onClick={handleShare}
                >
                  {copied ? <Check size={18} className="text-emerald-500" /> : <Link size={18} />}
                  {copied ? "Lien copié !" : "Partager ce calcul"}
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="w-full text-base border-border hover:bg-accent"
                  onClick={() => setShowQr(true)}
                >
                  <Link size={18} />
                  Générer un QR code
                </Button>

                {showQr && qrDataUrl && (
                  <div className="bg-white rounded-xl p-4 border border-border flex flex-col items-center gap-2">
                    <img src={qrDataUrl} alt="QR code du calculateur de ROI" className="w-48 h-48" />
                    <p className="text-xs text-muted-foreground text-center">
                      Scannez ce QR code pour ouvrir ce calcul sur mobile
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowQr(false)}
                      className="text-xs text-blue hover:underline"
                    >
                      Masquer le QR code
                    </button>
                  </div>
                )}

                <Button
                  size="lg"
                  className="w-full text-base shadow-lg"
                  asChild
                >
                  <a href="https://www.mak.agency/audit-ia">
                    Obtenir mon estimation précise
                    <ArrowRight size={18} />
                  </a>
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Audit gratuit de 30 minutes, sans engagement
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AVANT / APRÈS IA */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container max-w-6xl">
          <ScrollReveal>
            <div className="text-center mb-10">
              <Badge className="mb-4 bg-blue/10 text-blue border border-blue/30 hover:bg-blue/15">
                <Sparkles size={14} className="mr-1.5" /> Comparaison
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Avant / Après l'IA
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Visualisez l'impact concret de l'automatisation IA sur votre équipe,
                en temps et en budget.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            <BeforeAfterCard
              variant="before"
              title="Aujourd'hui — sans IA"
              subtitle="Vos coûts et heures actuels"
              rows={[
                { label: "Heures travaillées / an", value: `${fmtNum(results.totalHoursYear)} h`, ratio: 1 },
                { label: "Coût annuel", value: fmtEur(results.currentCost), ratio: 1 },
                { label: "Coût mensuel", value: fmtEur(results.currentCost / 12), ratio: 1 },
                { label: "Heures libérées / an", value: "0 h", ratio: 0 },
              ]}
            />
            <BeforeAfterCard
              variant="after"
              title="Avec Mak.Agency — avec IA"
              subtitle={`Réduction de ${results.reductionPct}% du temps répétitif`}
              badge={`−${results.reductionPct}%`}
              rows={[
                {
                  label: "Heures travaillées / an",
                  value: `${fmtNum(results.newHours)} h`,
                  ratio: results.totalHoursYear ? results.newHours / results.totalHoursYear : 0,
                },
                {
                  label: "Coût annuel",
                  value: fmtEur(results.newCost),
                  ratio: results.currentCost ? results.newCost / results.currentCost : 0,
                },
                {
                  label: "Coût mensuel",
                  value: fmtEur(results.newCost / 12),
                  ratio: results.currentCost ? results.newCost / results.currentCost : 0,
                },
                {
                  label: "Heures libérées / an",
                  value: `${fmtNum(results.automatedHours)} h`,
                  ratio: 1,
                  highlight: true,
                },
              ]}
            />
          </div>

          <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-blue/10 border border-emerald-500/30 p-6 text-center">
            <p className="text-base md:text-lg text-foreground">
              <span className="font-bold text-emerald-600">
                Vous économisez {fmtEur(results.grossSavings)} / an
              </span>{" "}
              et libérez{" "}
              <span className="font-bold text-blue">
                {fmtNum(results.automatedHours)} h
              </span>{" "}
              de temps utile pour vos équipes.
            </p>
          </div>
        </div>
      </section>

      {/* MÉTHODOLOGIE & DÉTAIL */}
      <section className="py-16 md:py-20 bg-background">
        <div className="container max-w-4xl">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-3">
              Comment ces chiffres sont calculés
            </h2>
            <p className="text-center text-muted-foreground mb-10">
              Basé sur des observations réelles d'équipes accompagnées par
              Mak.Agency.
            </p>
          </ScrollReveal>

          <Accordion type="single" collapsible className="space-y-3">
            <AccordionItem
              value="detail"
              className="bg-card border border-border rounded-xl px-5"
            >
              <AccordionTrigger className="text-left font-semibold">
                Détail du calcul
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-3 pt-2">
                <FormulaLine
                  step="1"
                  label="Heures totales / an"
                  formula="Nb personnes × Heures/semaine × 52"
                  result={`${fmtNum(results.totalHoursYear)} h`}
                />
                <FormulaLine
                  step="2"
                  label="Heures automatisables"
                  formula="Heures totales × Taux d'automatisation"
                  result={`${fmtNum(results.automatedHours)} h`}
                />
                <FormulaLine
                  step="3"
                  label="Économies brutes"
                  formula="Heures automatisables × Coût horaire"
                  result={fmtEur(results.grossSavings)}
                />
                <FormulaLine
                  step="4"
                  label="ROI potentiel"
                  formula="Multiplicateur basé sur les retours réels (3x à 8x)"
                  result={`x${results.roi.toFixed(1)}`}
                />
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="methodo"
              className="bg-card border border-border rounded-xl px-5"
            >
              <AccordionTrigger className="text-left font-semibold">
                Notre méthodologie
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-3 pt-2">
                <p>
                  Les ordres de grandeur s'appuient sur les observations
                  faites chez nos clients qui utilisent notre approche IA pour bâtir
                  leurs apps internes et automatisations IA :
                </p>
                <ul className="space-y-2 pl-1">
                  <BulletItem>
                    Gain de vitesse de <strong>5x à 10x</strong> sur la création
                    d'apps internes vs développement traditionnel.
                  </BulletItem>
                  <BulletItem>
                    <strong>60 à 80%</strong> des tâches de développement
                    courant et de maintenance peuvent être automatisées ou
                    accélérées.
                  </BulletItem>
                  <BulletItem>
                    Le coût moyen d'un projet IA accompagné par
                    Mak.Agency est intégré dans le calcul du temps de retour
                    (≈ {fmtEur(PROJECT_COST)}).
                  </BulletItem>
                  <BulletItem>
                    Le ROI affiché (x{ROI_MULTIPLIER.toFixed(1)}) correspond à
                    la médiane observée sur 12 mois.
                  </BulletItem>
                </ul>
                <p className="text-sm pt-2">
                  Ces chiffres sont indicatifs. Pour une estimation précise
                  adaptée à votre contexte, demandez un audit gratuit.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-navy">
        <div className="container max-w-3xl text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Passez de l'estimation à l'action
            </h2>
            <p className="text-gray-300 mb-8">
              En 30 minutes, nous identifions ensemble les 3 cas d'usage les
              plus rentables pour votre équipe.
            </p>
            <Button size="lg" className="text-base" asChild>
              <a href="https://www.mak.agency/audit-ia">
                <CheckCircle2 size={18} /> Réserver mon audit IA gratuit
              </a>
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

/* ─── Subcomponents ─── */

const SliderField = ({
  icon: Icon,
  label,
  tooltip,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  display,
  note,
}: {
  icon: React.ElementType;
  label: string;
  tooltip: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
  display: string;
  note?: string;
}) => (
  <div>
    <div className="flex items-start justify-between mb-3 gap-3">
      <div className="flex items-start gap-3 flex-1">
        <div className="w-9 h-9 rounded-lg bg-blue/10 flex items-center justify-center shrink-0 mt-0.5">
          <Icon size={16} className="text-blue" />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <label className="text-sm font-medium text-foreground">{label}</label>
          <Tooltip>
            <TooltipTrigger asChild>
              <button type="button" className="text-muted-foreground hover:text-foreground transition-colors">
                <HelpCircle size={14} />
              </button>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p className="text-xs">{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
      <span className="text-sm font-bold text-blue whitespace-nowrap">
        {display}
      </span>
    </div>
    <Slider
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={(v) => onChange(v[0])}
      className="w-full"
    />
    <div className="flex justify-between text-xs text-muted-foreground mt-1.5">
      <span>{min}{unit}</span>
      <span>{max}{unit}</span>
    </div>
    {note && (
      <p className="text-xs text-muted-foreground italic mt-2 pl-12">{note}</p>
    )}
  </div>
);

const ResultCard = ({
  icon: Icon,
  label,
  value,
  sub,
  primary,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  primary?: boolean;
}) => (
  <div
    className={`rounded-2xl p-5 border transition-all duration-300 ${
      primary
        ? "bg-gradient-to-br from-blue to-blue/80 text-primary-foreground border-blue shadow-lg shadow-blue/20"
        : "bg-card text-foreground border-border shadow-card"
    }`}
  >
    <div className="flex items-center gap-2 mb-2">
      <Icon size={16} className={primary ? "text-white" : "text-blue"} />
      <span
        className={`text-xs font-medium uppercase tracking-wider ${
          primary ? "text-white/80" : "text-muted-foreground"
        }`}
      >
        {label}
      </span>
    </div>
    <div
      className={`font-bold tabular-nums animate-fade-in ${
        primary ? "text-3xl md:text-4xl" : "text-2xl"
      }`}
      key={value}
    >
      {value}
    </div>
    {sub && (
      <div className={`text-sm mt-1 ${primary ? "text-white/80" : "text-muted-foreground"}`}>
        {sub}
      </div>
    )}
  </div>
);

const FormulaLine = ({
  step,
  label,
  formula,
  result,
}: {
  step: string;
  label: string;
  formula: string;
  result: string;
}) => (
  <div className="flex items-start gap-3 py-2 border-b border-border last:border-0">
    <div className="w-7 h-7 rounded-full bg-blue/10 text-blue text-xs font-bold flex items-center justify-center shrink-0">
      {step}
    </div>
    <div className="flex-1 min-w-0">
      <div className="font-medium text-foreground">{label}</div>
      <div className="text-xs text-muted-foreground">{formula}</div>
    </div>
    <div className="font-bold text-blue tabular-nums whitespace-nowrap">
      {result}
    </div>
  </div>
);

const BulletItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2">
    <CheckCircle2 size={16} className="text-blue mt-0.5 shrink-0" />
    <span>{children}</span>
  </li>
);

type BeforeAfterRow = {
  label: string;
  value: string;
  ratio: number;
  highlight?: boolean;
};

const BeforeAfterCard = ({
  variant,
  title,
  subtitle,
  badge,
  rows,
}: {
  variant: "before" | "after";
  title: string;
  subtitle: string;
  badge?: string;
  rows: BeforeAfterRow[];
}) => {
  const isAfter = variant === "after";
  return (
    <div
      className={`relative rounded-2xl p-6 md:p-7 border transition-all duration-300 ${
        isAfter
          ? "bg-gradient-to-br from-blue to-blue/80 text-primary-foreground border-blue shadow-lg shadow-blue/20"
          : "bg-card text-foreground border-border shadow-card"
      }`}
    >
      {badge && (
        <div className="absolute -top-3 right-5 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
          {badge}
        </div>
      )}
      <div className="mb-5">
        <h3 className={`text-lg font-bold ${isAfter ? "text-white" : "text-foreground"}`}>
          {title}
        </h3>
        <p className={`text-sm mt-1 ${isAfter ? "text-white/80" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      </div>
      <ul className="space-y-4">
        {rows.map((row) => {
          const pct = Math.max(0, Math.min(100, Math.round(row.ratio * 100)));
          const barBg = isAfter ? "bg-white/15" : "bg-muted";
          const barFg = isAfter
            ? row.highlight
              ? "bg-emerald-300"
              : "bg-white/70"
            : "bg-foreground/40";
          const valueColor = isAfter
            ? row.highlight
              ? "text-emerald-300"
              : "text-white"
            : "text-foreground";
          const labelColor = isAfter ? "text-white/80" : "text-muted-foreground";
          return (
            <li key={row.label}>
              <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <span className={`text-sm ${labelColor}`}>{row.label}</span>
                <span
                  className={`font-bold tabular-nums whitespace-nowrap ${valueColor}`}
                  key={row.value}
                >
                  {row.value}
                </span>
              </div>
              <div className={`h-1.5 w-full rounded-full overflow-hidden ${barBg}`}>
                <div
                  className={`h-full rounded-full transition-all duration-500 ${barFg}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CalculRoi;
