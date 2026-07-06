import { Helmet } from "react-helmet-async";
import SeoBreadcrumbs from "@/components/SeoBreadcrumbs";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { FileText, Briefcase, ShoppingCart, CreditCard, Clock, Truck, UserCheck, Lock, Shield, Bot, TrendingUp, XCircle, Scale, Gavel } from "lucide-react";

const sections = [
  {
    id: "objet",
    icon: Briefcase,
    title: "1. Objet",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les présentes CGV régissent les prestations proposées par Mak Agency SARLU, notamment :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>conseil en intelligence artificielle ;</li>
          <li>création d'agents IA ;</li>
          <li>chatbots ;</li>
          <li>automatisation de processus ;</li>
          <li>intégration de solutions numériques ;</li>
          <li>développement web ;</li>
          <li>maintenance et accompagnement.</li>
        </ul>
      </>
    ),
  },
  {
    id: "commande",
    icon: ShoppingCart,
    title: "2. Commande",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Toute commande implique l'acceptation pleine et entière des présentes CGV.</p>
        <p className="text-muted-foreground">La commande devient définitive après validation du devis ou paiement convenu.</p>
      </>
    ),
  },
  {
    id: "prix",
    icon: FileText,
    title: "3. Prix",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les prix sont indiqués en Ariary, Euro ou toute autre devise précisée sur le devis.</p>
        <p className="text-muted-foreground">Sauf mention contraire, les prix sont hors taxes et hors frais spécifiques éventuels.</p>
      </>
    ),
  },
  {
    id: "paiement",
    icon: CreditCard,
    title: "4. Paiement",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Sauf accord particulier :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
          <li>acompte de 50 % à la commande ;</li>
          <li>solde à la livraison.</li>
        </ul>
        <p className="text-muted-foreground">Les abonnements sont facturés périodiquement selon l'offre souscrite.</p>
      </>
    ),
  },
  {
    id: "retard",
    icon: Clock,
    title: "5. Retard de paiement",
    content: (
      <>
        <p className="text-muted-foreground mb-4">En cas de retard de paiement, Mak Agency pourra :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>suspendre les prestations ;</li>
          <li>suspendre l'accès aux services ;</li>
          <li>résilier le contrat après mise en demeure restée sans effet.</li>
        </ul>
      </>
    ),
  },
  {
    id: "delais",
    icon: Truck,
    title: "6. Délais",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les délais communiqués sont indicatifs.</p>
        <p className="text-muted-foreground mb-4">Mak Agency ne pourra être tenue responsable des retards causés par :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>le client ;</li>
          <li>un prestataire tiers ;</li>
          <li>un cas de force majeure.</li>
        </ul>
      </>
    ),
  },
  {
    id: "obligations-client",
    icon: UserCheck,
    title: "7. Obligations du client",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Le client s'engage à :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>fournir des informations exactes ;</li>
          <li>collaborer activement au projet ;</li>
          <li>respecter les conditions d'utilisation des solutions déployées.</li>
        </ul>
      </>
    ),
  },
  {
    id: "propriete",
    icon: Lock,
    title: "8. Propriété intellectuelle",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les créations demeurent la propriété de Mak Agency jusqu'au paiement intégral des sommes dues.</p>
        <p className="text-muted-foreground">Les composants tiers, API ou logiciels externes restent soumis à leurs licences respectives.</p>
      </>
    ),
  },
  {
    id: "responsabilite",
    icon: Shield,
    title: "9. Responsabilité",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Mak Agency est tenue à une obligation de moyens et non de résultat.</p>
        <p className="text-muted-foreground">Les performances commerciales, le référencement, les ventes ou les gains générés ne peuvent être garantis.</p>
      </>
    ),
  },
  {
    id: "services-ia",
    icon: Bot,
    title: "10. Services IA",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les réponses produites par les systèmes d'intelligence artificielle sont générées automatiquement.</p>
        <p className="text-muted-foreground">Le client demeure seul responsable de la vérification et de l'utilisation des contenus générés.</p>
      </>
    ),
  },
  {
    id: "revision",
    icon: TrendingUp,
    title: "11. Révision tarifaire",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Mak Agency pourra réviser ses tarifs en cas :</p>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
          <li>d'évolution des coûts des fournisseurs ;</li>
          <li>d'augmentation du volume d'utilisation ;</li>
          <li>d'ajout de fonctionnalités ;</li>
          <li>d'évolution réglementaire ou technologique.</li>
        </ul>
        <p className="text-muted-foreground">Un préavis de trente (30) jours sera communiqué au client.</p>
      </>
    ),
  },
  {
    id: "resiliation",
    icon: XCircle,
    title: "12. Résiliation",
    content: (
      <p className="text-muted-foreground">
        Sauf disposition contraire, chaque partie peut mettre fin à la relation contractuelle avec un préavis de trente (30) jours.
      </p>
    ),
  },
  {
    id: "droit",
    icon: Scale,
    title: "13. Droit applicable",
    content: (
      <>
        <p className="text-muted-foreground mb-4">Les présentes CGV sont soumises au droit malgache.</p>
        <p className="text-muted-foreground">
          Tout litige relèvera de la compétence des juridictions d'Antananarivo après tentative de règlement amiable.
        </p>
      </>
    ),
  },
  {
    id: "ia",
    icon: Gavel,
    title: "14. Clause spéciale IA",
    content: (
      <>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">
          <li>Les réponses générées par l'IA peuvent contenir des erreurs ;</li>
          <li>Le client doit vérifier les informations avant utilisation ;</li>
          <li>Mak Agency n'est pas responsable des décisions prises sur la seule base des réponses d'un agent IA ;</li>
          <li>Les coûts des fournisseurs IA (OpenAI, Anthropic, Google, etc.) peuvent entraîner une adaptation des tarifs.</li>
        </ul>
      </>
    ),
  },
];

const CGV = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <SeoBreadcrumbs items={[{ name: "Accueil", path: "/" }, { name: "CGV", path: "/cgv" }]} />

    <Helmet>
      <title>Conditions Générales de Vente | Mak.Agency</title>
      <meta name="description" content="Conditions Générales de Vente de Mak.Agency : commande, paiement, délais, propriété intellectuelle, responsabilité et clause IA." />
    </Helmet>

    {/* Hero */}
    <section className="gradient-hero pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue/10 blur-[120px]" />
      <div className="container relative text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue/30 bg-blue/10 text-blue-light text-sm mb-6">
          <Scale size={14} />
          Conditions commerciales
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-4">
          Conditions Générales de Vente
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Les règles applicables à nos prestations de conseil, développement et services IA.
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

export default CGV;
