# Générateur de Fiche de Poste IA

Nouvelle page intégrée au site Mak.Agency, dans le style du reste du site (bleu/blanc/navy, Inter, cartes douces), avec génération via Lovable AI Gateway (Gemini).

## Estimation crédits

- **Construction** : ~3 à 5 crédits Lovable (1 page React + 1 edge function + route + lien navbar).
- **Usage (par génération)** : 1 appel à `google/gemini-3-flash-preview` ≈ **0,02 à 0,05 crédit AI** par fiche (selon longueur). Modèle rapide et économique. Si tu préfères du GPT-5, compter ~10× plus.
- Pas de coût base de données (aucune table créée).

## Périmètre

### 1. Route & navigation
- Nouvelle route `/generateur-fiche-poste` dans `src/App.tsx`.
- Lien optionnel dans la Navbar (à confirmer après build, ou laisser accessible uniquement par URL).
- SEO : titre « Générateur de Fiche de Poste IA – Gratuit | Mak.Agency », meta description, H1 unique.

### 2. Page `src/pages/GenerateurFichePoste.tsx`
- Navbar + Footer du site (cohérence).
- Hero court : titre + sous-titre + 3 boutons « Essayer avec : Dév Full Stack / Resp. Marketing / Chef de projet » qui pré-remplissent le formulaire.
- **Formulaire** (composants shadcn `Input`, `Select`, `Textarea`, `Checkbox`, `Label`) :
  1. Intitulé du poste *
  2. Entreprise / Service
  3. Lieu (Select: Paris, Lyon, Marseille, Bordeaux, Toulouse, Remote, Hybride, Autre)
  4. Type de contrat (CDI, CDD, Alternance, Stage, Freelance)
  5. Niveau d'expérience (Débutant, 1-3, 3-5, 5-10, Expert)
  6. Secteur (IT, Marketing, Finance, Santé, Industrie, Commerce, RH, Autre)
  7. Code ROME (optionnel)
  8. Description / contexte (textarea)
  9. Rémunération min / max (€ brut annuel)
  10. Options (checkboxes) : Télétravail, Management, Déplacements, Langues requises
- Validation Zod côté client (intitulé obligatoire, min/max cohérents).
- Bouton « Générer la fiche de poste avec l'IA » (variant `hero`, large).

### 3. Edge function `supabase/functions/generate-job-description/index.ts`
- CORS + validation Zod du body.
- Appel à Lovable AI Gateway via `@ai-sdk/openai-compatible` + `generateText` avec `Output.object` (sortie structurée Zod) — 8 sections garanties.
- Modèle : `google/gemini-3-flash-preview`.
- Gestion erreurs 402 (crédits) / 429 (rate limit) renvoyées proprement au front.
- Pas d'authent requise (`verify_jwt = false` via config.toml).

### 4. Affichage de la fiche
- Sous le formulaire, carte fiche structurée avec les 8 sections :
  1. Identification du poste
  2. Rattachement hiérarchique
  3. Missions principales (liste puces)
  4. Activités secondaires
  5. Hard skills
  6. Soft skills
  7. Profil & formation
  8. Conditions d'emploi
- Pendant l'appel : spinner + skeleton.
- Barre de progression « X/8 sections » remplie au fur et à mesure (anim simple).
- Boutons en bas :
  - **Exporter PDF** (via `window.print()` sur une vue print-friendly, sans dépendance)
  - **Exporter Word** (génération `.doc` HTML inline, blob download, sans dépendance)
  - **Modifier** (re-scroll vers le formulaire, valeurs gardées)
  - **Nouvelle génération** (reset)

### 5. Hors périmètre (pour rester simple)
- Pas de mode sombre dédié (le site est clair).
- Pas de sauvegarde en base (génération éphémère côté client).
- Pas de compte utilisateur ni de quota.
- Pas de fichier HTML autonome.

## Fichiers touchés

- **Nouveau** : `src/pages/GenerateurFichePoste.tsx`
- **Nouveau** : `supabase/functions/generate-job-description/index.ts`
- **Modifié** : `src/App.tsx` (route)
- **Modifié (optionnel)** : `src/components/Navbar.tsx` (lien)

## Validation

- Test edge function via `supabase--curl_edge_functions` avec un payload type.
- Vérification visuelle de la page (responsive mobile + desktop).
- Vérif typecheck + console propre.

Confirme et j'implémente — ou dis-moi si tu veux ajouter/retirer quelque chose (ex : ajouter le lien dans la navbar, ajouter sauvegarde Supabase des fiches générées, etc.).
