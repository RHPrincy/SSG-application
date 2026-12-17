import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, Mail, FileText, Send, CheckCircle, AlertCircle, Tag, Users, ListChecks, Bot, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";

const useScrollReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0");
          el.classList.remove("opacity-0", "translate-y-8");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
};

const UseCases = () => {
  const ref1 = useScrollReveal();
  const refAssistant = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();
  const ref4 = useScrollReveal();

  return (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="gradient-hero pt-32 pb-16 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="container relative text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground leading-tight mb-5 animate-fade-in-up">
          Voyez l'IA <span className="text-gradient">travailler en direct</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Quatre cas concrets déployés pour nos clients. Pas de powerpoints — des résultats.
        </p>
      </div>
    </section>

    {/* Use Cases */}
    <section className="py-20 bg-navy">
      <div className="container max-w-6xl space-y-8">

        {/* Case 1 — Support et conseil client - Luminéa Beauty */}
        <div ref={ref1} className="opacity-0 translate-y-8 transition-all duration-700 ease-out rounded-2xl border border-navy-light bg-navy-light/30 p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mb-5">
              <MessageSquare size={22} className="text-blue" />
            </div>
            <h2 className="text-2xl font-bold text-primary-foreground mb-3">Support et conseil client — Luminéa Beauty</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Un assistant beauté intelligent qui conseille les clientes sur les produits adaptés à leur peau, suit leurs commandes et escalade vers un conseiller humain si besoin.
            </p>
            <Link to="/support-ia-1" className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:gap-2 transition-all">
              Tester la démo <ArrowRight size={14} />
            </Link>
          </div>
          {/* Mock Chat UI */}
          <div className="rounded-xl border border-navy-light bg-navy p-4 space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-navy-light pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-gray-400 text-xs">Luminéa Beauty · Conseillère en ligne</span>
              </div>
              <span className="text-xs text-gray-600">en ligne</span>
            </div>
            <div className="space-y-3 py-2">
              <div className="flex justify-start">
                <div className="bg-navy-light rounded-lg rounded-tl-none px-4 py-2 max-w-[80%] text-gray-400">
                  Bonjour, j'ai la peau sensible et je cherche une crème hydratante adaptée
                </div>
              </div>
              <div className="flex justify-end">
                <div className="gradient-blue rounded-lg rounded-tr-none px-4 py-2 max-w-[80%] text-primary-foreground">
                  Je vous recommande notre Crème Douceur Sensitive, formulée sans parfum pour les peaux réactives. Souhaitez-vous l'ajouter au panier ? 🌿
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-navy-light rounded-lg rounded-tl-none px-4 py-2 max-w-[80%] text-gray-400">
                  Oui ! Et où en est ma commande #LB-7721 ?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="gradient-blue rounded-lg rounded-tr-none px-4 py-2 max-w-[80%] text-primary-foreground">
                  Votre commande #LB-7721 a été expédiée hier. Livraison prévue demain avant 14h 📦✨
                </div>
              </div>
            </div>
            <div className="flex gap-2 pt-2 border-t border-navy-light">
              <div className="flex-1 bg-navy-light rounded-lg px-3 py-2 text-gray-600 text-xs">Écrivez votre message…</div>
              <div className="w-8 h-8 rounded-lg gradient-blue flex items-center justify-center">
                <Send size={14} className="text-primary-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Case — Assistant conversationnel Hôtel Bamboo */}
        <div ref={refAssistant} className="opacity-0 translate-y-8 transition-all duration-700 ease-out delay-75 rounded-2xl border border-navy-light bg-navy-light/30 p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mb-5">
              <Bot size={22} className="text-blue" />
            </div>
            <h2 className="text-2xl font-bold text-primary-foreground mb-3">Assistant conversationnel — Hôtel Bamboo</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Un réceptionniste digital disponible 24/7 qui accueille les clients, répond aux questions fréquentes et oriente vers la réservation en toute simplicité.
            </p>
            <Link to="/assistant-ia" className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:gap-2 transition-all">
              Tester la démo <ArrowRight size={14} />
            </Link>
          </div>
          {/* Mock Hotel Reception Chat */}
          <div className="rounded-xl border border-navy-light bg-navy p-4 space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-navy-light pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-gray-400 text-xs">Hôtel Bamboo · Réception</span>
              </div>
              <span className="text-xs text-gray-600">en ligne</span>
            </div>
            <div className="space-y-3 py-2">
              <div className="flex justify-start">
                <div className="bg-navy-light rounded-lg rounded-tl-none px-4 py-2 max-w-[80%] text-gray-400">
                  Bonjour, est-ce que vous avez une chambre disponible du 12 au 15 août ?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="gradient-blue rounded-lg rounded-tr-none px-4 py-2 max-w-[80%] text-primary-foreground">
                  Bienvenue ! Oui, nous avons une chambre Supérieure avec vue mer disponible sur ces dates. Souhaitez-vous réserver ? 🏨
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-navy-light rounded-lg rounded-tl-none px-4 py-2 max-w-[80%] text-gray-400">
                  Super ! Le petit-déjeuner est inclus ?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="gradient-blue rounded-lg rounded-tr-none px-4 py-2 max-w-[80%] text-primary-foreground">
                  Oui, le petit-déjeuner buffet est inclus de 7h à 10h30. Je vous envoie le lien de réservation ☀️
                </div>
              </div>
            </div>
            <div className="flex gap-2 pt-2 border-t border-navy-light">
              <div className="flex-1 bg-navy-light rounded-lg px-3 py-2 text-gray-600 text-xs">Écrivez votre message…</div>
              <div className="w-8 h-8 rounded-lg gradient-blue flex items-center justify-center">
                <Send size={14} className="text-primary-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Case 2 — Tri Intelligent des Emails */}
        <div ref={ref2} className="opacity-0 translate-y-8 transition-all duration-700 ease-out delay-150 rounded-2xl border border-navy-light bg-navy-light/30 p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mb-5">
              <Mail size={22} className="text-blue" />
            </div>
            <h2 className="text-2xl font-bold text-primary-foreground mb-3">Tri Intelligent des Emails</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Analyse et classe automatiquement vos emails (facture, lead, RH, spam) à l'aide de modèles entraînés.
            </p>
            <Link to="/#contact" className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:gap-2 transition-all">
              Voir en action <ArrowRight size={14} />
            </Link>
          </div>
          {/* Mock Email Triage UI */}
          <div className="rounded-xl border border-navy-light bg-navy p-4 text-sm">
            <div className="flex items-center justify-between border-b border-navy-light pb-3 mb-3">
              <span className="text-gray-400 text-xs font-medium">📬 Boîte de réception triée</span>
              <span className="text-xs text-blue">3 nouveaux</span>
            </div>
            <div className="space-y-2">
              {[
                { from: "client@acme.com", subject: "Demande de devis site web", tag: "Lead", tagColor: "bg-green-500/20 text-green-400" },
                { from: "compta@fournisseur.fr", subject: "Facture #F-2024-089", tag: "Facture", tagColor: "bg-blue/20 text-blue-light" },
                { from: "rh@entreprise.com", subject: "Candidature développeur senior", tag: "RH", tagColor: "bg-purple-500/20 text-purple-400" },
                { from: "noreply@spam.xyz", subject: "Vous avez gagné un iPhone", tag: "Spam", tagColor: "bg-destructive/20 text-red-400" },
              ].map((email) => (
                <div key={email.subject} className="flex items-center gap-3 bg-navy-light/50 rounded-lg px-3 py-2.5">
                  <Mail size={14} className="text-gray-600 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-400 truncate text-xs">{email.from}</p>
                    <p className="text-primary-foreground truncate text-xs font-medium">{email.subject}</p>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${email.tagColor}`}>
                    {email.tag}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-navy-light flex items-center gap-2 text-xs text-gray-600">
              <CheckCircle size={12} className="text-green-400" />
              <span>4 emails traités · 1 bloqué(spam) · 1 transféré</span>
            </div>
          </div>
        </div>

        {/* Case 3 — Analyse Automatique de Factures */}
        <div ref={ref3} className="opacity-0 translate-y-8 transition-all duration-700 ease-out delay-300 rounded-2xl border border-navy-light bg-navy-light/30 p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mb-5">
              <FileText size={22} className="text-blue" />
            </div>
            <h2 className="text-2xl font-bold text-primary-foreground mb-3">Analyse Automatique de Factures</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Extraction OCR + classification (montant, TVA, date, fournisseur) → export direct vers Google Sheets.
            </p>
            <Link to="/#contact" className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:gap-2 transition-all">
              Voir en action <ArrowRight size={14} />
            </Link>
          </div>
          {/* Mock Invoice Analysis UI */}
          <div className="rounded-xl border border-navy-light bg-navy p-4 text-sm">
            <div className="flex items-center justify-between border-b border-navy-light pb-3 mb-4">
              <span className="text-gray-400 text-xs font-medium">📄 facture_avril_2024.pdf</span>
              <span className="text-xs text-green-400 flex items-center gap-1"><CheckCircle size={10} /> Analysée</span>
            </div>
            <div className="bg-navy-light/50 rounded-lg p-4 mb-4 flex items-center justify-center">
              <div className="text-center">
                <FileText size={32} className="text-gray-600 mx-auto mb-2" />
                <p className="text-[10px] text-gray-600">Aperçu du document</p>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { label: "Fournisseur", value: "Acme Corp" },
                { label: "Montant HT", value: "4 250,00 €" },
                { label: "TVA (20%)", value: "850,00 €" },
                { label: "Montant TTC", value: "5 100,00 €" },
                { label: "Date", value: "15/04/2024" },
                { label: "N° Facture", value: "F-2024-0892" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between bg-navy-light/50 rounded-lg px-3 py-2">
                  <span className="text-gray-600 text-xs">{row.label}</span>
                  <span className="text-blue-light text-xs font-semibold">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-navy-light">
              <button className="w-full text-xs text-center py-2 rounded-lg border border-blue/30 text-blue hover:bg-blue/10 transition-colors">
                Exporter vers Google Sheets →
              </button>
            </div>
          </div>
        </div>

        {/* Case 4 — OnboardIA */}
        <div ref={ref4} className="opacity-0 translate-y-8 transition-all duration-700 ease-out delay-[450ms] rounded-2xl border border-navy-light bg-navy-light/30 p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mb-5">
              <Users size={22} className="text-blue" />
            </div>
            <h2 className="text-2xl font-bold text-primary-foreground mb-3">OnboardIA — Onboarding Automatisé</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Un assistant IA connecté à vos procédures internes qui guide vos nouveaux collaborateurs 24/7. Parcours structuré, checklist automatique et suivi en temps réel.
            </p>
            <Link to="/onboardia" className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:gap-2 transition-all">
              Découvrir OnboardIA <ArrowRight size={14} />
            </Link>
          </div>
          {/* Mock Onboarding UI */}
          <div className="rounded-xl border border-navy-light bg-navy p-4 text-sm">
            <div className="flex items-center justify-between border-b border-navy-light pb-3 mb-3">
              <div className="flex items-center gap-2">
                <Bot size={14} className="text-blue" />
                <span className="text-gray-400 text-xs font-medium">OnboardIA · Parcours d'intégration</span>
              </div>
              <span className="text-xs text-green-400">75% complété</span>
            </div>
            <div className="space-y-2 mb-4">
              {[
                { label: "Signer le contrat de travail", done: true },
                { label: "Compléter la fiche RH", done: true },
                { label: "Lire le guide d'accueil", done: true },
                { label: "Configurer les accès IT", done: false },
                { label: "Rencontre avec le manager", done: false },
              ].map((task) => (
                <div key={task.label} className="flex items-center gap-3 bg-navy-light/50 rounded-lg px-3 py-2.5">
                  {task.done ? (
                    <CheckCircle size={14} className="text-green-400 shrink-0" />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-gray-600 shrink-0" />
                  )}
                  <span className={`text-xs ${task.done ? "text-gray-400 line-through" : "text-primary-foreground"}`}>
                    {task.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="bg-navy-light/50 rounded-lg p-3 flex items-start gap-3">
              <Bot size={16} className="text-blue shrink-0 mt-0.5" />
              <div>
                <p className="text-primary-foreground text-xs font-medium mb-1">Assistant IA</p>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Bonjour Marie ! Il vous reste 2 étapes. Souhaitez-vous que je vous guide pour configurer vos accès IT ? 🚀
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    {/* Liens discrets démos internes */}
    <section className="py-6 sm:py-8 bg-navy border-t border-navy-light">
      <div className="container max-w-6xl flex flex-col sm:flex-row items-center sm:justify-center gap-4 sm:gap-6">
        <a href="http://69.62.108.121:3000/" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-gray-400 transition-colors">
          Tri Email :
        </a>
        <a href="http://69.62.108.121:3001/" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-gray-400 transition-colors">
          RH , traitement CV :
        </a>
        <a href="http://69.62.108.121:3002/" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-gray-400 transition-colors">
          Traitement Facture :
        </a>
      </div>
    </section>

    <Footer />
  </div>
  );
};

export default UseCases;
