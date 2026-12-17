import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

type Status = "loading" | "valid" | "already" | "invalid" | "success" | "error";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export default function Unsubscribe() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    if (!token) { setStatus("invalid"); return; }
    fetch(`${SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${token}`, {
      headers: { apikey: ANON_KEY },
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.valid === false && d.reason === "already_unsubscribed") setStatus("already");
        else if (d.valid) setStatus("valid");
        else setStatus("invalid");
      })
      .catch(() => setStatus("invalid"));
  }, [token]);

  const handleUnsubscribe = async () => {
    setStatus("loading");
    try {
      const { data } = await supabase.functions.invoke("handle-email-unsubscribe", { body: { token } });
      if (data?.success) setStatus("success");
      else if (data?.reason === "already_unsubscribed") setStatus("already");
      else setStatus("error");
    } catch { setStatus("error"); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full text-center space-y-6">
        {status === "loading" && <Loader2 className="mx-auto h-8 w-8 animate-spin text-muted-foreground" />}
        {status === "valid" && (
          <>
            <h1 className="text-2xl font-bold text-foreground">Se désabonner</h1>
            <p className="text-muted-foreground">Vous ne recevrez plus d'emails de notre part.</p>
            <Button onClick={handleUnsubscribe} variant="destructive">Confirmer le désabonnement</Button>
          </>
        )}
        {status === "success" && (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
            <h1 className="text-2xl font-bold text-foreground">Désabonnement confirmé</h1>
            <p className="text-muted-foreground">Vous avez été désabonné avec succès.</p>
          </>
        )}
        {status === "already" && (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-muted-foreground" />
            <h1 className="text-2xl font-bold text-foreground">Déjà désabonné</h1>
            <p className="text-muted-foreground">Vous êtes déjà désabonné de nos emails.</p>
          </>
        )}
        {status === "invalid" && (
          <>
            <XCircle className="mx-auto h-12 w-12 text-destructive" />
            <h1 className="text-2xl font-bold text-foreground">Lien invalide</h1>
            <p className="text-muted-foreground">Ce lien de désabonnement est invalide ou expiré.</p>
          </>
        )}
        {status === "error" && (
          <>
            <XCircle className="mx-auto h-12 w-12 text-destructive" />
            <h1 className="text-2xl font-bold text-foreground">Erreur</h1>
            <p className="text-muted-foreground">Une erreur est survenue. Veuillez réessayer.</p>
          </>
        )}
      </div>
    </div>
  );
}
