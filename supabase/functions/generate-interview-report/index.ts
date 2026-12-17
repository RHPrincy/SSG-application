// Edge function: generate-interview-report
// Transforms raw recruiter notes into a structured STAR-based interview report.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface Input {
  candidateName?: string;
  jobTitle?: string;
  jobDescription?: string;
  candidateProfile?: string;
  interviewDate?: string;
  duration?: string;
  recruiter?: string;
  seniority?: string;
  salaryExpected?: string;
  salaryRange?: string;
  rawNotes: string;
}

const SYSTEM_PROMPT = `Tu es un expert RH français spécialisé dans la rédaction de comptes-rendus d'entretien professionnels, neutres et objectifs basés sur la méthode STAR (Situation, Tâche, Action, Résultat).

Règles strictes :
- Transforme les notes brutes en un compte-rendu professionnel, clair, factuel et bienveillant.
- Utilise la méthode STAR partout où c'est pertinent.
- N'invente JAMAIS d'informations qui ne sont pas dans les notes. Si une information manque, indique "Non évalué" ou "À approfondir".
- INTERDIT : toute mention discriminatoire (âge, origine, religion, situation familiale, grossesse, handicap, apparence physique, orientation sexuelle, opinions politiques).
- Ton professionnel, objectif, sans jugement de valeur subjectif.
- Adapte le niveau de langage à la séniorité du poste.
- Réponds UNIQUEMENT en JSON valide selon le schéma demandé, sans markdown ni texte autour.`;

function buildPrompt(input: Input): string {
  return `Génère un compte-rendu d'entretien structuré à partir des notes brutes ci-dessous.

Candidat : ${input.candidateName || "Non précisé"}
Poste : ${input.jobTitle || "Non précisé"}
Date : ${input.interviewDate || "Non précisée"}
Durée : ${input.duration || "Non précisée"}
Recruteur : ${input.recruiter || "Non précisé"}
Séniorité visée : ${input.seniority || "Non précisée"}
Salaire souhaité : ${input.salaryExpected || "Non précisé"}
Fourchette du poste : ${input.salaryRange || "Non précisée"}

Fiche de poste :
${input.jobDescription || "Non précisée"}

Profil du candidat :
${input.candidateProfile || "Non précisé"}

Notes brutes du recruteur :
"""
${input.rawNotes}
"""

Réponds en JSON strict avec EXACTEMENT cette structure :
{
  "completeness": number,                       // 0-100, indicateur de complétude des notes
  "summary": string,                            // 3-5 phrases : synthèse fluide de l'entretien
  "technicalSkills": [
    { "skill": string, "score": number, "comment": string }   // score 1-5
  ],
  "softSkills": [
    { "skill": string, "score": number, "comment": string, "starExample": string }
  ],
  "strengths": string[],                         // 3-6 points forts
  "improvements": string[],                      // 2-5 axes d'amélioration / vigilance
  "starHighlights": [
    { "situation": string, "tache": string, "action": string, "resultat": string }
  ],
  "recommendation": "go" | "no_go" | "go_avec_reserves",
  "recommendationJustification": string,         // 2-4 phrases argumentées
  "globalScore": number,                         // sur 100
  "scoreJustification": string,
  "salaryAnalysis": string,                      // analyse salaire souhaité vs fourchette, ou "Non discuté"
  "risks": string[],                             // risques identifiés
  "additionalObservations": string,              // observations complémentaires
  "missingFollowUpQuestions": string[]           // 2-5 questions de relance que le recruteur aurait pu poser
}

Sois concret, professionnel, neutre. Tout en français.`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const input = (await req.json()) as Input;
    if (!input?.rawNotes || input.rawNotes.trim().length < 30) {
      return new Response(JSON.stringify({ error: "Les notes d'entretien sont trop courtes (30 caractères min)." }), {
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

    return new Response(JSON.stringify({ report: parsed }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("generate-interview-report error:", err);
    const message = err instanceof Error ? err.message : "Erreur inconnue";
    return new Response(JSON.stringify({ error: message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
