---
module: testing
path: backend/tests/unit/budgets.test.js
keywords: nexus, chapter-11
---

# How do you know it works?

#module-testing

## Many cases in one test

`backend/tests/unit/budgets.test.js`

```js
test.each([
    [39.999, 50, 0], [40, 50, 80], [49.999, 50, 80], [50, 50, 100], [120, 50, 100], [0, 50, 0],
  ])
```

- `test.each`: run the same test for each row
- `[39.999, 50, 0]`: just under 80%: no alert
- `[40, 50, 80]`: exactly 80%: alert. The edges are where bugs live

## Where are the tests?

- `backend/tests/unit/`: small tests without a database.
- `backend/tests/`: requests to the server, with a database.
- `backend/pos/tests/`: the rules of the till.
- `flutter_app/test/`: the app.

## What to say about the number

Do not only say “we have 3,147 tests”. Say what they protect: “Two people cannot see each other’s receipts, and a sale cannot be saved twice. If someone breaks this, a test turns red.”

## Related Notes

- [[11-1 Practice]]
- [[MOC]]
