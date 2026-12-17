import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoBreadcrumbs from "@/components/SeoBreadcrumbs";
import { Separator } from "@/components/ui/separator";
import { Scale, Building2, Server, Copyright, Shield, ExternalLink, Mail, Cookie, Briefcase, Gavel } from "lucide-react";

const sections = [
  {
    id: "editeur",
    icon: Building2,
    title: "Éditeur du site",
    content: (
      <>
        <p className="mb-4">Le présent site est édité par :</p>
        <div className="bg-card border border-border rounded-xl p-6 shadow-card mb-4">
          <p className="font-bold text-foreground mb-2">Mak Agency SARLU</p>
          <p className="text-muted-foreground">Villa Floride</p>
          <p className="text-muted-foreground">Lot A 68 ter J, Ambohitrarahaba</p>
          <p className="text-muted-foreground">Antananarivo – Madagascar</p>
          <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
            <li><strong className="text-foreground">RCS :</strong> 2025B01346</li>
            <li><strong className="text-foreground">STAT :</strong> 62011112025011374</li>
            <li><strong className="text-foreground">NIF :</strong> 5019463587</li>
          </ul>
        </div>
        <p className="text-muted-foreground">
          E-mail :{" "}
          <a href="mailto:contact@mak.agency" className="text-blue hover:underline">
            contact@mak.agency
          </a>
          <br />
          Site web :{" "}
          <a href="https://www.mak.agency" target="_blank" rel="noopener noreferrer" className="text-blue hover:underline">
            www.mak.agency
          </a>
        </p>
        <p className="mt-4 text-muted-foreground">
          Le directeur de la publication est le représentant légal de Mak Agency SARLU.
        </p>
      </>
    ),
  },
  {
    id: "hebergement",
    icon: Server,
    title: "Hébergement",
    content: (
      <>
        <p className="mb-4">Le site est hébergé par :</p>
        <div className="bg-card border border-border rounded-xl p-6 shadow-card mb-4">
          <p className="font-bold text-foreground mb-2">Lovable Labs Sweden AB</p>
          <p className="text-muted-foreground">Tunnelgatan 5</p>
          <p className="text-muted-foreground">111 37 Stockholm</p>
          <p className="text-muted-foreground">Suède</p>
        </div>
        <p className="text-muted-foreground">
          Site web :{" "}
          <a href="https://lovable.dev" target="_blank" rel="noopener noreferrer" className="text-blue hover:underline inline-flex items-center gap-1">
            https://lovable.dev <ExternalLink size={14} />
          </a>
        </p>
        <p className="mt-4 text-muted-foreground">
          Mak Agency SARLU n'est pas responsable des éventuelles interruptions de service ou indisponibilités imputables à l'hébergeur.
        </p>
      </>
    ),
  },
  {
    id: "propriete",
    icon: Copyright,
    title: "Propriété intellectuelle",
    content: (
      <>
        <p className="text-muted-foreground mb-4">
          L'ensemble des éléments présents sur le site{" "}
          <a href="https://www.mak.agency" target="_blank" rel="noopener noreferrer" className="text-blue hover:underline">
            www.mak.agency
          </a>
          , notamment les textes, images, illustrations, logos, graphismes, vidéos, icônes, marques, logiciels et contenus, sont protégés par les dispositions relatives à la propriété intellectuelle.
        </p>
        <p className="text-muted-foreground mb-4">
          Sauf autorisation écrite préalable de Mak Agency SARLU, toute reproduction, représentation, modification, publication, adaptation ou exploitation, totale ou partielle, de tout élément du site est strictement interdite.
        </p>
        <p className="text-muted-foreground">
          Toute utilisation non autorisée pourra faire l'objet de poursuites conformément à la législation applicable.
        </p>
      </>
    ),
  },
  {
    id: "responsabilite",
    icon: Shield,
    title: "Limitation de responsabilité",
    content: (
      <>
        <p className="text-muted-foreground mb-4">
          Mak Agency SARLU s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur le site. Toutefois, aucune garantie n'est accordée quant à l'exhaustivité, l'exactitude ou l'actualité des contenus.
        </p>
        <p className="text-muted-foreground mb-4">
          L'utilisateur reconnaît utiliser les informations disponibles sur le site sous sa seule responsabilité.
        </p>
        <p className="text-muted-foreground mb-2">Mak Agency SARLU ne pourra être tenue responsable :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>des dommages directs ou indirects résultant de l'utilisation du site ;</li>
          <li>des interruptions temporaires du service ;</li>
          <li>des erreurs ou omissions présentes dans les contenus ;</li>
          <li>des conséquences liées à l'utilisation des informations fournies.</li>
        </ul>
      </>
    ),
  },
  {
    id: "liens",
    icon: ExternalLink,
    title: "Liens externes",
    content: (
      <p className="text-muted-foreground">
        Le site peut contenir des liens vers des sites tiers. Mak Agency SARLU n'exerce aucun contrôle sur ces sites et ne saurait être tenue responsable de leur contenu, de leurs pratiques ou de leur disponibilité.
      </p>
    ),
  },
  {
    id: "donnees",
    icon: Mail,
    title: "Données personnelles",
    content: (
      <>
        <p className="text-muted-foreground mb-4">
          Mak Agency SARLU peut être amenée à collecter certaines données personnelles dans le cadre :
        </p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
          <li>des formulaires de contact ;</li>
          <li>des demandes de devis ;</li>
          <li>des échanges commerciaux ;</li>
          <li>de l'utilisation des services proposés sur le site.</li>
        </ul>
        <p className="text-muted-foreground mb-4">
          Les données collectées sont utilisées exclusivement pour répondre aux demandes des utilisateurs, assurer le suivi commercial et améliorer les services proposés.
        </p>
        <p className="text-muted-foreground mb-4">
          Les données ne sont ni vendues ni cédées à des tiers sans consentement préalable, sauf obligation légale.
        </p>
        <p className="text-muted-foreground mb-4">
          Toute personne dispose d'un droit d'accès, de rectification, de suppression ou d'opposition concernant ses données personnelles.
        </p>
        <p className="text-muted-foreground">
          Pour exercer ces droits, il convient de contacter :{" "}
          <a href="mailto:contact@mak.agency" className="text-blue hover:underline">
            contact@mak.agency
          </a>
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    icon: Cookie,
    title: "Cookies",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Le site peut utiliser des cookies ou technologies similaires afin :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
          <li>d'améliorer l'expérience utilisateur ;</li>
          <li>d'assurer le bon fonctionnement du site ;</li>
          <li>de mesurer l'audience et les performances.</li>
        </ul>
        <p className="text-muted-foreground">
          L'utilisateur peut à tout moment configurer son navigateur afin de refuser tout ou partie des cookies.
        </p>
      </>
    ),
  },
  {
    id: "services",
    icon: Briefcase,
    title: "Activités et prestations",
    content: (
      <>
        <p className="text-muted-foreground mb-4">
          Mak Agency SARLU est une agence spécialisée dans le conseil, la conception, le développement et l'intégration de solutions d'intelligence artificielle et de technologies numériques à destination des entreprises, des institutions et des organisations.
        </p>
        <p className="text-muted-foreground mb-4">Ses domaines d'intervention comprennent notamment :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
          <li>Agents IA métiers : conception et déploiement d'agents intelligents adaptés aux besoins spécifiques des organisations ;</li>
          <li>Assistants conversationnels : chatbots, assistants virtuels et solutions d'interaction multicanale ;</li>
          <li>Automatisation intelligente : optimisation des processus métiers, intégration de systèmes et orchestration de workflows ;</li>
          <li>Intelligence décisionnelle et analyse de données : tableaux de bord, outils d'aide à la décision, analyse prédictive et valorisation des données ;</li>
          <li>Intelligence documentaire : exploitation, recherche, analyse et traitement intelligent des documents et des bases de connaissances ;</li>
          <li>Applications intelligentes et solutions SaaS : conception, développement et intégration de solutions numériques sur mesure intégrant l'intelligence artificielle ;</li>
          <li>Conseil et accompagnement stratégique : audit, identification des cas d'usage, stratégie d'adoption de l'intelligence artificielle, gouvernance et accompagnement technique à la conformité des systèmes IA.</li>
        </ul>
        <p className="text-muted-foreground mb-4">
          Mak Agency SARLU accompagne ses clients à Madagascar et à l'international dans l'adoption et l'intégration de solutions technologiques adaptées à leurs enjeux opérationnels et stratégiques.
        </p>
        <p className="text-muted-foreground">
          Les informations, services et solutions présentés sur le présent site sont fournis à titre informatif et indicatif. Ils ne constituent ni une offre contractuelle ferme ni un engagement de résultat. Toute prestation fait l'objet de conditions contractuelles spécifiques convenues entre les parties.
        </p>
      </>
    ),
  },
  {
    id: "droit",
    icon: Gavel,
    title: "Droit applicable",
    content: (
      <p className="text-muted-foreground">
        Les présentes mentions légales sont régies par les lois en vigueur à Madagascar. En cas de litige relatif à l'utilisation du site, et à défaut de résolution amiable, les tribunaux compétents d'Antananarivo seront seuls compétents.
      </p>
    ),
  },
  {
    id: "contact",
    icon: Mail,
    title: "Contact",
    content: (
      <>
        <p className="text-muted-foreground mb-4">
          Pour toute question concernant le site ou les présentes mentions légales :
        </p>
        <div className="bg-card border border-border rounded-xl p-6 shadow-card">
          <p className="font-bold text-foreground mb-2">Mak Agency SARLU</p>
          <p className="text-muted-foreground">Villa Floride – Lot A 68 ter J, Ambohitrarahaba</p>
          <p className="text-muted-foreground mb-4">Antananarivo – Madagascar</p>
          <p className="text-muted-foreground">
            E-mail :{" "}
            <a href="mailto:contact@mak.agency" className="text-blue hover:underline">
              contact@mak.agency
            </a>
          </p>
        </div>
      </>
    ),
  },
];

const MentionsLegales = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <SeoBreadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "Mentions légales", path: "/mentions-legales" }]} />

    <Helmet>
      <title>Mentions légales | Mak.Agency</title>
      <meta name="description" content="Mentions légales du site Mak.Agency : éditeur, hébergement, propriété intellectuelle, responsabilité, données personnelles et contact." />
    </Helmet>

    {/* Hero */}
    <section className="gradient-hero pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="container relative text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light text-sm mb-6">
          <Scale size={14} />
          Informations légales
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-4">
          Mentions légales
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Transparence sur l'édition, l'hébergement et l'utilisation du site Mak.Agency.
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

export default MentionsLegales;
