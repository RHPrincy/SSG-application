# Plan de migration : Vite/React Router → TanStack Start (SSR) sur Cloudflare Workers

## Étape 0 — À faire par toi avant que je code

1. **Remix du projet** depuis Lovable (nom projet en haut gauche → Settings → "Remix this project").
2. **Ouvrir le nouveau projet** et me relancer la demande depuis là (je ne peux pas opérer sur 2 projets à la fois).
3. **Connecter GitHub** au nouveau projet (Plus + → GitHub → Connect project). Indispensable car Lovable héberge des SPA Vite statiques, pas du SSR.
4. **Compte Cloudflare** prêt (gratuit suffit pour démarrer) avec `wrangler` accessible.

## Étape 1 — Installer la stack TanStack Start

Remplacer `react-router-dom` par TanStack Router/Start, ajouter Vinxi (moteur SSR), l'adaptateur Cloudflare et Wrangler.

```bash
bun add @tanstack/react-router @tanstack/react-start vinxi
bun add -D @tanstack/router-plugin @tanstack/router-devtools wrangler
bun remove react-router-dom
```

Nouveau `app.config.ts` à la racine (remplace `vite.config.ts` pour le serveur), preset `cloudflare-module`.

## Étape 2 — Réécrire le routing en file-based

Créer `src/routes/` avec un fichier par route. Mapping :

```
src/routes/
  __root.tsx                       → layout global (HelmetProvider, Providers, <head>)
  index.tsx                        → /            (Index)
  services/index.tsx               → /services
  services/architecture-digitale-ia.tsx
  services/audit-ia/index.tsx
  services/audit-ia/exemple-pme.tsx
  services/automatisation-processus.tsx
  services/agents-ia.tsx
  services/base-connaissance-ia.tsx
  services/mvp-ia.tsx
  services/integrations.tsx
  cas-usage.tsx                    → /cas-usage
  onboardia.tsx
  audit-ia.tsx
  unsubscribe.tsx
  support-ia-1.tsx
  assistant-ia.tsx
```

Chaque page existante (`src/pages/*.tsx`) devient le composant exporté par le fichier de route via `createFileRoute(...).component`. Le contenu JSX est conservé tel quel.

## Étape 3 — Adapter Navbar et liens internes

`<Link to="/cas-usage">` de `react-router-dom` → `<Link to="/cas-usage">` de `@tanstack/react-router` (API quasi identique mais import différent). `useNavigate` → version TanStack. Les CTA externes en `<a href="https://www.mak.agency/...">` restent inchangés (règle mémoire).

## Étape 4 — SEO : passer de react-helmet-async au `<head>` natif TanStack

TanStack Start permet de définir `head` directement dans chaque `createRoute({ head: () => ({ meta, links, scripts }) })`. Avantage : rendu **réellement côté serveur**, donc LinkedIn/Slack/Facebook voient les bons og:tags (impossible aujourd'hui avec Helmet client-side).

- Migrer tous les `<Helmet>` des pages vers la fonction `head` des routes.
- Garder `index.html` minimal (charset, viewport, favicon, JSON-LD Organization sitewide).
- Garder la balise `google-site-verification` (vérification Search Console déjà en place).
- Conserver `sitemap.xml` et `robots.txt` dans `public/` (servis statiquement par Cloudflare).

## Étape 5 — Supabase en mode SSR-safe

`src/integrations/supabase/client.ts` utilise `localStorage` → casse au SSR. Solution :

- Client public (lecture) : créer sans `storage` quand `typeof window === 'undefined'`.
- Garder `persistSession: true` côté client uniquement.
- Aucune session auth utilisée actuellement (formulaires anonymes via Edge Functions), donc impact minimal.

Edge Functions Supabase (`send-transactional-email`, `process-email-queue`, etc.) **restent inchangées** — elles tournent toujours sur Supabase.

## Étape 6 — Wrapper serveur Cloudflare + error handling

Suivre le pattern documenté (sinon toute erreur SSR retourne un 500 muet) :

- `src/server.ts` : wrapper avec lazy import du handler TanStack + try/catch + normalisation des réponses h3.
- `src/lib/error-capture.ts` : listeners `globalThis` pour capter les erreurs swallowed.
- `src/lib/error-page.ts` : page d'erreur HTML autonome (zéro import app).
- `errorComponent` sur la route racine + `defaultErrorComponent` sur le router.
- `wrangler.jsonc` avec `main: "src/server.ts"`.

## Étape 7 — Build, déploiement, domaine

- `bun run build` → sortie Cloudflare Worker.
- `wrangler deploy` → URL `*.workers.dev`.
- Pointer **mak.agency** vers le Worker (Cloudflare DNS + Custom Domain dans le dashboard Workers).
- Re-soumettre le sitemap dans Search Console (pas de changement d'URL, mais re-crawl utile).

## Étape 8 — Vérifications post-migration

- `curl https://mak.agency/cas-usage` → HTML complet rendu côté serveur avec bons `<title>`/`<meta>`.
- Test LinkedIn Post Inspector sur 3 routes différentes → og:tags corrects.
- Formulaires Audit IA + Contact → toujours fonctionnels (Edge Functions inchangées).
- Lighthouse SEO sur Home + 1 page service → score amélioré.
- Liens internes Navbar/Footer → naviguent sans full reload.

## Section technique

**Routes dynamiques** : aucune dans le projet actuel — toutes les pages sont statiques en termes de chemins.

**Edge Functions** : pas migrées, elles continuent de tourner sur Supabase. Le front (sur Cloudflare) les appelle via `supabase.functions.invoke` exactement comme aujourd'hui.

**Sitemap** : `scripts/generate-sitemap.ts` existant fonctionne toujours (hook `prebuild` dans `package.json`).

**Variables d'env** : `VITE_SUPABASE_URL` et `VITE_SUPABASE_PUBLISHABLE_KEY` deviennent des `vars` dans `wrangler.jsonc` (publiques, OK en clair).

**Ce qui ne change PAS** : tout `src/components/`, `src/index.css`, `tailwind.config.ts`, design tokens, animations Framer Motion, contenu des pages, structure visuelle. Migration purement infrastructure + routing + SEO.

**Risques** :
- `react-helmet-async` dans des composants partagés (ex: `Footer`) doit être migré ou neutralisé.
- `localStorage`/`window` dans `use-scroll-reveal` ou autres hooks → guards `typeof window !== 'undefined'`.
- Coût Cloudflare Workers : 100k req/jour gratuites, largement suffisant pour un site agence.

## Estimation

~30-40 fichiers touchés (création de routes + ajustements). Pas de refonte UI. Une fois le remix fait et GitHub connecté côté ton nouveau projet, je peux exécuter l'ensemble.
