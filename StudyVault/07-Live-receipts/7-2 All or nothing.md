---
module: live-receipts
path: server/src/saveReceipt.js
keywords: nexus, chapter-7
---

# All or nothing

#module-live-receipts

## Your own version

`mini-nexus/server/src/saveReceipt.js`

```js
WITH u AS (
  UPDATE users SET points = points + $1::int
   WHERE serial = $2
   RETURNING id
), r AS (
```

- `WITH u AS ( … )`: the first step. Its result has the name `u`
- `points = points + $1::int`: the database adds; we never read the number first
- `WHERE serial = $2`: only the customer with this serial
- `RETURNING id`: hands the user’s id to the next step
- `, r AS (`: the second step starts here

## The real version

`backend/src/lib/receiptInsert.js`

```js
UPDATE nexus_users SET "loyaltyPoints" = "loyaltyPoints" + ${pointsEarned}::int, "updatedAt" = NOW()
 WHERE ${match} AND ${gate}
```

- `${pointsEarned}::int`: the value travels separately; `::int` says it is a whole number
- `${match}`: which user: by serial for another shop’s till, or by id for our own till
- `${gate}`: one more condition from our till, for example: is the stock enough? If not, nothing is saved

## Points are always a whole number

`backend/src/lib/receiptInsert.js`

```js
const pointsEarned = Math.floor(totalAmount);
```

- `Math.floor`: cuts off the part after the dot: 5.45 becomes 5
- `totalAmount`: the total in dinars

## Statement or transaction?

- A **transaction** puts several statements into one all-or-nothing package. We use it in simple places.
- For a sale we use **one statement**. It is also all-or-nothing, and it needs only one trip to the database. The database is far away, so each trip costs time.

## Related Notes

- [[7-2 Practice]]
- [[MOC]]
