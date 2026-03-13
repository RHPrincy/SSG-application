import { CheckCircle } from "lucide-react";

const points = [
  "Solutions simples et pragmatiques",
  "Déploiement rapide en quelques jours",
  "Résultats mesurables dès le premier mois",
  "Accompagnement humain à chaque étape",
];

const CredibilitySection = () => (
  <section className="py-20 bg-secondary">
    <div className="container max-w-3xl text-center">
      <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Pourquoi Mak.Agency</p>
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
        IA pragmatique : simple, rapide, résultats mesurables
      </h2>
      <div className="grid sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
        {points.map((p) => (
          <div key={p} className="flex items-start gap-3">
            <CheckCircle size={20} className="text-blue mt-0.5 flex-shrink-0" />
            <span className="text-sm text-foreground font-medium">{p}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CredibilitySection;
