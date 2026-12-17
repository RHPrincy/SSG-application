import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Services from "./pages/Services.tsx";
import UseCases from "./pages/UseCases.tsx";
import AuditIA from "./pages/AuditIA.tsx";
import ServiceArchitectureDigitale from "./pages/ServiceArchitectureDigitale.tsx";
import ServiceAutomatisation from "./pages/ServiceAutomatisation.tsx";
import ServiceAgentsIA from "./pages/ServiceAgentsIA.tsx";
import ServiceRAG from "./pages/ServiceRAG.tsx";
import ServiceMVP from "./pages/ServiceMVP.tsx";
import ServiceIntegrations from "./pages/ServiceIntegrations.tsx";
import OnboardIA from "./pages/OnboardIA.tsx";
import ServiceAuditIA from "./pages/ServiceAuditIA.tsx";
import ExempleAuditPME from "./pages/ExempleAuditPME.tsx";
import Unsubscribe from "./pages/Unsubscribe.tsx";
import MentionsLegales from "./pages/MentionsLegales.tsx";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite.tsx";
import CGV from "./pages/CGV.tsx";
import CGU from "./pages/CGU.tsx";

import SupportIA1 from "./pages/SupportIA1.tsx";
import CalculRoi from "./pages/CalculRoi.tsx";
import AssistantIA from "./pages/AssistantIA.tsx";
import GenerateurFichePoste from "./pages/GenerateurFichePoste.tsx";
import AnalyseurCV from "./pages/AnalyseurCV.tsx";
import GenerateurQuestionsEntretien from "./pages/GenerateurQuestionsEntretien.tsx";
import CompteRenduEntretien from "./pages/CompteRenduEntretien.tsx";
import EvaluateurCV from "./pages/EvaluateurCV.tsx";
import AssistantIAJuridique from "./pages/AssistantIAJuridique.tsx";
import NotFound from "./pages/NotFound.tsx";
import CookieConsent from "./components/CookieConsent";
import Blog from "./pages/Blog";
import BlogArticle from "./pages/BlogArticle";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <CookieConsent />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/architecture-digitale-ia" element={<ServiceArchitectureDigitale />} />
            <Route path="/services/automatisation-processus" element={<ServiceAutomatisation />} />
            <Route path="/services/agents-ia" element={<ServiceAgentsIA />} />
            <Route path="/services/base-connaissance-ia" element={<ServiceRAG />} />
            <Route path="/services/mvp-ia" element={<ServiceMVP />} />
            <Route path="/services/integrations" element={<ServiceIntegrations />} />
            <Route path="/services/audit-ia" element={<ServiceAuditIA />} />
            <Route path="/services/audit-ia/exemple-pme" element={<ExempleAuditPME />} />
            <Route path="/cas-usage" element={<UseCases />} />
            <Route path="/onboardia" element={<OnboardIA />} />
            <Route path="/audit-ia" element={<AuditIA />} />
            <Route path="/unsubscribe" element={<Unsubscribe />} />
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
            <Route path="/cgv" element={<CGV />} />
            <Route path="/cgu" element={<CGU />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogArticle />} />
            
            <Route path="/support-ia-1" element={<SupportIA1 />} />
            <Route path="/calcul-roi" element={<CalculRoi />} />
            <Route path="/assistant-ia" element={<AssistantIA />} />
            <Route path="/generateur-fiche-poste" element={<GenerateurFichePoste />} />
            <Route path="/analyseur-cv" element={<AnalyseurCV />} />
            <Route path="/generateur-questions-entretien" element={<GenerateurQuestionsEntretien />} />
            <Route path="/compte-rendu-entretien" element={<CompteRenduEntretien />} />
            <Route path="/evaluateur-cv" element={<EvaluateurCV />} />
            <Route path="/assistant-ia-juridique" element={<AssistantIAJuridique />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
