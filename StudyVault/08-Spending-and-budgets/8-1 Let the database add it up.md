---
module: spending-and-budgets
path: server/src/routes/spending.js
keywords: nexus, chapter-8
---

# Let the database add it up

#module-spending-and-budgets

## Boxes: GROUP BY

`mini-nexus/server/src/routes/spending.js`

```js
`SELECT category, SUM(total_fils)::int AS spent_fils, COUNT(*)::int AS receipts
   FROM receipts
  WHERE user_id = $1 AND created_at >= DATE_TRUNC('month', NOW())
  GROUP BY category
  ORDER BY spent_fils DESC`,
```

- `SUM(total_fils)`: add the totals in each box
- `::int`: as a whole number
- `AS spent_fils`: give the result a name
- `DATE_TRUNC('month', NOW())`: the first moment of this month
- `ORDER BY spent_fils DESC`: the biggest box first

## The real query

`backend/src/lib/spendingQueries.js`

```js
SUM(r."totalAmount" - r."refundedAmount")::float8  AS total,
COUNT(*)::int                 AS count
```

- `r."totalAmount" - r."refundedAmount"`: what you really paid in the end
- `COUNT(*)`: how many receipts

## From the start, up to the end

`backend/src/lib/spendingQueries.js`

```js
AND r."createdAt" >= b.lo
AND r."createdAt" <  b.hi
```

- `>= b.lo`: the first moment of the month is inside
- `< b.hi`: the first moment of the next month is **not** inside. So no receipt is counted twice

## The place in the code

- `backend/src/lib/spendingQueries.js`: the SQL.
- `backend/src/lib/stats.js`: turns the rows into a tidy answer, with zeros for empty months.
- `backend/src/routes/user.js`: the route `GET /api/user/stats`.

## Related Notes

- [[8-1 Practice]]
- [[MOC]]
