// Edge function: generate-interview-questions
// Generates STAR-based interview questions via Lovable AI Gateway.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface Input {
  jobDescription: string;
  candidateProfile?: string;
  seniority?: string;
  questionCount?: number;
}

const SYSTEM_PROMPT = `Tu es un expert RH français spécialisé dans la conduite d'entretiens d'embauche structurés selon la méthode STAR (Situation, Tâche, Action, Résultat).

Règles strictes :
- Toutes les questions comportementales doivent inviter à une réponse STAR.
- N'utilise JAMAIS de question discriminante (âge, origine, religion, situation familiale, grossesse, handicap, orientation sexuelle, opinions politiques, etc.).
- Personnalise fortement chaque question selon le poste et le profil du candidat.
- Adapte la complexité au niveau de séniorité demandé.
- Tu réponds UNIQUEMENT en JSON valide selon le schéma demandé, sans markdown ni texte autour.
- Tout doit être rédigé en français impeccable.`;

function buildPrompt(input: Input): string {
  const count = input.questionCount || 9;
  const perCategory = Math.ceil(count / 3);
  return `Génère un guide d'entretien structuré pour ce poste.

Fiche de poste :
${input.jobDescription}

Profil du candidat :
${input.candidateProfile || "Non précisé — adapte aux compétences attendues du poste."}

Niveau de séniorité : ${input.seniority || "Confirmé"}
Nombre total de questions souhaité : ${count} (environ ${perCategory} par catégorie)

Réponds en JSON strict avec EXACTEMENT cette structure :
{
  "summary": string,                  // 1-2 phrases résumant la stratégie d'entretien
  "categories": [
    {
      "type": "technique" | "comportementale" | "points_a_creuser",
      "label": string,                // "Questions Techniques" | "Questions Comportementales" | "Points à creuser"
      "questions": [
        {
          "question": string,         // formulation claire, invitant une réponse STAR pour les comportementales
          "relances": {
            "situation": string,
            "tache": string,
            "action": string,
            "resultat": string
          },
          "evaluation": string[],     // 3-5 critères d'évaluation concrets
          "noteLabels": ["Insuffisant", "À développer", "Conforme", "Très bon", "Excellent"]
        }
      ]
    }
  ]
}

Crée les 3 catégories dans cet ordre : technique, comportementale, points_a_creuser. Chaque catégorie doit avoir environ ${perCategory} questions. Sois concret, professionnel, non-discriminant.`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const input = (await req.json()) as Input;
    if (!input?.jobDescription || input.jobDescription.trim().length < 10) {
      return new Response(JSON.stringify({ error: "La fiche de poste est requise (10 caractères min)." }), {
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
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: buildPrompt(input) },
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
      return new Response(JSON.stringify({ error: "Trop de requêtes. Réessayez dans quelques instants." }), {
        status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!aiResp.ok) {
      const errText = await aiResp.text();
      console.error("AI Gateway error:", aiResp.status, errText);
      return new Response(JSON.stringify({ error: `Erreur du service IA (${aiResp.status}).` }), {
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

    return new Response(JSON.stringify({ guide: parsed }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("generate-interview-questions error:", err);
    const message = err instanceof Error ? err.message : "Erreur inconnue";
    return new Response(JSON.stringify({ error: message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
