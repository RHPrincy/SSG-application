import { Mail, UserSearch, Search, MessageCircleQuestion, FileText, ClipboardList } from "lucide-react";

const problems = [
  { icon: Mail, label: "Emails manuels répétitifs" },
  { icon: UserSearch, label: "Qualification prospects chronophage" },
  { icon: Search, label: "Recherche d'informations éparpillées" },
  { icon: MessageCircleQuestion, label: "Questions récurrentes sans fin" },
  { icon: FileText, label: "Rédaction de documents lente" },
  { icon: ClipboardList, label: "Tâches admin qui s'accumulent" },
];

const ProblemSection = () => (
  <section className="py-20 bg-secondary">
    <div className="container max-w-5xl">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Le problème</p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Tâches répétitives qui freinent votre croissance
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {problems.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-4 p-5 rounded-xl bg-card shadow-card border border-border">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Icon size={20} className="text-destructive" />
            </div>
            <span className="text-sm font-medium text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;
