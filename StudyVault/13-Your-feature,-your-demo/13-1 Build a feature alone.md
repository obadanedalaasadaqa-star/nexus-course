---
module: your-feature-your-demo
path: server/tests/refund.test.js
keywords: nexus, chapter-13
---

# Build a feature alone

#module-your-feature-your-demo

## A plan on one page

- **Database**: how do we remember that a sale was refunded? A receipt too?
- **Route**: which address, who may call it, which answers?
- **Changes**: stock back, points back, month total without it.
- **Dangers**: twice, no key, half done.
- **Screen**: how does the user see it?

## The tests that you must make green

`mini-nexus/server/tests/refund.test.js`

```js
test('a refund gives back the stock and the points, and leaves the month total', async (t) => {
  const s = await soldBill(t);
  assert.deepEqual([await s.stock(), await s.points(), await s.spent()], [18, 4, 4200]);
  assert.equal((await s.refund()).status, 200);
  assert.deepEqual([await s.stock(), await s.points(), await s.spent()], [20, 0, 0]);
});
```

- `soldBill`: makes a user and sells two Eggs
- `[18, 4, 4200]`: stock 18, 4 points, 4.200 JD spent
- `[20, 0, 0]`: after the refund, everything is as before

## How the real one does it

The real refund can give back only **some** of the items, so it needs a table for refunds and more maths. It also has its own ID, so that a second try is safe. The files are `backend/src/lib/posRefund.js` (the rules) and `backend/src/lib/refundQueries.js` (the SQL).

## Related Notes

- [[13-1 Practice]]
- [[MOC]]
