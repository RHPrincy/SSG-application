// Edge function: generate-job-description
// Generates a structured job description via Lovable AI Gateway.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface JobInput {
  title: string;
  company?: string;
  location?: string;
  contract?: string;
  experience?: string;
  sector?: string;
  romeCode?: string;
  description?: string;
  salaryMin?: string;
  salaryMax?: string;
  remote?: boolean;
  management?: boolean;
  travel?: boolean;
  languages?: boolean;
  missions?: string;
  hardSkillsInput?: string;
  softSkillsInput?: string;
}

const SYSTEM_PROMPT = `Tu es un expert RH français. Tu rédiges des fiches de poste professionnelles, précises, structurées et conformes aux standards français (référentiel ROME, code du travail). Tu écris dans un français impeccable, en utilisant des verbes d'action à l'infinitif pour les missions. Tu réponds UNIQUEMENT en JSON valide selon le schéma demandé, sans markdown ni texte autour.`;

function buildPrompt(input: JobInput): string {
  return `Génère une fiche de poste complète pour le poste suivant.

Données fournies :
- Intitulé : ${input.title}
- Entreprise / service : ${input.company || "Non précisé"}
- Lieu : ${input.location || "Non précisé"}
- Type de contrat : ${input.contract || "Non précisé"}
- Niveau d'expérience : ${input.experience || "Non précisé"}
- Secteur : ${input.sector || "Non précisé"}
- Code ROME : ${input.romeCode || "À déduire"}
- Contexte / description : ${input.description || "Aucun contexte fourni — invente un contexte réaliste cohérent avec l'intitulé."}
- Rémunération : ${input.salaryMin || "?"}€ - ${input.salaryMax || "?"}€ brut annuel
- Télétravail possible : ${input.remote ? "oui" : "non"}
- Management d'équipe : ${input.management ? "oui" : "non"}
- Déplacements fréquents : ${input.travel ? "oui" : "non"}
- Langues étrangères requises : ${input.languages ? "oui" : "non"}
- Missions principales (saisies par l'utilisateur) : ${input.missions?.trim() || "À déduire de l'intitulé et du contexte."}
- Compétences techniques requises (saisies) : ${input.hardSkillsInput?.trim() || "À déduire."}
- Soft skills recherchés (saisis) : ${input.softSkillsInput?.trim() || "À déduire."}

Consigne : si l'utilisateur a saisi des missions / compétences / soft skills, reprends-les fidèlement (en les reformulant proprement) et complète-les pour atteindre le nombre demandé. Sinon, invente des éléments réalistes et cohérents.

Réponds en JSON strict avec EXACTEMENT cette structure :
{
  "identification": { "intitule": string, "codeRome": string, "service": string, "lieu": string, "date": string },
  "rattachement": string,
  "missionsPrincipales": string[],  // 6 à 8 missions, verbes à l'infinitif
  "activitesSecondaires": string[], // 3 à 5 activités
  "hardSkills": string[],           // 5 à 8 compétences techniques
  "softSkills": string[],           // 5 à 7 compétences comportementales
  "profilFormation": { "formation": string, "experience": string, "qualites": string[] },
  "conditionsEmploi": { "contrat": string, "remuneration": string, "lieuTravail": string, "avantages": string[] }
}

La date doit être au format JJ/MM/AAAA (date du jour). Sois concret, réaliste, professionnel.`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const input = (await req.json()) as JobInput;
    if (!input?.title || typeof input.title !== "string" || input.title.trim().length === 0) {
      return new Response(JSON.stringify({ error: "Le champ 'title' est requis." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "LOVABLE_API_KEY manquante." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const aiResp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": apiKey,
      },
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
      return new Response(
        JSON.stringify({ error: "Crédits IA épuisés. Merci d'ajouter du crédit pour continuer." }),
        { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    if (aiResp.status === 429) {
      return new Response(
        JSON.stringify({ error: "Trop de requêtes. Réessayez dans quelques instants." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }
    if (!aiResp.ok) {
      const errText = await aiResp.text();
      console.error("AI Gateway error:", aiResp.status, errText);
      return new Response(
        JSON.stringify({ error: `Erreur du service IA (${aiResp.status}).` }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const data = await aiResp.json();
    const content: string = data?.choices?.[0]?.message?.content ?? "{}";
    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      // strip potential ```json fences
      const cleaned = content.replace(/```json|```/g, "").trim();
      parsed = JSON.parse(cleaned);
    }

    return new Response(JSON.stringify({ fiche: parsed }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("generate-job-description error:", err);
    const message = err instanceof Error ? err.message : "Erreur inconnue";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
