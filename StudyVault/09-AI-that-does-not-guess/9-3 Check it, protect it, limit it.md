---
module: ai-that-does-not-guess
path: server/src/routes/ai.js
keywords: nexus, chapter-9
---

# Check it, protect it, limit it

#module-ai-that-does-not-guess

## The number guard, small version

`mini-nexus/server/src/routes/ai.js`

```js
function numbersOk(text, facts) {
  const known = [facts.totalFils, ...facts.categories.map((c) => c.spent_fils)].map((f) => (f / 1000).toFixed(2));
  known.push(...facts.categories.map((c) => String(c.receipts)));
  return (text.match(/\d+(\.\d+)?/g) ?? []).every((n) => known.includes(n));
}
```

- `known`: the list of numbers that are allowed
- `/\d+(\.\d+)?/g`: a pattern: digits, and maybe a dot with more digits
- `?? []`: no numbers in the text? Then use an empty list
- `every( )`: all of them must be known

## The real guard knows more

The real one in `backend/src/lib/aiFormat.js` is stricter with money than with small counts. An amount next to “JD” must always be one of ours. A small whole number, such as “3 visits”, may pass. So the guard is strong, but not perfect: it checks the **numbers**, not the meaning of the sentence.

## One slot of today

`backend/src/lib/aiUsage.js`

```js
ON CONFLICT (${T.col}, day, kind)
    DO UPDATE SET count = ${T.table}.count + 1
    WHERE ${T.table}.count < ${cap}::int
    RETURNING count
```

- `count + 1`: use one of today’s questions
- `WHERE count < cap`: only if there is still one left
- `RETURNING count`: nothing comes back? Then the limit is reached
- `one statement`: two questions in the same second cannot both take the last one

## Related Notes

- [[9-3 Practice]]
- [[MOC]]
