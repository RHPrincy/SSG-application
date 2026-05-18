# Comparaison Avant / Après IA sur le calculateur ROI

## Objectif
Montrer, sur la page `/calcul-roi`, une comparaison visuelle claire entre la situation **actuelle (sans IA)** et la situation **avec IA**, basée sur les paramètres saisis par l'utilisateur. Le but est de rendre tangible le gain de temps et d'argent.

## Ce qui sera ajouté

### 1. Nouvelle section "Avant / Après" dans la page
Insérée juste en dessous de la carte de résultats actuelle (au-dessus de la section "Comment ces chiffres sont calculés"), sur toute la largeur du conteneur.

Deux colonnes côte à côte sur desktop, empilées sur mobile :

```text
┌─────────────────────────┐   ┌─────────────────────────┐
│  AVANT — Sans IA        │   │  APRÈS — Avec IA        │
│  (carte grise/neutre)   │   │  (carte bleue/accent)   │
├─────────────────────────┤   ├─────────────────────────┤
│ Heures/an   : X h       │   │ Heures/an   : Y h       │
│ Coût/an     : X €       │   │ Coût/an     : Y €       │
│ Coût/mois   : X €       │   │ Coût/mois   : Y €       │
│ Temps libre : 0 h       │   │ Temps libre : Z h       │
└─────────────────────────┘   └─────────────────────────┘

         ↓ Bandeau résultat ↓
  « Vous économisez X € / an et libérez Z h »
```

### 2. Métriques comparées
Calculées à partir des sliders existants (personnes, heures/sem, coût/h, % automatisation) :

- **Heures travaillées / an** : avant = total ; après = total − automatisées
- **Coût annuel** : avant = total × coût/h ; après = (total − automatisées) × coût/h
- **Coût mensuel** : / 12
- **Heures libérées / an** : 0 vs heures automatisées
- **Économies annuelles** : différence des coûts (déjà calculée)

### 3. Visualisation
- Barres de progression horizontales sous chaque métrique clé pour visualiser la réduction (la barre "Après" est plus courte que la barre "Avant").
- Badge `−XX %` sur la carte "Après" qui indique la réduction en pourcentage.
- Animation douce sur les chiffres quand les sliders changent (cohérent avec l'existant `animate-fade-in`).

### 4. Mise à jour dynamique
La comparaison se met à jour en temps réel à chaque modification de slider, comme les autres résultats (via le `useMemo` existant).

## Détails techniques
- Fichier modifié : `src/pages/CalculRoi.tsx` uniquement.
- Ajout dans le `useMemo` `results` des champs : `currentCost`, `newCost`, `currentHours`, `newHours`, `reductionPct`.
- Nouveau sous-composant local `BeforeAfterCard` (réutilisé pour les 2 colonnes, variante `before` / `after`).
- Tokens de design : `bg-card` / `border-border` pour "Avant", gradient `bg-gradient-to-br from-blue to-blue/80` pour "Après" (cohérent avec `ResultCard primary`).
- Aucune nouvelle dépendance.

## Hors scope (pour rester focus)
- Pas de graphique externe (Recharts) — barres CSS suffisent.
- Pas de comparaison sectorielle ni multi-scénarios (à proposer plus tard si besoin).
- Pas de modification des sliders ni de la logique de partage / QR code.
