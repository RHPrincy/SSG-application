

## Plan: Replace demo chatbot with new BotIA widget script

### What changes
Replace the current iframe (`botia.ai/chatbot-iframe/...`) in the demo section of `src/pages/SupportIA.tsx` with the new BotIA chat widget (script-based, ID `cmfr33w6d005zqdw90kiclx6w`).

### Implementation

**File: `src/pages/SupportIA.tsx`**
- Remove the iframe element from the demo section
- Replace it with a `div` container that loads the BotIA widget via `useEffect`:
  - Inject the CSS link (`https://chat.botia.ai/assets/chat-widget.css`)
  - Set `window.CHATBOT_ID = "cmfr33w6d005zqdw90kiclx6w"`
  - Inject the script (`https://chat.botia.ai/assets/chat-widget.js`)
- Keep the existing gradient header bar ("SupportIA – Assistant en direct") above the widget
- Set container height to ~720px to match the provided markup

### Technical note
Since React doesn't execute `<script>` tags in JSX, the scripts will be loaded dynamically via a `useEffect` hook that appends them to the widget container DOM node.

