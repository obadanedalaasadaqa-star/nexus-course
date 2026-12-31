---
module: the-backend
path: backend/src/app.js
keywords: nexus, chapter-4
---

# Routes: how the server answers

#module-the-backend

## A request and its answer

- **GET** reads, **POST** creates, **PATCH** changes a part, **PUT** sets the whole thing, **DELETE** removes.
- **200** fine · **201** created · **400** the data is wrong · **401** not signed in · **403** not allowed · **404** not found · **409** it clashes with something · **429** too many requests · **500** our mistake.

## The smallest route

`backend/src/app.js`

```js
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'nexus-backend', version: '1.0.0' });
});
```

- `app.get`: answer when somebody sends GET
- `'/api/health'`: the address
- `(_req, res) => { }`: the function that runs. The line in front of `_req` says: we do not use it here
- `res.json( )`: send an object as JSON, the text format that apps read

## A route that uses the database

`backend/src/routes/user.js`

```js
const user = await prisma.user.findUnique({
  where: { id: req.userId },
  select: SAFE_SELECT,
});
```

- `await`: wait here until the database answers
- `prisma.user`: the users table, through Prisma, our database library
- `findUnique`: find exactly one row
- `where: { id: req.userId }`: only the signed-in user
- `select: SAFE_SELECT`: only the safe columns; the password hash never leaves the server

## Where the routes live

- `backend/src/app.js` connects each group of addresses to a file.
- `backend/src/routes/` has the files: `user.js`, `budgets.js`, `store.js`, `ai.js` and more.
- So `/api/user/me` means: the file `user.js`, the route `/me`.

## Related Notes

- [[4-1 Practice]]
- [[MOC]]
