import { Zap, Target, FileSearch, BarChart3, Headphones, Workflow } from "lucide-react";

const solutions = [
  { icon: Zap, label: "Réponses automatiques intelligentes" },
  { icon: Target, label: "Qualification de leads instantanée" },
  { icon: FileSearch, label: "Analyse documentaire automatisée" },
  { icon: BarChart3, label: "Rapports générés en temps réel" },
  { icon: Headphones, label: "Assistance interne 24/7" },
  { icon: Workflow, label: "Workflows métiers sur mesure" },
];

const SolutionSection = () => (
  <section className="py-20 bg-background">
    <div className="container max-w-5xl">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">La solution</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          L'IA les <span className="text-gradient">supprime</span>
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {solutions.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-4 p-5 rounded-xl gradient-card shadow-card border border-border hover:shadow-card-hover transition-shadow duration-300">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue/10 flex items-center justify-center">
              <Icon size={20} className="text-blue" />
            </div>
            <span className="text-sm font-medium text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SolutionSection;
