import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ServicesSection from "@/components/ServicesSection";
import ExamplesSection from "@/components/ExamplesSection";
import MethodSection from "@/components/MethodSection";
import CredibilitySection from "@/components/CredibilitySection";
import CtaSection from "@/components/CtaSection";
import ContactForm from "@/components/ContactForm";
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
    <ContactForm />
    <Footer />
  </div>
);

export default Index;
