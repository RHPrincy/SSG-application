import { useState } from "react";
import { ShieldCheck, Lock, Trash2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface PrivacyBannerProps {
  variant?: "default" | "compact";
  className?: string;
}

const LOCAL_KEYS = [
  "starInterviewReports",
  "starInterviewEvaluations",
  "starInterviewQuestions",
  "starInterviewJobDescriptions",
  "starInterviewAnalyses",
];
const SESSION_KEYS = ["starInterviewContext"];

function clearLocalData() {
  try {
    LOCAL_KEYS.forEach((k) => localStorage.removeItem(k));
    SESSION_KEYS.forEach((k) => sessionStorage.removeItem(k));
    // Nettoyage complémentaire : toutes les clés starInterview*
    Object.keys(localStorage)
      .filter((k) => k.toLowerCase().startsWith("starinterview"))
      .forEach((k) => localStorage.removeItem(k));
    toast.success("Vos données locales ont été effacées.");
  } catch {
    toast.error("Impossible d'effacer les données locales.");
  }
}

export default function PrivacyBanner({ variant = "default", className }: PrivacyBannerProps) {
  const [open, setOpen] = useState(false);
  const isCompact = variant === "compact";

  return (
    <div
      role="region"
      aria-label="Information confidentialité"
      className={cn(
        "rounded-lg border border-border bg-card/60 backdrop-blur-sm",
        isCompact ? "px-4 py-3" : "p-4 md:p-5",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          <div className="rounded-md bg-primary/10 p-2">
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="text-sm font-semibold text-foreground">
              Confidentialité & RGPD
            </p>
            <span className="text-xs text-muted-foreground">
              Vos données restent sous votre contrôle.
            </span>
          </div>

          {!isCompact && (
            <ul className="mt-2 grid gap-1.5 text-xs text-muted-foreground sm:grid-cols-3">
              <li className="flex items-start gap-1.5">
                <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                <span>Parsing des fichiers effectué localement dans votre navigateur.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                <span>Aucun stockage serveur : le texte est uniquement transmis à l'IA pour analyse.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                <span>Historiques conservés uniquement sur votre appareil.</span>
              </li>
            </ul>
          )}

          <div className="mt-2">
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  En savoir plus
                  <ExternalLink className="h-3 w-3" aria-hidden />
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    Confidentialité & traitement des données
                  </DialogTitle>
                  <DialogDescription>
                    Comment vos CV, notes et fiches de poste sont traités.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 text-sm text-foreground">
                  <section>
                    <h4 className="font-semibold mb-1">Flux des données</h4>
                    <p className="text-muted-foreground">
                      Vos fichiers (PDF, DOCX, TXT) sont lus et convertis en texte
                      directement dans votre navigateur. Seul le texte extrait est
                      ensuite envoyé à notre fonction sécurisée, puis transmis au
                      moteur IA (Google Gemini via Lovable AI Gateway) pour générer
                      le résultat. Les fichiers binaires ne quittent jamais votre
                      appareil.
                    </p>
                  </section>

                  <section>
                    <h4 className="font-semibold mb-1">Conservation</h4>
                    <p className="text-muted-foreground">
                      Aucune donnée n'est stockée sur nos serveurs. Les historiques
                      de résultats sont sauvegardés uniquement dans le
                      <code className="mx-1 rounded bg-muted px-1 py-0.5 text-xs">localStorage</code>
                      de votre navigateur, accessibles à vous seul.
                    </p>
                  </section>

                  <section>
                    <h4 className="font-semibold mb-1">Recommandation</h4>
                    <p className="text-muted-foreground">
                      Pour limiter les risques, pensez à anonymiser les CV avant
                      analyse (retirer nom, email, téléphone, photo) si la
                      réglementation interne de votre entreprise l'exige.
                    </p>
                  </section>

                  <section>
                    <h4 className="font-semibold mb-1">Vos droits RGPD</h4>
                    <p className="text-muted-foreground">
                      Conformément au RGPD, vous pouvez à tout moment effacer
                      l'intégralité des données conservées dans votre navigateur :
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mt-3"
                      onClick={() => {
                        clearLocalData();
                        setOpen(false);
                      }}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Effacer mes données locales
                    </Button>
                  </section>
                </div>

                <DialogFooter>
                  <Button variant="default" onClick={() => setOpen(false)}>
                    J'ai compris
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}
