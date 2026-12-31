---
module: ai-that-does-not-guess
path: backend/src/lib/ai.js
keywords: nexus, chapter-9
---

# Who does the maths?

#module-ai-that-does-not-guess

## One place for the AI

`backend/src/lib/ai.js`

```js
// Claude API access for the AI features. The only file that imports the SDK.
const Anthropic = require('@anthropic-ai/sdk');
```

- `SDK`: a ready package that knows how to talk to Claude
- `The only file`: if we change the AI one day, we change one place

## The secret key

`backend/src/lib/ai.js`

```js
const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
```

- `process.env.ANTHROPIC_API_KEY`: the key is a setting on the server. It is never in the app and never on GitHub
- `return null`: without a key, the AI is simply off, and the rest works

## Where is each part?

- `insight.js`: the short text about your month.
- `aiChat.js` and `aiTools.js`: Ask AI.
- `receiptScan.js`: reads a photo of a receipt. You check the result before it is saved.
- `businessAi.js`: the same idea for the shop owner at the till.
- All of them are in `backend/src/lib/`.

In your mini project, we use a **fake AI**. It is a small function that always answers the same way. It costs nothing, needs no key, and is perfect for learning and for tests.

## Related Notes

- [[9-1 Practice]]
- [[MOC]]
