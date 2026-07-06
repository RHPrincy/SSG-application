import { Helmet } from "react-helmet-async";
import SeoBreadcrumbs from "@/components/SeoBreadcrumbs";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { FileText, CheckCircle, Globe, Lock, Bot, Copyright, Shield, ExternalLink, Edit3, Scale } from "lucide-react";

const sections = [
  {
    id: "objet",
    icon: FileText,
    title: "1. Objet",
    content: (
      <p className="text-muted-foreground">
        Les présentes CGU définissent les conditions d'accès et d'utilisation du site{" "}
        <a href="https://www.mak.agency" target="_blank" rel="noopener noreferrer" className="text-blue hover:underline">
          www.mak.agency
        </a>
        .
      </p>
    ),
  },
  {
    id: "acceptation",
    icon: CheckCircle,
    title: "2. Acceptation",
    content: (
      <p className="text-muted-foreground">
        Toute navigation sur le site implique l'acceptation des présentes CGU.
      </p>
    ),
  },
  {
    id: "acces",
    icon: Globe,
    title: "3. Accès au site",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Le site est accessible 24h/24 et 7j/7 sous réserve :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>des opérations de maintenance ;</li>
          <li>des interruptions techniques ;</li>
          <li>des cas de force majeure.</li>
        </ul>
      </>
    ),
  },
  {
    id: "utilisation",
    icon: Lock,
    title: "4. Utilisation autorisée",
    content: (
      <>
        <p className="text-muted-foreground mb-4">L'utilisateur s'engage à :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>utiliser le site de manière légale ;</li>
          <li>ne pas perturber son fonctionnement ;</li>
          <li>ne pas tenter d'accéder à des zones non autorisées.</li>
        </ul>
      </>
    ),
  },
  {
    id: "ia",
    icon: Bot,
    title: "5. Services IA et démonstrations",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Certaines fonctionnalités peuvent reposer sur des systèmes d'intelligence artificielle.</p>
        <p className="text-muted-foreground mb-4">Les résultats générés :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>peuvent comporter des erreurs ;</li>
          <li>sont fournis à titre informatif ;</li>
          <li>doivent être vérifiés avant toute utilisation professionnelle ou décision importante.</li>
        </ul>
      </>
    ),
  },
  {
    id: "propriete",
    icon: Copyright,
    title: "6. Propriété intellectuelle",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Tous les contenus du site sont protégés par les lois relatives à la propriété intellectuelle.</p>
        <p className="text-muted-foreground">Toute reproduction non autorisée est interdite.</p>
      </>
    ),
  },
  {
    id: "responsabilite",
    icon: Shield,
    title: "7. Limitation de responsabilité",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Mak Agency ne saurait être tenue responsable :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>d'une mauvaise utilisation du site ;</li>
          <li>des décisions prises à partir des informations fournies ;</li>
          <li>des interruptions ou indisponibilités temporaires.</li>
        </ul>
      </>
    ),
  },
  {
    id: "liens",
    icon: ExternalLink,
    title: "8. Liens externes",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Le site peut contenir des liens vers des sites tiers.</p>
        <p className="text-muted-foreground">Mak Agency n'exerce aucun contrôle sur ces ressources externes.</p>
      </>
    ),
  },
  {
    id: "modification",
    icon: Edit3,
    title: "9. Modification des CGU",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Mak Agency se réserve le droit de modifier les présentes CGU à tout moment.</p>
        <p className="text-muted-foreground">Les nouvelles versions prennent effet dès leur publication sur le site.</p>
      </>
    ),
  },
  {
    id: "droit",
    icon: Scale,
    title: "10. Droit applicable",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les présentes CGU sont régies par le droit malgache.</p>
        <p className="text-muted-foreground">Tout différend relèvera des juridictions compétentes d'Antananarivo.</p>
      </>
    ),
  },
];

const CGU = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <SeoBreadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "CGU", path: "/cgu" }]} />

    <Helmet>
      <title>Conditions Générales d'Utilisation | Mak.Agency</title>
      <meta name="description" content="Conditions Générales d'Utilisation de Mak.Agency : accès au site, services IA, propriété intellectuelle et responsabilité." />
    </Helmet>

    {/* Hero */}
    <section className="gradient-hero pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="container relative text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light text-sm mb-6">
          <Scale size={14} />
          Règles d'utilisation
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-4">
          Conditions Générales d'Utilisation
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Les règles d'accès et d'utilisation du site Mak.Agency.
        </p>
      </div>
    </section>

    {/* Content */}
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl">
        <div className="space-y-12">
          {sections.map(({ id, icon: Icon, title, content }) => (
            <div key={id} id={id} className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue/10 flex items-center justify-center">
                  <Icon size={20} className="text-blue" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground">{title}</h2>
              </div>
              <Separator className="mb-5" />
              <div className="prose prose-sm max-w-none text-foreground">
                {content}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue hover:text-blue-light transition-colors"
          >
            ← Retour à l'accueil
          </Link>
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default CGU;
