// Edge function: lexora-analyze-contract
// Analyse approfondie d'un contrat juridique via Lovable AI Gateway.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface Body {
  documentName: string;
  documentText: string;
  perspective?: string; // ex: "partie cliente", "partie prestataire", "neutre"
  focus?: string;       // points spécifiques à examiner
}

const SYSTEM_PROMPT = `Tu es Lexora, expert juridique français. Tu analyses des contrats avec la rigueur d'un avocat senior en droit des affaires.
Tu réponds UNIQUEMENT en JSON strict valide, sans markdown ni texte autour. Français juridique impeccable.`;

function buildPrompt(b: Body): string {
  return `Analyse ce contrat en profondeur.

=== DOCUMENT ===
Nom : ${b.documentName}
Perspective d'analyse : ${b.perspective || "neutre / équilibrée"}
${b.focus ? `Points à examiner en priorité : ${b.focus}` : ""}

Contenu :
${b.documentText.slice(0, 30000)}

Réponds en JSON STRICT selon cette structure exacte :
{
  "synthese": string,                           // 3-5 phrases : nature du contrat, parties, objet, équilibre global
  "typeContrat": string,                        // ex: "Contrat de prestation de services B2B"
  "parties": string[],                          // identification des parties
  "scoreEquilibre": number,                     // 0-100 (100 = parfaitement équilibré)
  "niveauRisque": "Faible" | "Modéré" | "Élevé" | "Critique",
  "clausesCles": [                              // 5-10 clauses identifiées
    {
      "titre": string,                          // ex: "Clause de résiliation"
      "article": string,                        // ex: "Article 12.3" ou "Non précisé"
      "contenu": string,                        // résumé concis
      "evaluation": "Favorable" | "Neutre" | "Défavorable" | "Abusive",
      "commentaire": string                     // analyse juridique
    }
  ],
  "risques": [                                  // 3-8 risques identifiés
    {
      "intitule": string,
      "gravite": "Faible" | "Modérée" | "Élevée" | "Critique",
      "description": string,
      "fondementJuridique": string              // ex: "Art. 1171 C. civ. — clauses abusives B2B"
    }
  ],
  "clausesManquantes": string[],                // clauses absentes qui devraient figurer
  "recommandations": [                          // 5-10 recommandations actionnables
    { "priorite": "Haute" | "Moyenne" | "Basse", "action": string }
  ],
  "obligationsParties": [
    { "partie": string, "obligations": string[] }
  ],
  "delaisCles": [                               // tableau des délais importants
    { "type": string, "duree": string, "article": string }
  ],
  "questionsSuivi": string[]                    // 3 questions intelligentes à poser ensuite
}`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = (await req.json()) as Body;
    if (!body?.documentText || body.documentText.trim().length < 50) {
      return new Response(JSON.stringify({ error: "documentText requis (min 50 caractères)." }), {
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
      return new Response(JSON.stringify({ error: "Trop de requêtes. Réessayez." }), {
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

    return new Response(JSON.stringify({ analysis: parsed }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("lexora-analyze-contract error:", err);
    const message = err instanceof Error ? err.message : "Erreur inconnue";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
