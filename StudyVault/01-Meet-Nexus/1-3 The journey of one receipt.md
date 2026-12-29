---
module: meet-nexus
path: backend/src/routes/posBills.js
keywords: nexus, chapter-1
---

# The journey of one receipt

#module-meet-nexus

## The story

- The shopper opens their QR code. It holds a serial such as `NXS-1A2B3-C4D5E`.
- The cashier is signed in to the Nexus POS. They scan the items, then the shopper’s code.
- The shopper pays. The POS sends the bill to `POST /api/pos/bills`.
- The backend checks the cashier’s session, the shop, the customer, the prices and the total.
- It saves the bill, the stock change, the receipt and the points in **one** database statement.
- It pushes a `receipt:new` event to the phone, and the receipt slides up.

## The server does not trust the till

The POS sends a total, but the backend works out its own. If they differ, nothing is saved:

`backend/src/routes/posBills.js`

```js
if (d.totalFils !== priced.totalFils) {
```

- `d.totalFils`: the total the POS sent (d is short for data)
- `priced.totalFils`: the total the backend worked out from its own prices
- `!==`: means “is not the same as”
- `{`: starts the block that refuses the bill

Money in the POS is counted in **fils**, as whole numbers. 1 JD is 1000 fils. This avoids tiny decimal mistakes.

## The live push

Each phone joins its own private room. So the backend can push to exactly one user:

`backend/src/lib/realtime.js`

```js
io?.to(`user:${userId}`).emit(event, payload);
```

- `io`: the Socket.IO server, which keeps a live line to each open app
- `?.`: if there is no live server, skip this line instead of crashing
- `to('user:${userId}')`: pick the private room of one user: `user:` and then that user’s ID
- `emit(event, payload)`: send a named message with its data, such as `receipt:new` and the receipt

## The code that saves both

This is the real code from the video. It lives in the function `receiptCtes()`. The POS uses it through `lib/billQueries.js`, and `routes/store.js` uses it for shops with their own till.

`backend/src/lib/receiptInsert.js`

```js
    u AS (
      UPDATE nexus_users SET "loyaltyPoints" = "loyaltyPoints" + ${pointsEarned}::int, "updatedAt" = NOW()
       WHERE ${match} AND ${gate}
       RETURNING id, "firstName", email, "emailVerified", "loyaltyPoints", language
    ), r AS (
      INSERT INTO nexus_receipts ("userId", "storeId", "storeName", category, "storeSpecialty", "totalAmount",
                                  items, "lineItems", "pointsEarned", "createdAt")
      SELECT u.id, ${store.id}, ${store.name}, ${store.category}, ${store.specialty ?? null}::text,
             ${totalAmount}::float8, ${JSON.stringify(itemStrings)}::jsonb, ${JSON.stringify(lineItems)}::jsonb,
             ${pointsEarned}::int, COALESCE(${createdAt}::timestamptz, NOW())
        FROM u WHERE ${gate}
      RETURNING *
    )
```

- `u AS ( … )`: a step whose result we named **u**, for user. SQL calls this a CTE. Any name would work.
- `UPDATE … SET`: adds the new points to the old points
- `${pointsEarned}::int`: JavaScript puts the number here, and `::int` says it is a whole number
- `WHERE ${match} AND ${gate}`: **match** finds the customer; **gate** is true only when all the checks passed
- `RETURNING id, …`: hands the changed row to the next step
- `r AS ( … )`: the second step, named **r** for receipt
- `INSERT INTO … SELECT u.id … FROM u`: saves the receipt for the customer that step u found. No row in u means no receipt.
- `::jsonb`: stores the list of items as JSON
- `COALESCE(a, NOW())`: use the given time, or the time now if there is none

The word `WITH` is not in this file. The files that use it write `WITH`, then drop these two steps into their own statement. PostgreSQL runs one statement as all or nothing, so an error in any step undoes every step.

## Reply numbers worth knowing

- **201**: the bill is saved
- **401**: the cashier is not signed in
- **404**: no customer has this serial
- **409**: something changed, such as a price or the total

## Related Notes

- [[1-3 Practice]]
- [[MOC]]
