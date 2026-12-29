---
module: meet-nexus
path: backend/src/app.js
keywords: nexus, chapter-1
---

# The four pieces of Nexus

#module-meet-nexus

## The pieces

- **Flutter app**: what the shopper sees. Written in Dart.
- **Nexus POS**: the till. A React web app that opens in the browser.
- **Backend**: Node.js with Express. It checks everything and makes every decision.
- **Database**: PostgreSQL on Supabase. It stores users, receipts, bills and more.

## One rule to remember

The app and the POS never touch the database. They ask the backend, and the backend decides.

You can see each part plugged into the backend in `app.js`:

`backend/src/app.js`

```js
app.use('/api/pos', posRoutes(limiters, { caps: posCaps, getAiClient, aiCaps, productLookup, resetFloorMs }));
```

- `app`: our Express server
- `use('/api/pos', …)`: send every request that starts with `/api/pos` to these routes
- `posRoutes( )`: builds the till’s routes; its code is in `routes/pos.js`
- `limiters`: rules that stop someone from sending too many requests
- `{ caps, … }`: extra settings and tools the till routes need

`backend/src/app.js`

```js
app.use('/api/budgets', budgetRoutes(limiters));
```

- `'/api/budgets'`: the start of the address the app calls
- `budgetRoutes( )`: the code that answers, from `routes/budgets.js`

## Related Notes

- [[1-2 Practice]]
- [[MOC]]
