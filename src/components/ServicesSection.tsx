import { Cog, Bot, Database, Rocket, Puzzle } from "lucide-react";

const services = [
  { icon: Cog, title: "Automatisation processus", desc: "Supprimez les tâches manuelles avec des workflows intelligents connectés à vos outils." },
  { icon: Bot, title: "Agents IA", desc: "Déployez des agents autonomes pour le support, la vente ou les opérations internes." },
  { icon: Database, title: "Base RAG", desc: "Exploitez vos données internes avec un système de recherche augmentée par IA." },
  { icon: Rocket, title: "MVP rapide", desc: "Passez de l'idée au prototype fonctionnel en quelques jours, pas en mois." },
  { icon: Puzzle, title: "Intégrations outils", desc: "Connectez CRM, ERP, Slack, emails et tous vos outils en un écosystème fluide." },
];

const ServicesSection = () => (
  <section id="services" className="py-20 bg-secondary">
    <div className="container max-w-6xl">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Nos services</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Des solutions IA adaptées à vos besoins
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="group p-7 rounded-2xl bg-card shadow-card border border-border hover:shadow-card-hover hover:border-blue/20 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mb-5">
              <Icon size={22} className="text-primary-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
