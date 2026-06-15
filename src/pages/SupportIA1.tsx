import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  MessageSquare, Headphones, Clock, Globe, TicketCheck, Mail,
  Brain, ArrowRight, Star, Shield, BookOpen,
  Bot, BarChart3
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

const navItems = [
  { label: "Démo", href: "#demo" },
  { label: "Comment ça marche", href: "#workflow" },
  { label: "Avantages", href: "#avantages" },
  { label: "Contact", href: "#contact" },
];

const workflowSteps = [
  {
    icon: MessageSquare,
    color: "bg-blue-100 text-blue-600",
    step: "01",
    title: "Le client pose une question",
    desc: "Via le chat intégré sur votre site, votre app ou vos réseaux sociaux.",
  },
  {
    icon: Brain,
    color: "bg-teal-100 text-teal-600",
    step: "02",
    title: "L'IA consulte votre base de connaissances",
    desc: "Elle analyse vos documents, FAQ, et procédures pour trouver la meilleure réponse.",
  },
  {
    icon: TicketCheck,
    color: "bg-amber-100 text-amber-600",
    step: "03",
    title: "Si nécessaire, un ticket est créé",
    desc: "Quand l'IA ne peut pas résoudre avec certitude, elle propose de créer un ticket automatiquement.",
  },
  {
    icon: Mail,
    color: "bg-purple-100 text-purple-600",
    step: "04",
    title: "Email envoyé au client et à l'équipe",
    desc: "Le client reçoit une confirmation et votre équipe est notifiée instantanément.",
  },
];

const advantages = [
  { icon: BarChart3, title: "Réduction de 70% des tickets", desc: "L'IA résout la majorité des demandes courantes sans intervention humaine." },
  { icon: Clock, title: "Disponible 24h/24, 7j/7", desc: "Vos clients obtiennent une réponse immédiate, même à 3h du matin." },
  { icon: Headphones, title: "Ton empathique et professionnel", desc: "L'assistant adopte le ton de votre marque et fait preuve d'empathie." },
  { icon: Globe, title: "Multi-langues natif", desc: "Répond en français, anglais, espagnol, et dans plus de 50 langues." },
  { icon: BookOpen, title: "Connecté à votre base de connaissances", desc: "Il apprend de vos FAQ, documents et procédures internes." },
  { icon: Shield, title: "Escalade intelligente", desc: "Crée un ticket uniquement quand c'est nécessaire, avec tout le contexte." },
];

const testimonials = [
  { name: "Sophie Laurent", role: "Directrice Support, TechFlow SaaS", quote: "Nos tickets ont baissé de 65% en 3 semaines. L'IA répond avec une précision qui impressionne même nos agents seniors.", avatar: "SL" },
  { name: "Marc Dupont", role: "CEO, E-commerce Premium", quote: "Le chatbot gère 80% des demandes la nuit et le week-end. On a pu réduire notre astreinte sans sacrifier la qualité.", avatar: "MD" },
  { name: "Claire Moreau", role: "Responsable CX, FinTech Plus", quote: "L'escalade intelligente est bluffante. Les tickets créés automatiquement sont mieux qualifiés que ceux de nos formulaires.", avatar: "CM" },
];

const SupportIA1 = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a]/95 backdrop-blur-md border-b border-white/10"
      >
        <div className="container flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
              <Headphones className="text-white" size={18} />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Support<span className="text-blue-400">IA</span>
            </span>
            <span className="hidden sm:inline text-xs text-gray-400 ml-1 border-l border-white/20 pl-2">by Mak.Agency</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-none" asChild>
              <a href="#contact">Nous contacter</a>
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Hero – Dark mode */}
      <section className="pt-28 pb-20 md:pt-36 md:pb-28 relative overflow-hidden bg-[#0f172a]">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-teal-500/10 blur-[100px] translate-y-1/2 -translate-x-1/3" />

        <div className="container relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-blue-300 text-sm font-medium mb-8 border border-white/10"
          >
            <Bot size={16} />
            Assistant Support Client IA
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight"
          >
            L'assistant support client IA qui répond{" "}
            <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">24/7</span>{" "}
            et réduit vos tickets de{" "}
            <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">70%</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Il connaît votre base de connaissances, répond instantanément et crée un ticket uniquement quand c'est nécessaire.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-base px-8 py-6 rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 transition-all" asChild>
              <a href="#demo">Tester la démo en direct <ArrowRight size={18} className="ml-1" /></a>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 rounded-xl border-white/20 text-gray-300 hover:bg-white/10 hover:text-white" asChild>
              <a href="#workflow">Comment ça marche</a>
            </Button>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { value: "70%", label: "Tickets en moins" },
              { value: "< 3s", label: "Temps de réponse" },
              { value: "24/7", label: "Disponibilité" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.8 } } }}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-xs md:text-sm text-gray-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Demo Section – cadre vide sans chatbot */}
      <section id="demo" className="py-20 bg-gray-50/70">
        <div className="container max-w-5xl mx-auto !px-2 sm:!px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Essayez notre Assistant Support Client{" "}
              <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">en live</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Posez une question comme le ferait un de vos clients. L'IA répond en temps réel à partir de la base de connaissances.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={scaleIn}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden max-w-3xl mx-auto"
          >
            <div className="bg-gradient-to-r from-blue-600 to-teal-500 px-6 py-4 flex items-center gap-3">
          >
            <div className="bg-gradient-to-r from-blue-600 to-teal-500 px-6 py-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <MessageSquare className="text-white" size={16} />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">SupportIA – Assistant en direct</div>
                <div className="text-white/70 text-xs">Propulsé par l'IA • Répond en quelques secondes</div>
              </div>
              <div className="ml-auto flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white/80 text-xs">En ligne</span>
              </div>
            </div>
            <div className="p-4 sm:p-8 md:p-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Un agent conversationnel conçu comme un conseiller beauté digital pour Luminéa Beauty
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Pensé comme une extension naturelle du service client, l'agent conversationnel incarne un conseiller digital disponible 24h/24 et 7j/7, capable d'accompagner chaque cliente tout au long de son parcours, de la découverte jusqu'au service après-vente.
              </p>
              <p className="text-gray-700 font-medium mb-3">Il permet de :</p>
              <ul className="space-y-3 text-gray-600 text-sm leading-relaxed mb-8">
                <li className="flex items-start gap-2"><span className="text-blue-500 mt-0.5">•</span>répondre instantanément aux questions les plus fréquentes (commandes, livraison, retours, paiements)</li>
                <li className="flex items-start gap-2"><span className="text-blue-500 mt-0.5">•</span>fournir un suivi en temps réel des commandes et rassurer les clientes à chaque étape</li>
                <li className="flex items-start gap-2"><span className="text-blue-500 mt-0.5">•</span>orienter les utilisatrices vers les produits adaptés à leurs besoins (type de peau, problématiques beauté)</li>
                <li className="flex items-start gap-2"><span className="text-blue-500 mt-0.5">•</span>gérer efficacement les demandes courantes du service après-vente (retours, produits endommagés, erreurs de commande)</li>
                <li className="flex items-start gap-2"><span className="text-blue-500 mt-0.5">•</span>transférer intelligemment vers un conseiller humain lorsque la situation le nécessite</li>
                <li className="flex items-start gap-2"><span className="text-blue-500 mt-0.5">•</span>instaurer une relation de confiance dès le premier échange grâce à une réponse rapide, claire et personnalisée</li>
                <li className="flex items-start gap-2"><span className="text-blue-500 mt-0.5">•</span>réduire significativement le volume de sollicitations traitées manuellement par les équipes</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mb-8">
                En automatisant ce premier niveau d'interaction, les équipes peuvent se concentrer sur des demandes à plus forte valeur ajoutée, tout en offrant une expérience client fluide, réactive et qualitative à grande échelle.
              </p>
              <div className="border-t border-gray-200 pt-6">
                <iframe
                  srcDoc={`<!DOCTYPE html>
<html><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://chat.botia.ai/assets/chat-widget.css">
<style>body{margin:0;padding:0;min-height:720px;overflow-x:hidden;background:white;}*{max-width:100vw!important;box-sizing:border-box;}[style*="position: fixed"],[style*="position:fixed"]{right:8px!important;left:auto!important;max-width:calc(100vw - 16px)!important;}</style>
</head><body>
<h2 style="text-align:center;margin:24px 0;font-family:system-ui,sans-serif;font-size:1.25rem;font-weight:700;color:#1e293b;">Essayez notre Assistant Support Client en direct</h2>
<div style="max-width:520px;margin:0 auto 24px;font-family:system-ui,sans-serif;color:#334155;font-size:0.92rem;line-height:1.7;">
<p style="font-weight:700;margin:0 0 12px;color:#1e293b;">Quelques pistes de questions à poser</p>
<p style="margin:0 0 2px;font-weight:600;color:#1e293b;">- Suivi de commande :</p>
<p style="margin:0 0 10px;color:#475569;font-style:italic;">&quot;Où en est ma commande #4829 ?&quot;</p>
<p style="margin:0 0 2px;font-weight:600;color:#1e293b;">- Modification / problème commande :</p>
<p style="margin:0 0 10px;color:#475569;font-style:italic;">&quot;Je veux changer mon adresse de livraison&quot;</p>
<p style="margin:0 0 2px;font-weight:600;color:#1e293b;">- Retours &amp; remboursements :</p>
<p style="margin:0 0 10px;color:#475569;font-style:italic;">&quot;Comment retourner un produit ?&quot;</p>
<p style="margin:0 0 2px;font-weight:600;color:#1e293b;">- Problème / réclamation :</p>
<p style="margin:0 0 10px;color:#475569;font-style:italic;">&quot;J'ai reçu un produit cassé&quot;</p>
<p style="margin:0 0 2px;font-weight:600;color:#1e293b;">- Recommandation produit :</p>
<p style="margin:0 0 10px;color:#475569;font-style:italic;">&quot;J'ai la peau sèche, vous me conseillez quoi ?&quot;</p>
<p style="margin:0 0 2px;font-weight:600;color:#1e293b;">- Escalade humaine :</p>
<p style="margin:0 0 10px;color:#475569;font-style:italic;">&quot;Je veux parler à un conseiller&quot;</p>
<p style="margin:0 0 2px;font-weight:600;color:#1e293b;">- Autres :</p>
<p style="margin:0 0 0;color:#475569;font-style:italic;">&quot;Est-ce que ce produit soigne l'eczéma ?&quot;</p>
</div>
<script>var CHATBOT_ID="cmo0f5yba000cyzqd0ah0ny8l";</script>
<script src="https://chat.botia.ai/assets/chat-widget.js"></script>
</body></html>`}
                  style={{ width: "100%", height: 720, border: "1px solid #e5e7eb", borderRadius: 20, boxShadow: "0 20px 40px rgba(10,37,64,0.12)" }}
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                  title="Assistant BotIA"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="py-20">
        <div className="container max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comment ça marche ?</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Un flux intelligent en 4 étapes, entièrement automatisé.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid md:grid-cols-4 gap-6"
          >
            {workflowSteps.map((item) => (
              <motion.div
                key={item.step}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="relative bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:shadow-gray-100/80 transition-shadow"
              >
                <div className="text-xs font-bold text-gray-300 mb-4">{item.step}</div>
                <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                  <item.icon size={20} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Advantages */}
      <section id="avantages" className="py-20 bg-gray-50/70">
        <div className="container max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pourquoi choisir SupportIA ?</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Une solution complète pour transformer votre support client.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {advantages.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:shadow-gray-100/80 transition-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <item.icon size={20} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ce que nos clients en disent</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:shadow-gray-100/80 transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={scaleIn}
          transition={{ duration: 0.7 }}
          className="container max-w-3xl mx-auto"
        >
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-blue-600/10 blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-teal-500/10 blur-[60px]" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Je veux cet assistant pour mon entreprise</h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-8">Discutons de votre projet. Nous configurons votre assistant IA en moins d'une semaine.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white text-base px-8 py-6 rounded-xl shadow-lg shadow-blue-600/20" asChild>
                  <a href="https://www.mak.agency/#contact">Prendre rendez-vous <ArrowRight size={18} className="ml-1" /></a>
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8 py-6 rounded-xl border-gray-600 text-gray-300 hover:bg-gray-700/50" asChild>
                  <a href="https://www.mak.agency/audit-ia">Audit IA gratuit</a>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-10">
        <div className="container max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center">
              <Headphones className="text-white" size={12} />
            </div>
            <span className="text-sm font-semibold text-gray-900">Support<span className="text-blue-600">IA</span></span>
            <span className="text-xs text-gray-400 border-l border-gray-200 pl-2">by Mak.Agency</span>
          </div>
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} Mak.Agency — Tous droits réservés</p>
          <a href="https://www.mak.agency" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">www.mak.agency</a>
        </div>
      </footer>
    </div>
  );
};

export default SupportIA1;
