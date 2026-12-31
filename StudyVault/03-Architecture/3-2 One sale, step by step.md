---
module: architecture
path: backend/src/routes/posBills.js
keywords: nexus, chapter-3
---

# One sale, step by step

#module-architecture

## The sequence of a sale


## How to read it

- **Box**: one part of the system.
- **Line going down**: time.
- **Solid arrow**: a request or a call.
- **Dashed arrow**: an answer, or a message nobody asked for.
- **Arrow back to itself**: work inside one part.
- **opt frame**: these steps happen only when the words in [ ] are true.

## Where each arrow lives

The first arrow arrives here:

`backend/src/routes/posBills.js`

```js
router.post('/bills', ready, limiters.posEmailCopy, limiters.posRedeem, handle('bills', async (req, res) => {
```

- `router.post('/bills'`: answer a POST request; `app.js` already added `/api/pos` in front
- `ready`: a check that runs first: this staff account and shop are ready to sell
- `limiters.…`: more checks: not too many requests
- `handle('bills', …)`: runs the work and catches any error in one place
- `async`: this function has to wait for the database

The server works out the price itself:

`backend/src/routes/posBills.js`

```js
let priced = priceBill(d.lines, items, biz, 0, d.billDiscountFils);
```

- `priceBill`: a function in `lib/posBill.js` that only does the maths
- `d.lines`: what the till sent: which items, and how many
- `items`: the same items from **our** database, with our prices
- `biz`: the shop, because it knows the tax
- `0`: no reward discount yet

And the last arrow is the reply:

`backend/src/routes/posBills.js`

```js
res.status(201).json({ bill });
```

- `201`: means “created”
- `{ bill }`: the saved bill, so the till can print it

## Related Notes

- [[3-2 Practice]]
- [[MOC]]
