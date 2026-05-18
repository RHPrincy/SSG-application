import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Calculator } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => (
  <section className="gradient-hero pt-32 pb-20 lg:pb-32 relative overflow-hidden">
    {/* Subtle grid overlay */}
    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
    
    {/* Glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue/10 blur-[120px]" />

    <div className="container relative text-center max-w-4xl mx-auto">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light text-sm mb-8 animate-fade-in">
        <Sparkles size={14} />
        Automatisation & Intelligence Artificielle
      </div>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6 animate-fade-in-up">
        Automatisez votre entreprise avec des{" "}
        <span className="text-gradient">systèmes IA concrets</span>
      </h1>
      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
        Mak.Agency déploie automatisations, agents IA et workflows pour gagner du temps et booster la productivité.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
        <Button variant="hero" size="lg" className="text-base" asChild>
          <a href="https://www.mak.agency/calcul-roi"><Calculator size={18} /> Calculez votre ROI</a>
        </Button>
        <Button variant="hero" size="lg" className="text-base" asChild>
          <a href="https://www.mak.agency/audit-ia">Audit IA gratuit <ArrowRight size={18} /></a>
        </Button>
        <Button variant="hero-outline" size="lg" className="text-base" asChild>
          <a href="https://www.mak.agency/cas-usage">Cas d'usage</a>
        </Button>
      </div>
    </div>
  </section>
);

export default HeroSection;
