---
module: architecture
path: backend/src/app.js
keywords: nexus, chapter-3
---

# The parts, and who talks to whom

#module-architecture

## The whole system


Read it from left to right. A solid arrow means “asks”. The dashed arrow means “sends without being asked”. That is the live receipt.

## Inside the backend


- **src/routes**: one file for each group of addresses. A route checks who is asking and what they sent.
- **src/lib**: the work that several routes share, such as saving a receipt or sending an email.
- **src/middleware**: small checks that run before a route, such as “is this person signed in?”

## Where the parts are connected

`backend/src/app.js`

```js
app.use('/api/budgets', budgetRoutes(limiters));
```

- `app.use`: connects a part to the server
- `'/api/budgets'`: the start of the address
- `budgetRoutes( )`: builds the routes; the code is in `routes/budgets.js`
- `limiters`: the rules that stop someone from sending too many requests

## Every route file has the same start

`backend/src/routes/budgets.js`

```js
module.exports = function budgetRoutes(limiters) {
  const router = express.Router();
  router.use(authMiddleware);
```

- `module.exports = function …`: other files receive a function that builds these routes
- `express.Router()`: a small group of routes that `app.js` can connect
- `router.use(authMiddleware)`: before every route here, check that the person is signed in

## Related Notes

- [[3-1 Practice]]
- [[MOC]]
