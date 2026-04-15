

## Plan : Supprimer le chatbot BotIA de /assistant-ia

### Modification unique

**Fichier : `src/pages/AssistantIA.tsx`**

Supprimer le bloc chatbot (lignes 242-258) qui contient :
- Le texte "💬 Testez l'assistant en direct :"
- L'iframe avec le `srcDoc` (CSS BotIA, script, `CHATBOT_ID="cmfr33w6d005zqdw90kiclx6w"`)
- Le conteneur `border-t` qui entoure le tout

Le reste de la page (hero, description, workflow, avantages, témoignages, contact) reste intact.

