import { useState } from "react";
import { Link } from "react-router-dom";
import { Cookie, Settings, X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { useCookieConsent, type CookieConsent } from "@/hooks/use-cookie-consent";

interface CookieCategory {
  key: keyof CookieConsent;
  title: string;
  description: string;
  required?: boolean;
}

const CATEGORIES: CookieCategory[] = [
  {
    key: "necessary",
    title: "Nécessaires",
    description: "Indispensables au fonctionnement du site (sécurité, navigation, authentification). Ne peuvent pas être désactivés.",
    required: true,
  },
  {
    key: "preferences",
    title: "Préférences",
    description: "Mémorisent vos choix de langue, de thème et d'affichage pour personnaliser votre expérience.",
  },
  {
    key: "analytics",
    title: "Statistiques",
    description: "Nous aident à comprendre comment le site est utilisé grâce à des données anonymisées (pages visitées, temps de passage).",
  },
  {
    key: "marketing",
    title: "Marketing",
    description: "Utilisés pour proposer des contenus et communications adaptés à vos intérêts.",
  },
];

interface CookieConsentProps {
  className?: string;
}

export default function CookieConsent({ className }: CookieConsentProps) {
  const { consent, hasResponded, isReady, acceptAll, rejectAll, updateConsent } = useCookieConsent();
  const [open, setOpen] = useState(false);
  const [localConsent, setLocalConsent] = useState<CookieConsent>(consent);

  if (!isReady || hasResponded) return null;

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) setLocalConsent(consent);
  };

  const handleSavePreferences = () => {
    Object.entries(localConsent).forEach(([key, value]) => {
      updateConsent(key as keyof CookieConsent, value as boolean);
    });
    setOpen(false);
  };

  return (
    <div
      role="region"
      aria-label="Gestion des cookies"
      className={cn(
        "fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-xl border border-border bg-card/95 p-4 shadow-xl backdrop-blur-md md:bottom-6 md:left-6 md:right-6 md:p-5",
        className
      )}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-5">
        <div className="flex-shrink-0">
          <div className="rounded-xl bg-blue/10 p-3">
            <Cookie className="h-5 w-5 text-blue" aria-hidden />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-semibold text-foreground">Votre confidentialité compte</h3>
            <button
              type="button"
              onClick={rejectAll}
              className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Refuser tous les cookies et fermer"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
            Nous utilisons des cookies et technologies similaires pour améliorer votre navigation,
            mesurer l'audience et vous proposer des contenus personnalisés. Vous pouvez accepter
            l'ensemble des cookies, les refuser ou choisir catégorie par catégorie.
          </p>

          <p className="mt-2 text-xs text-muted-foreground">
            Pour en savoir plus, consultez notre{" "}
            <Link to="/politique-confidentialite" className="text-blue hover:underline">
              politique de confidentialité
            </Link>
            .
          </p>

          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <Button variant="outline" size="sm" onClick={rejectAll}>
              Tout refuser
            </Button>
            <Button variant="outline" size="sm" onClick={acceptAll}>
              Tout accepter
            </Button>

            <Dialog open={open} onOpenChange={handleOpenChange}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1.5">
                  <Settings className="h-4 w-4" />
                  Gérer les préférences
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-lg">
                    <ShieldCheck className="h-5 w-5 text-blue" />
                    Préférences de cookies
                  </DialogTitle>
                  <DialogDescription>
                    Personnalisez les catégories de cookies que vous souhaitez autoriser.
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-2 space-y-4">
                  {CATEGORIES.map(({ key, title, description, required }) => (
                    <div
                      key={key}
                      className="flex items-start justify-between gap-4 rounded-lg border border-border bg-card p-4"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-foreground">{title}</h4>
                          {required && (
                            <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                              Obligatoire
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{description}</p>
                      </div>
                      <Switch
                        checked={localConsent[key]}
                        disabled={required}
                        onCheckedChange={(checked) => {
                          setLocalConsent((prev) => ({ ...prev, [key]: checked }));
                        }}
                        aria-label={`Autoriser les cookies ${title.toLowerCase()}`}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Annuler
                  </Button>
                  <Button onClick={handleSavePreferences}>
                    Enregistrer mes choix
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}
