---
module: live-receipts
path: backend/src/lib/storeKeys.js
keywords: nexus, chapter-7
---

# How a shop proves who it is

#module-live-receipts

## Making the key

`backend/src/lib/storeKeys.js`

```js
return `nxs_sk_${crypto.randomBytes(24).toString('hex')}`;
```

- `nxs_sk_`: a fixed start. If a key is ever found in the wrong place, we see at once what it is
- `crypto.randomBytes(24)`: 24 random bytes from the system. Never use `Math.random()` for secrets
- `toString('hex')`: written with 0–9 and a–f: 48 letters

## Why a fast hash is fine here

For passwords we use slow bcrypt, because people choose short ones. A store key is long and random, so nobody can try them all. A fast hash (SHA-256) is enough, and the server can find the shop directly by its hash.

## The total is checked

`backend/src/lib/storeReceipt.js`

```js
const totalFils = items.reduce((sum, it) => sum + it.qty * Math.round(it.unitPrice * SCALE), 0);
```

- `items.reduce(…, 0)`: go through all items and add them up, starting at 0
- `it.qty * …`: how many, times the price
- `Math.round(it.unitPrice * SCALE)`: dinars become whole fils (× 1000). Whole numbers never have rounding surprises

If the total from the shop does not match this sum, the server answers 400 and saves nothing.

## Two ways to Nexus

- **Shops that use the Nexus POS** sign in with a staff account. You learn about it in Chapter 10.
- **Shops with their own till** use a store key and `POST /api/store/receipts`.
- Both end in the same file: `receiptInsert.js`.

## Related Notes

- [[7-1 Practice]]
- [[MOC]]
