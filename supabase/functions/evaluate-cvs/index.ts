// Edge function: evaluate-cvs
// Scores multiple CVs against a job description using the strict weighted criteria:
// Expérience 40% / Hard skills 30% / Séniorité 15% / Formation 10% / Stabilité 5%
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface Candidate { id: string; name?: string; cv: string }
interface Body {
  jobDescription: string;
  seniority?: string;
  candidates: Candidate[];
}

const SYSTEM = `Tu es un expert RH français en évaluation de CV. Tu évalues objectivement, sans aucun biais discriminatoire (âge, genre, origine, photo, nom, situation familiale, religion). Tu ignores totalement ces éléments. Tu te bases uniquement sur l'expérience professionnelle, les compétences, la formation et la cohérence du parcours. Tu réponds UNIQUEMENT en JSON valide, sans markdown.`;

function buildPrompt(b: Body) {
  return `Évalue chaque CV par rapport à la fiche de poste fournie.

=== FICHE DE POSTE ===
${b.jobDescription}

Niveau de séniorité attendu : ${b.seniority || "Non précisé"}

=== PONDÉRATION OBLIGATOIRE (sur 100) ===
- Expérience pertinente : 40
- Compétences techniques / Hard skills : 30
- Niveau de séniorité / Responsabilités : 15
- Formation & certifications : 10
- Stabilité / Cohérence du parcours : 5

=== CANDIDATS ===
${b.candidates.map((c, i) => `--- Candidat ${i + 1} (id=${c.id}) ${c.name ? "— " + c.name : ""} ---
${c.cv.slice(0, 7000)}`).join("\n\n")}

Réponds en JSON strict :
{
  "candidates": [
    {
      "id": string,
      "name": string,
      "title": string,
      "scoreGlobal": number,
      "matchPercent": number,
      "matchSentence": string,
      "status": "Excellent" | "Bon" | "Moyen" | "À écarter",
      "recommendation": "convoquer_priorite" | "convoquer" | "etudier" | "ecarter",
      "qualityBadge": string,
      "confidence": number,
      "breakdown": {
        "experience": { "score": number, "max": 40, "comment": string },
        "hardSkills": { "score": number, "max": 30, "comment": string },
        "seniority": { "score": number, "max": 15, "comment": string },
        "formation": { "score": number, "max": 10, "comment": string },
        "stability": { "score": number, "max": 5, "comment": string }
      },
      "strengths": string[],
      "weaknesses": string[],
      "summary": string
    }
  ],
  "ranking": [{ "id": string, "rank": number }],
  "globalSynthesis": string
}

Sois strict, factuel, sans complaisance. Les scores doivent permettre un vrai classement. La somme des sous-scores du breakdown DOIT égaler scoreGlobal.`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const body = (await req.json()) as Body;
    if (!body?.jobDescription || body.jobDescription.trim().length < 30) {
      return new Response(JSON.stringify({ error: "Fiche de poste requise (min. 30 caractères)." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    if (!Array.isArray(body.candidates) || body.candidates.length === 0) {
      return new Response(JSON.stringify({ error: "Au moins un candidat est requis." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    if (body.candidates.length > 10) {
      return new Response(JSON.stringify({ error: "Maximum 10 candidats par analyse." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    for (const c of body.candidates) {
      if (!c.cv || c.cv.trim().length < 50) {
        return new Response(JSON.stringify({ error: `CV trop court ou vide pour ${c.name || c.id}.` }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
    }

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "LOVABLE_API_KEY manquante." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const aiResp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Lovable-API-Key": apiKey },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: buildPrompt(body) },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (aiResp.status === 402) return new Response(JSON.stringify({ error: "Crédits IA épuisés." }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (aiResp.status === 429) return new Response(JSON.stringify({ error: "Trop de requêtes. Réessayez." }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (!aiResp.ok) {
      const t = await aiResp.text();
      console.error("AI Gateway error", aiResp.status, t);
      return new Response(JSON.stringify({ error: `Erreur IA (${aiResp.status}).` }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const data = await aiResp.json();
    const content: string = data?.choices?.[0]?.message?.content ?? "{}";
    let parsed: unknown;
    try { parsed = JSON.parse(content); }
    catch { parsed = JSON.parse(content.replace(/```json|```/g, "").trim()); }

    return new Response(JSON.stringify({ result: parsed }), { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (err) {
    console.error("evaluate-cvs error:", err);
    const msg = err instanceof Error ? err.message : "Erreur inconnue";
    return new Response(JSON.stringify({ error: msg }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
