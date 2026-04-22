import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ServicesSection from "@/components/ServicesSection";
import ExamplesSection from "@/components/ExamplesSection";
import MethodSection from "@/components/MethodSection";
import CredibilitySection from "@/components/CredibilitySection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <ProblemSection />
    <SolutionSection />
    <ServicesSection />
    <ExamplesSection />
    <MethodSection />
    <CredibilitySection />
    <CtaSection />
    
    {/* Contact Form - Tally iframe */}
    <section id="contact-form" className="py-20 bg-secondary">
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Parlons de votre projet
          </h2>
          <p className="text-muted-foreground">
            Remplissez le formulaire et nous vous recontacterons rapidement.
          </p>
        </div>
        <iframe
          src="https://tally.so/embed/ODBpAM"
          width="100%"
          height="650"
          frameBorder="0"
          title="Formulaire de contact"
          className="rounded-2xl bg-card shadow-card border border-border"
        />
        <p className="text-center text-sm text-muted-foreground mt-4">
          Si le formulaire ne s'affiche pas,{' '}
          <a 
            href="https://tally.so/r/ODBpAM" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue hover:underline"
          >
            cliquez ici pour y accéder directement
          </a>
          .
        </p>
      </div>
      </div>
    </section>
    
    <Footer />
  </div>
);

export default Index;
