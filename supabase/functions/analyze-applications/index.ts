// Edge function: analyze-applications
// Analyzes multiple candidate applications (CV + cover letter) against a job description
// using Lovable AI Gateway.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface Candidate {
  id: string;
  name?: string;
  cv: string;
  coverLetter?: string;
}

interface Body {
  jobDescription: string;
  jobTitle?: string;
  sector?: string;
  prioritizeCoverLetter?: boolean;
  weights?: {
    experience: number;
    hardSkills: number;
    softSkills: number;
    coverLetter: number;
    fit: number;
  };
  candidates: Candidate[];
}

const SYSTEM_PROMPT = `Tu es un expert RH français en évaluation de candidatures. Tu analyses des CV et lettres de motivation avec rigueur et finesse, en français impeccable. Tu fournis des scores justes, des analyses concises et actionnables. Tu réponds UNIQUEMENT en JSON valide, sans markdown.`;

function buildPrompt(b: Body): string {
  const w = b.weights || { experience: 30, hardSkills: 25, softSkills: 10, coverLetter: 20, fit: 15 };
  return `Analyse les candidatures suivantes par rapport à la fiche de poste fournie.

=== FICHE DE POSTE ===
Intitulé : ${b.jobTitle || "Non précisé"}
Secteur : ${b.sector || "Non précisé"}
Description :
${b.jobDescription}

=== PONDÉRATION (en %) ===
- Expérience & parcours : ${w.experience}
- Compétences techniques : ${w.hardSkills}
- Soft skills & valeurs : ${w.softSkills}
- Qualité Lettre de motivation : ${w.coverLetter}
- Adéquation globale : ${w.fit}
${b.prioritizeCoverLetter ? "\n⚠️ Le recruteur souhaite PRIORISER la qualité de la lettre de motivation dans le jugement final." : ""}

=== CANDIDATURES ===
${b.candidates.map((c, i) => `
--- Candidat ${i + 1} (id=${c.id}) ${c.name ? "— " + c.name : ""} ---
CV :
${c.cv.slice(0, 6000)}

Lettre de motivation :
${c.coverLetter?.trim() ? c.coverLetter.slice(0, 4000) : "(aucune lettre fournie)"}
`).join("\n")}

Réponds en JSON strict :
{
  "candidates": [
    {
      "id": string,
      "name": string,           // déduis le nom du CV si possible, sinon "Candidat X"
      "title": string,          // titre/poste actuel ou cible
      "scoreCv": number,        // 0-100
      "scoreCoverLetter": number, // 0-100 (0 si pas de lettre)
      "scoreGlobal": number,    // 0-100, pondéré selon les poids fournis
      "breakdown": {
        "experience": number, "hardSkills": number, "softSkills": number,
        "coverLetter": number, "fit": number
      },
      "cvAnalysis": {
        "experiences": string[],   // 3-5 lignes synthétiques
        "formations": string[],
        "competences": string[],
        "pointsForts": string[],   // 3-5
        "pointsFaibles": string[]  // 2-4
      },
      "coverLetterAnalysis": {
        "scoreAccroche": number,        // 0-100
        "scorePersonnalisation": number,
        "scoreMotivations": number,
        "scoreRedaction": number,
        "scorePertinence": number,
        "pointsForts": string[],
        "axesAmelioration": string[],
        "synthese": string             // 1-2 phrases
      },
      "matching": string[],       // 3-5 points d'adéquation avec la fiche
      "commentaireIA": string,    // 2-3 lignes percutantes
      "questionsEntretien": { "situation": string, "tache": string, "action": string, "resultat": string }[]  // 4-6 questions STAR ciblées
    }
  ],
  "scoreMoyen": number,
  "synthese": string  // 2-3 lignes sur le pool de candidats
}

Sois rigoureux, juste, sans complaisance. Les scores doivent refléter une vraie évaluation comparative.`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = (await req.json()) as Body;
    if (!body?.jobDescription || body.jobDescription.trim().length < 30) {
      return new Response(JSON.stringify({ error: "La fiche de poste est requise (min. 30 caractères)." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!Array.isArray(body.candidates) || body.candidates.length === 0) {
      return new Response(JSON.stringify({ error: "Au moins un candidat est requis." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (body.candidates.length > 5) {
      return new Response(JSON.stringify({ error: "Maximum 5 candidats par analyse." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    for (const c of body.candidates) {
      if (!c.cv || c.cv.trim().length < 50) {
        return new Response(JSON.stringify({ error: `Le CV du candidat ${c.id} est trop court ou vide.` }), {
          status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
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
          { role: "user", content: buildPrompt(body) },
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (aiResp.status === 402) {
      return new Response(JSON.stringify({ error: "Crédits IA épuisés. Merci d'ajouter du crédit." }),
        { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    if (aiResp.status === 429) {
      return new Response(JSON.stringify({ error: "Trop de requêtes. Réessayez dans quelques instants." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    if (!aiResp.ok) {
      const errText = await aiResp.text();
      console.error("AI Gateway error:", aiResp.status, errText);
      return new Response(JSON.stringify({ error: `Erreur du service IA (${aiResp.status}).` }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const data = await aiResp.json();
    const content: string = data?.choices?.[0]?.message?.content ?? "{}";
    let parsed: unknown;
    try { parsed = JSON.parse(content); }
    catch { parsed = JSON.parse(content.replace(/```json|```/g, "").trim()); }

    return new Response(JSON.stringify({ result: parsed }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("analyze-applications error:", err);
    const message = err instanceof Error ? err.message : "Erreur inconnue";
    return new Response(JSON.stringify({ error: message }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
