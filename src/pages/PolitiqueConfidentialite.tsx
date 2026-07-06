import { Helmet } from "react-helmet-async";
import SeoBreadcrumbs from "@/components/SeoBreadcrumbs";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { Shield, UserCheck, Database, Target, Scale, Lock, Clock, FileKey, Mail, FileText, Cookie } from "lucide-react";

const sections = [
  {
    id: "preambule",
    icon: FileText,
    title: "1. Préambule",
    content: (
      <>
        <p className="text-muted-foreground mb-4">
          Mak Agency SARLU accorde une importance particulière à la protection des données personnelles de ses clients, prospects, partenaires et visiteurs.
        </p>
        <p className="text-muted-foreground">
          La présente politique a pour objectif d'informer les utilisateurs du site{" "}
          <a href="https://www.mak.agency" target="_blank" rel="noopener noreferrer" className="text-blue hover:underline">
            www.mak.agency
          </a>{" "}
          sur les données collectées, leur utilisation et leurs droits.
        </p>
      </>
    ),
  },
  {
    id: "responsable",
    icon: UserCheck,
    title: "2. Responsable du traitement",
    content: (
      <>
        <p className="mb-4">Le responsable du traitement est :</p>
        <div className="bg-card border border-border rounded-xl p-6 shadow-card mb-4">
          <p className="font-bold text-foreground mb-2">Mak Agency SARLU</p>
          <p className="text-muted-foreground">Villa Floride – Lot A 68 ter J, Ambohitrarahaba</p>
          <p className="text-muted-foreground mb-4">Antananarivo – Madagascar</p>
          <p className="text-muted-foreground">
            Contact :{" "}
            <a href="mailto:contact@mak.agency" className="text-blue hover:underline">
              contact@mak.agency
            </a>
          </p>
        </div>
      </>
    ),
  },
  {
    id: "donnees",
    icon: Database,
    title: "3. Données collectées",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Selon votre utilisation du site, nous pouvons collecter :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>nom et prénom ;</li>
          <li>adresse e-mail ;</li>
          <li>numéro de téléphone ;</li>
          <li>nom de société ;</li>
          <li>adresse IP ;</li>
          <li>données de navigation ;</li>
          <li>contenu des messages transmis via les formulaires.</li>
        </ul>
      </>
    ),
  },
  {
    id: "finalites",
    icon: Target,
    title: "4. Finalités du traitement",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les données sont collectées pour :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>répondre aux demandes de contact ;</li>
          <li>établir des devis ;</li>
          <li>fournir nos prestations ;</li>
          <li>assurer le support client ;</li>
          <li>améliorer nos services ;</li>
          <li>réaliser des statistiques d'audience ;</li>
          <li>respecter nos obligations légales.</li>
        </ul>
      </>
    ),
  },
  {
    id: "base-legale",
    icon: Scale,
    title: "5. Base légale",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les traitements reposent notamment sur :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>votre consentement ;</li>
          <li>l'exécution d'un contrat ;</li>
          <li>notre intérêt légitime ;</li>
          <li>nos obligations légales.</li>
        </ul>
      </>
    ),
  },
  {
    id: "destinataires",
    icon: Lock,
    title: "6. Destinataires des données",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les données sont accessibles uniquement :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
          <li>aux collaborateurs autorisés de Mak Agency ;</li>
          <li>à certains sous-traitants techniques (hébergement, messagerie, CRM, outils IA).</li>
        </ul>
        <p className="text-muted-foreground font-medium">Nous ne vendons jamais vos données personnelles.</p>
      </>
    ),
  },
  {
    id: "conservation",
    icon: Clock,
    title: "7. Conservation des données",
    content: (
      <p className="text-muted-foreground">
        Les données sont conservées uniquement pendant la durée nécessaire aux finalités poursuivies ou aux obligations légales applicables.
      </p>
    ),
  },
  {
    id: "securite",
    icon: FileKey,
    title: "8. Sécurité",
    content: (
      <p className="text-muted-foreground">
        Mak Agency met en œuvre des mesures techniques et organisationnelles raisonnables afin de protéger les données contre tout accès non autorisé, perte ou divulgation.
      </p>
    ),
  },
  {
    id: "droits",
    icon: Shield,
    title: "9. Vos droits",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Vous pouvez demander :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
          <li>l'accès à vos données ;</li>
          <li>leur rectification ;</li>
          <li>leur suppression ;</li>
          <li>la limitation du traitement ;</li>
          <li>l'opposition au traitement ;</li>
          <li>la portabilité lorsque applicable.</li>
        </ul>
        <p className="text-muted-foreground mb-2">Toute demande peut être adressée à :</p>
        <p className="text-muted-foreground">
          <a href="mailto:contact@mak.agency" className="text-blue hover:underline">
            contact@mak.agency
          </a>
        </p>
      </>
    ),
  },
  {
    id: "modification",
    icon: Mail,
    title: "10. Modification",
    content: (
      <p className="text-muted-foreground">
        La présente politique peut être modifiée à tout moment afin de tenir compte des évolutions légales ou techniques.
      </p>
    ),
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "11. Cookies et traçage",
    content: (
      <>
        <p className="text-muted-foreground mb-4">
          Lors de votre navigation sur{" "}
          <a href="https://www.mak.agency" target="_blank" rel="noopener noreferrer" className="text-blue hover:underline">
            www.mak.agency
          </a>
          , des cookies et technologies similaires peuvent être déposés sur votre terminal (ordinateur, tablette, smartphone).
        </p>

        <h3 className="text-base font-semibold text-foreground mb-3">11.1 Qu'est-ce qu'un cookie ?</h3>
        <p className="text-muted-foreground mb-4">
          Un cookie est un petit fichier texte déposé sur votre navigateur lors de la visite d'un site. Il permet de mémoriser des informations relatives à votre navigation et de personnaliser votre expérience.
        </p>

        <h3 className="text-base font-semibold text-foreground mb-3">11.2 Catégories de cookies utilisés</h3>
        <div className="space-y-3 mb-4">
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground">Cookies nécessaires</p>
            <p className="text-sm text-muted-foreground">
              Indispensables au fonctionnement du site (sécurité, navigation, authentification). Ils ne nécessitent pas de consentement et ne peuvent pas être désactivés.
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground">Cookies de préférences</p>
            <p className="text-sm text-muted-foreground">
              Permettent de mémoriser vos choix de langue, de thème et d'affichage afin de personnaliser votre expérience.
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground">Cookies analytiques (statistiques)</p>
            <p className="text-sm text-muted-foreground">
              Aident à comprendre comment le site est utilisé grâce à des données anonymisées : pages visitées, temps de passage, interactions.
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4">
            <p className="font-semibold text-foreground">Cookies marketing</p>
            <p className="text-sm text-muted-foreground">
              Utilisés pour proposer des contenus et communications adaptés à vos intérêts. Ces cookies ne sont déposés qu'après votre consentement.
            </p>
          </div>
        </div>

        <h3 className="text-base font-semibold text-foreground mb-3">11.3 Gestion du consentement</h3>
        <p className="text-muted-foreground mb-4">
          Lors de votre première visite, une bannière vous informe de l'utilisation des cookies et vous invite à exprimer votre choix. Vous pouvez :
        </p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
          <li>accepter l'ensemble des cookies ;</li>
          <li>refuser tous les cookies optionnels ;</li>
          <li>personnaliser vos préférences catégorie par catégorie.</li>
        </ul>
        <p className="text-muted-foreground mb-4">
          Votre consentement est valable pour une durée de 6 mois. Passé ce délai, nous vous solliciterons à nouveau.
        </p>

        <h3 className="text-base font-semibold text-foreground mb-3">11.4 Comment modifier vos préférences</h3>
        <p className="text-muted-foreground mb-4">
          Vous pouvez modifier ou retirer votre consentement à tout moment via la bannière de gestion des cookies affichée en bas de votre écran lors de votre première visite, ou en effaçant les cookies de votre navigateur.
        </p>
        <p className="text-muted-foreground mb-4">
          La plupart des navigateurs permettent de gérer les cookies dans leurs paramètres (Chrome, Firefox, Safari, Edge, etc.). Vous pouvez ainsi bloquer certains cookies ou être alerté(e) lors de leur dépôt.
        </p>

        <h3 className="text-base font-semibold text-foreground mb-3">11.5 Responsable du dépôt des cookies</h3>
        <p className="text-muted-foreground">
          Le responsable du traitement des données issues des cookies est Mak Agency SARLU. Pour toute question, contactez{" "}
          <a href="mailto:contact@mak.agency" className="text-blue hover:underline">
            contact@mak.agency
          </a>
          .
        </p>
      </>
    ),
  },
];

const PolitiqueConfidentialite = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <SeoBreadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Politique de confidentialité", path: "/politique-confidentialite" }]} />

    <Helmet>
      <title>Politique de confidentialité | Mak.Agency</title>
      <meta name="description" content="Politique de confidentialité de Mak.Agency : données collectées, finalités, base légale, conservation, sécurité et vos droits RGPD." />
    </Helmet>

    {/* Hero */}
    <section className="gradient-hero pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="container relative text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light text-sm mb-6">
          <Shield size={14} />
          Protection des données
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-4">
          Politique de confidentialité
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Informations sur la collecte, l'utilisation et la protection de vos données personnelles.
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

export default PolitiqueConfidentialite;
