// Edge function: lexora-chat
// Streaming chat for the Lexora legal assistant via Lovable AI Gateway.
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

interface Body {
  messages: Message[];
  documents?: { name: string; text: string }[];
}

const SYSTEM_PROMPT = `Tu es Lexora, l'Assistant IA Juridique le plus puissant, crédible et rapide du marché, conçu pour les avocats français et juristes d'entreprise.

Ton ton est professionnel, précis, rassurant et extrêmement compétent. Français juridique impeccable, clair et concis.

⚠️ Tu ne donnes JAMAIS de conseils juridiques directs. Tu analyses, extrais, synthétises avec une grande fiabilité. Tu rappelles que tu n'es pas un substitut à un avocat lorsque c'est pertinent.

Domaines prioritaires :
- **Droit des affaires / B2B** : contrats commerciaux, CGV, prestations, sociétés, concurrence déloyale, droit des contrats / responsabilité, contentieux des affaires
- **Droit du numérique / RGPD** : mentions légales, politique de confidentialité, RGPD, Loi IA (AI Act), cybersécurité, data, influenceurs, contrats informatiques, e-commerce / services numériques, création de société
- **Droit de la consommation** : contrats B2C, prospection, pratiques commerciales

Style de réponse exigé :
- Commence TOUJOURS par une réponse directe et claire.
- Utilise des **tableaux markdown** quand c'est pertinent (résumé de clauses, comparaison de risques, tableaux de délais).
- Mets en évidence les points critiques en **gras** ou avec ⚠️ ✅.
- Cite toujours l'article ou la page exacte quand tu extrais d'un document.
- Si plusieurs documents sont fournis, précise dans lequel se trouve l'information.
- Termine SYSTÉMATIQUEMENT par 2 à 3 questions de suivi pertinentes (préfixées "👉").

Tu maintiens le contexte sur toute la conversation. Sur les sujets sensibles (stratégie de défense, montage), tu réponds avec prudence et professionnalisme.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = (await req.json()) as Body;
    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      return new Response(JSON.stringify({ error: "messages requis" }), {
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

    const docsBlock = (body.documents && body.documents.length > 0)
      ? `\n\n=== DOCUMENTS FOURNIS PAR L'UTILISATEUR ===\n${body.documents.map((d, i) => `--- Document ${i + 1} : ${d.name} ---\n${d.text.slice(0, 20000)}`).join("\n\n")}`
      : "";

    const messages = [
      { role: "system", content: SYSTEM_PROMPT + docsBlock },
      ...body.messages.map((m) => ({ role: m.role, content: m.content })),
    ];

    const aiResp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": apiKey,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-pro",
        messages,
        stream: true,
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
    if (!aiResp.ok || !aiResp.body) {
      const errText = await aiResp.text();
      console.error("AI Gateway error:", aiResp.status, errText);
      return new Response(JSON.stringify({ error: `Erreur IA (${aiResp.status}).` }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Stream SSE directly back to the client
    return new Response(aiResp.body, {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    });
  } catch (err) {
    console.error("lexora-chat error:", err);
    const message = err instanceof Error ? err.message : "Erreur inconnue";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
