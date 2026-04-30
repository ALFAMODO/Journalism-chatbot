# Journalism Assistant

A clean personal assistant for Priyanshi built with Next.js, Gemini, Google Search grounding, and browser-local conversation history.

## Setup

Create `.env.local` in the project root:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

Then run:

```bash
npm run dev
```

Open the local URL printed by Next.js.

## Scripts

```bash
npm run lint
npm run build
```

## Notes

- Gemini is called only from `src/app/api/chat/route.ts`; the API key is never sent to the browser.
- Conversation history is saved in `localStorage` under `priyanshi.assistant.conversations.v1`.
- Google Search grounding is enabled automatically through Gemini and citations are shown when returned.
