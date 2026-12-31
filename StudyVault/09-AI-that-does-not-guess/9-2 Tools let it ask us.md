---
module: ai-that-does-not-guess
path: backend/src/lib/aiTools.js
keywords: nexus, chapter-9
---

# Tools: let it ask us

#module-ai-that-does-not-guess

## Run a tool

`backend/src/lib/aiTools.js`

```js
async function runTool(name, input, { userId, tz, queries = spendingQueries }) {
  const clean = validateToolInput(name, input);
  return RUNNERS[name](userId, clean, tz, queries);
}
```

- `name`: which tool Claude picked
- `input`: the values it filled in, such as two dates
- `validateToolInput`: wrong dates or unknown tools are refused
- `userId`: the signed-in user. Claude cannot change it

## The limits of one question

`backend/src/lib/aiChat.js`

```js
const MAX_CALLS = 6;           // model calls per question, including one repair
const MAX_TOOL_RUNS = 10;      // tool executions per question, across all calls
const DEADLINE_MS = 45000;     // whole question; the app waits 60 s
```

- `MAX_CALLS`: without it, a confused model could ask forever, and we would pay forever
- `DEADLINE_MS`: 45 seconds, then we stop

## The chart comes from us

In the picture, the bars under the answer are not drawn by the AI. Our file `aiChart.js` builds them from the tool result. So they are always right.

## The place in the code

- `backend/src/routes/ai.js`: the route `POST /api/ai/chat`.
- `backend/src/lib/aiChat.js`: the loop.
- `backend/src/lib/aiTools.js`: the seven tools.

## Related Notes

- [[9-2 Practice]]
- [[MOC]]
