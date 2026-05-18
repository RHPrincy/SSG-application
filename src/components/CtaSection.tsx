import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Calculator } from "lucide-react";
import { Link } from "react-router-dom";

const CtaSection = () => (
  <section id="contact" className="py-20 gradient-hero relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/8 blur-[100px]" />
    <div className="container relative text-center max-w-3xl">
      <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
        Transformez vos processus dès maintenant
      </h2>
      <p className="text-lg text-gray-400 mb-10">
        Réservez un audit gratuit de 30 minutes et découvrez ce que l'IA peut automatiser dans votre entreprise.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
        <Button variant="hero" size="lg" className="text-base" asChild>
          <a href="https://www.mak.agency/calcul-roi"><Calculator size={18} /> Calculez votre ROI</a>
        </Button>
        <Button variant="hero" size="lg" className="text-base" asChild>
          <a href="https://www.mak.agency/audit-ia">Audit IA gratuit <ArrowRight size={18} /></a>
        </Button>
        <Button variant="hero-outline" size="lg" className="text-base">
          <Calendar size={18} /> Prendre RDV
        </Button>
      </div>
    </div>
  </section>
);

export default CtaSection;
