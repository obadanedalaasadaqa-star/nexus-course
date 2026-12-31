---
module: the-till-nexus-pos-
path: server/src/routes/till.js
keywords: nexus, chapter-10
---

# Never trust the price, never sell twice

#module-the-till-nexus-pos-

## Save the ID first

`mini-nexus/server/src/routes/till.js`

```js
`INSERT INTO sales (store_id, client_id, lines, total_fils) VALUES ($1, $2, '[]', 0)
     ON CONFLICT (store_id, client_id) DO NOTHING RETURNING id`,
    [store.id, clientId],
  );
  if (!sale.rows[0]) return null; // this sale is already saved
```

- `ON CONFLICT … DO NOTHING`: the ID is already there? Then add nothing. You know this from the budget alerts
- `RETURNING id`: a row comes back only when it is new
- `return null`: the route then answers with the saved sale

## Our price, not theirs

`mini-nexus/server/src/routes/till.js`

```js
const total = items.reduce((n, i) => n + i.qty * i.priceFils, 0);
  if (total !== totalFils) throw new Refused(409, 'A price changed. Check the bill again.');
```

- `i.priceFils`: read from our database a moment ago
- `reduce`: add up all lines
- `throw`: stops everything, and the transaction undoes what was already done

## A new ID only after success

`mini-nexus/server/public/till/till.js`

```js
// a new id only after success, so a second press of Pay can never sell twice
    clientId = crypto.randomUUID(); bill = new Map(); $('serial').value = '';
```

- `crypto.randomUUID()`: a long random ID from the browser
- `only after success`: after an error we keep the old one, so a second try is safe

## The place in the real code

- `backend/src/routes/posBills.js`: the route `POST /api/pos/bills`.
- `backend/src/lib/posBill.js`: adds up the bill, with tax and discounts.
- `backend/src/lib/billQueries.js`: saves the bill, the stock, the receipt and the points in one SQL statement.

## Related Notes

- [[10-2 Practice]]
- [[MOC]]
