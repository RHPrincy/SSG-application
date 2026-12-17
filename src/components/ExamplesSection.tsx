import { Headphones, TrendingUp, FileSearch, Users, Settings } from "lucide-react";

const examples = [
  { icon: Headphones, title: "Agent support client", desc: "Réponses instantanées 24/7, escalade intelligente vers l'humain." },
  { icon: TrendingUp, title: "Assistant commercial", desc: "Qualification automatique, scoring leads et relances personnalisées." },
  { icon: FileSearch, title: "Analyse documentaire", desc: "Extraction d'informations clés de contrats, rapports et factures." },
  { icon: Users, title: "Assistant RH", desc: "Onboarding automatisé, FAQ interne et gestion des demandes." },
  { icon: Settings, title: "Admin automatisée", desc: "Factures, rapports, mises à jour CRM — tout tourne en arrière-plan." },
];

const ExamplesSection = () => (
  <section id="exemples" className="py-20 bg-background">
    <div className="container max-w-6xl">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Exemples concrets</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Ce que nos clients automatisent
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {examples.map(({ icon: Icon, title, desc }, i) => (
          <div key={title} className={`p-7 rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 ${i === 0 ? "bg-navy text-primary-foreground" : "bg-card"}`}>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${i === 0 ? "bg-blue/20" : "bg-blue/10"}`}>
              <Icon size={22} className={i === 0 ? "text-blue-light" : "text-blue"} />
            </div>
            <h3 className={`text-lg font-semibold mb-2 ${i === 0 ? "text-primary-foreground" : "text-foreground"}`}>{title}</h3>
            <p className={`text-sm leading-relaxed ${i === 0 ? "text-gray-400" : "text-muted-foreground"}`}>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ExamplesSection;
