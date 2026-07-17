import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Search, Cog, Bot, Database, Rocket, Puzzle, Layers } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  { icon: Layers, title: "Architecture Digitale & IA", desc: "Conception de systèmes digitaux intelligents : site, UX, SEO, automatisation et IA connectés.", link: "/services/architecture-digitale-ia" },
  { icon: Search, title: "Audit IA", desc: "Identification précise des processus automatisables + roadmap claire.", link: "/audit-ia" },
  { icon: Cog, title: "Automatisation de processus", desc: "Transformation de tâches répétitives en workflows 100% automatisés.", link: "/services/automatisation-processus" },
  { icon: Bot, title: "Agents IA métier", desc: "Assistants intelligents spécialisés (support, commercial, RH, etc.).", link: "/services/agents-ia" },
  { icon: Database, title: "Base de connaissances intelligente (RAG)", desc: "IA connectée à vos documents internes pour réponses instantanées.", link: "/services/base-connaissance-ia" },
  { icon: Rocket, title: "Prototypes & MVP IA", desc: "Création rapide de solutions testables en quelques jours.", link: "/services/mvp-ia" },
  { icon: Puzzle, title: "Intégrations outils", desc: "Connexion fluide avec CRM, ERP, bases de données et logiciels métiers.", link: "/services/integrations" },
];

const Services = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="gradient-hero pt-32 pb-16 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="container relative text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight mb-5 animate-fade-in-up">
          Nos services IA <span className="text-gradient">sur mesure</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          De l'audit à l'automatisation complète, nous transformons vos processus avec des solutions IA pragmatiques et rapides.
        </p>
        <Button variant="hero" size="lg" className="text-base animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Demander un audit IA <ArrowRight size={18} />
        </Button>
      </div>
    </section>

    {/* Services Grid */}
    <section className="py-20 bg-secondary">
      <div className="container max-w-6xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc, link }) => (
            <Link
              key={title}
              to={link}
              aria-label={`${title} — En savoir plus`}
              className="group p-7 rounded-2xl bg-card shadow-card border border-border hover:shadow-card-hover hover:border-blue/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center mb-5">
                <Icon size={22} className="text-primary-foreground" />
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2 group-hover:text-blue transition-colors">{title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{desc}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-blue group-hover:gap-2 transition-all">
                En savoir plus <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Contact Form */}
    <ContactForm />

    {/* CTA */}
    <section className="py-20 gradient-hero relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/8 blur-[100px]" />
      <div className="container relative text-center max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Prêt à automatiser votre entreprise ?
        </h2>
        <p className="text-lg text-gray-400 mb-10">
          Réservez un audit gratuit et découvrez comment l'IA peut transformer vos opérations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="lg" className="text-base">
            Audit IA gratuit <ArrowRight size={18} />
          </Button>
          <Button variant="hero-outline" size="lg" className="text-base">
            <Calendar size={18} /> Prendre RDV
          </Button>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default Services;
