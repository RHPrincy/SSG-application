// Edge function: lexora-generate-document
// Génère un document juridique français complet via Lovable AI Gateway.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface Body {
  documentType: string;   // ex: "CGV", "Mentions légales", "NDA", "Contrat de prestation"
  context: string;        // contexte / besoin
  parties?: string;       // identités des parties
  duree?: string;
  remuneration?: string;
  juridiction?: string;
  optionsSpecifiques?: string;
}

const SYSTEM_PROMPT = `Tu es Lexora, juriste rédacteur français senior. Tu rédiges des documents juridiques professionnels, complets, conformes au droit français en vigueur (Code civil, Code de commerce, RGPD, Loi pour la confiance dans l'économie numérique, etc.).
Tu réponds UNIQUEMENT en JSON strict valide, sans markdown ni texte autour.`;

function buildPrompt(b: Body): string {
  return `Rédige un document juridique professionnel et complet.

Type de document : ${b.documentType}
Contexte / objet : ${b.context}
Parties : ${b.parties || "À déduire du contexte"}
Durée : ${b.duree || "À adapter"}
Rémunération : ${b.remuneration || "À adapter"}
Juridiction : ${b.juridiction || "Tribunaux français compétents"}
Options spécifiques : ${b.optionsSpecifiques || "Aucune"}

Consigne : produis un document JURIDIQUEMENT solide, structuré en articles numérotés, prêt à être personnalisé. Utilise un français juridique impeccable. Mentionne les références légales pertinentes (articles du Code civil, etc.) quand approprié.

Réponds en JSON STRICT :
{
  "titre": string,                                    // titre du document
  "preambule": string,                                // exposé préalable / "Entre les soussignés"
  "articles": [                                       // 8 à 20 articles
    { "numero": string, "titre": string, "contenu": string }   // contenu peut contenir plusieurs paragraphes (séparés par \\n)
  ],
  "clausesFinales": string,                           // clauses de fin : loi applicable, juridiction, élection de domicile
  "signature": string,                                // bloc signature "Fait à ..., le ..."
  "mentionsLegalesRappel": string[],                  // points d'attention / mentions obligatoires à vérifier
  "recommandations": string[]                         // 3-5 recommandations pour l'utilisateur (faire valider, personnaliser, etc.)
}`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = (await req.json()) as Body;
    if (!body?.documentType || !body?.context) {
      return new Response(JSON.stringify({ error: "documentType et context requis." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "LOVABLE_API_KEY manquante." }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const aiResp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Lovable-API-Key": apiKey },
      body: JSON.stringify({
        model: "google/gemini-2.5-pro",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: buildPrompt(body) },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (aiResp.status === 402) {
      return new Response(JSON.stringify({ error: "Crédits IA épuisés." }), {
        status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (aiResp.status === 429) {
      return new Response(JSON.stringify({ error: "Trop de requêtes." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!aiResp.ok) {
      const t = await aiResp.text();
      console.error("AI error", aiResp.status, t);
      return new Response(JSON.stringify({ error: `Erreur IA (${aiResp.status}).` }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await aiResp.json();
    const content: string = data?.choices?.[0]?.message?.content ?? "{}";
    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      parsed = JSON.parse(content.replace(/```json|```/g, "").trim());
    }

    return new Response(JSON.stringify({ document: parsed }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("lexora-generate-document error:", err);
    const message = err instanceof Error ? err.message : "Erreur inconnue";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
