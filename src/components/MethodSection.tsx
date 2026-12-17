import { Search, PenTool, Play, Rocket } from "lucide-react";

const steps = [
  { icon: Search, num: "01", title: "Audit", desc: "Analyse de vos processus et identification des automatisations à fort impact." },
  { icon: PenTool, num: "02", title: "Conception", desc: "Architecture technique et design des workflows IA sur mesure." },
  { icon: Play, num: "03", title: "Prototype", desc: "Développement rapide d'un MVP fonctionnel pour validation terrain." },
  { icon: Rocket, num: "04", title: "Déploiement", desc: "Mise en production, formation des équipes et suivi des performances." },
];

const MethodSection = () => (
  <section id="methode" className="py-20 gradient-hero">
    <div className="container max-w-5xl">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold text-blue-light uppercase tracking-wider mb-3">Notre méthode</p>
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
          4 étapes vers l'automatisation
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map(({ icon: Icon, num, title, desc }) => (
          <div key={num} className="relative p-6 rounded-2xl bg-navy-light/50 border border-navy-light hover:border-blue/30 transition-colors duration-300 text-center">
            <span className="text-4xl font-extrabold text-blue/20 absolute top-4 right-4">{num}</span>
            <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mx-auto mb-4">
              <Icon size={22} className="text-blue-light" />
            </div>
            <h3 className="text-lg font-semibold text-primary-foreground mb-2">{title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default MethodSection;
