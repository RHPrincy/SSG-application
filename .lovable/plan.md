

## Plan : Envoi des soumissions d'audit par email à mak@madatours.com

### Contexte actuel
- Le formulaire sur `/audit-ia` sauvegarde déjà les données en base de données
- Une edge function `send-audit-confirmation` existe mais ne fait que logger (pas d'envoi réel)
- Un domaine email (`notify.www.agent-ai.ia`) est configuré mais **le DNS n'est pas encore vérifié** — les emails ne partiront pas tant que cette étape n'est pas complétée

### Ce qui sera fait

**1. Mettre en place l'infrastructure email**
- Configurer l'infrastructure d'envoi d'emails (files d'attente, tables, tâches planifiées)
- Créer les fonctions d'envoi transactionnel

**2. Créer un template d'email "notification audit"**
- Template React Email contenant toutes les données du formulaire (nom, email, entreprise, secteur, taille, outils, etc.)
- Destinataire fixe : `mak@madatours.com`
- Design professionnel cohérent avec le style du site

**3. Modifier la page AuditIA.tsx**
- Remplacer l'appel à `send-audit-confirmation` par un appel à `send-transactional-email` avec le template de notification
- Passer toutes les données du formulaire dans `templateData`

### Point important
Les emails ne seront effectivement envoyés qu'une fois le DNS du domaine email vérifié. Vous pourrez suivre la progression dans **Cloud → Emails**. En attendant, les emails seront mis en file d'attente.

### Fichiers modifiés
- `supabase/functions/_shared/transactional-email-templates/audit-notification.tsx` (nouveau)
- `supabase/functions/_shared/transactional-email-templates/registry.ts` (mis à jour)
- `src/pages/AuditIA.tsx` (appel email modifié)

