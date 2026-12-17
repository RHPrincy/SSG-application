# Plan — Bandeau RGPD / Confidentialité sur les pages d'upload

## Objectif
Informer clairement l'utilisateur de la manière dont ses données (CV, notes d'entretien, fiches de poste) sont traitées, afin de respecter les obligations RGPD et de renforcer la confiance.

## 1. Nouveau composant réutilisable

**Fichier :** `src/components/PrivacyBanner.tsx`

Un composant compact, élégant (style Linear/Notion, cohérent avec `SuiteNav`), avec :
- Icône `ShieldCheck` (lucide-react) + couleur `primary`
- Titre court : **« Confidentialité & RGPD »**
- 3 points clés en puces :
  - Traitement local dans le navigateur (parsing PDF/DOCX côté client)
  - Aucune donnée stockée sur nos serveurs — texte transmis uniquement à l'IA pour analyse
  - Historiques sauvegardés uniquement dans votre navigateur (localStorage)
- Lien « En savoir plus » qui ouvre un `Dialog` (shadcn) avec le détail complet :
  - Flux des données (navigateur → Edge Function → Lovable AI Gateway / Google Gemini)
  - Durée de rétention (aucune persistance backend)
  - Droits RGPD (accès, suppression — bouton « Effacer mon historique local »)
  - Recommandation : anonymiser les CV (retirer nom, email, téléphone, photo) avant upload
- Props : `variant?: "default" | "compact"`, `className?: string`

## 2. Intégration sur les 5 pages

Placer `<PrivacyBanner />` **juste au-dessus de la zone d'upload/saisie** sur :

| Page | Fichier | Variante |
|---|---|---|
| Analyseur Multi-CV | `src/pages/AnalyseurCV.tsx` | `default` (upload de fichiers réels) |
| Évaluateur de CV | `src/pages/EvaluateurCV.tsx` | `default` |
| Compte-rendu d'entretien | `src/pages/CompteRenduEntretien.tsx` | `compact` (notes RH sensibles) |
| Générateur de questions | `src/pages/GenerateurQuestionsEntretien.tsx` | `compact` |
| Générateur fiche de poste | `src/pages/GenerateurFichePoste.tsx` | `compact` |

## 3. Bouton « Effacer mes données locales »

Dans le `Dialog` détaillé, action qui vide les clés liées :
- `localStorage` : `starInterviewReports`, `starInterviewEvaluations`, `starInterviewQuestions`, etc.
- `sessionStorage` : `starInterviewContext`
- Toast de confirmation

## 4. Mention discrète permanente

Ajouter une ligne en pied de zone de résultats (sous chaque rapport généré) :
> *« Données traitées via Lovable AI Gateway. Aucune conservation côté serveur. »*

## Détails techniques

- Aucune migration DB, aucune Edge Function modifiée
- Composant 100% présentation (frontend uniquement)
- Tokens sémantiques `tailwind` (pas de couleurs hardcodées) — respect de la charte
- Texte intégralement en français, majuscule en début de phrase (règle white-bg boxes)
- Accessibilité : `role="region"`, `aria-label="Information confidentialité"`

## Fichiers impactés

**Créés :**
- `src/components/PrivacyBanner.tsx`

**Modifiés :**
- `src/pages/AnalyseurCV.tsx`
- `src/pages/EvaluateurCV.tsx`
- `src/pages/CompteRenduEntretien.tsx`
- `src/pages/GenerateurQuestionsEntretien.tsx`
- `src/pages/GenerateurFichePoste.tsx`

## Hors périmètre (à valider ensuite si besoin)
- Page dédiée `/politique-confidentialite`
- Consentement explicite (checkbox bloquante avant upload)
- DPA / registre de traitement formel
