---
module: the-backend
path: backend/src/lib/ownReceipt.js
keywords: nexus, chapter-4
---

# Never trust what comes in

#module-the-backend

## The rules of a receipt

`backend/src/lib/ownReceipt.js`

```js
const MAX_STORE = 60;
const MAX_NOTE = 200;
const MIN_AMOUNT = 0.001;
const MAX_AMOUNT = 10000;
```

- `const MAX_… = …`: the limits have names and stand at the top of the file, so they are easy to find and change
- `0.001`: one fils, the smallest amount in Jordan’s currency

## Stop at the first problem

`backend/src/lib/ownReceipt.js`

```js
if (!isUserCategory(body.category)) return { error: ERR.category };
```

- `isUserCategory( )`: is this word on our list?
- `!`: means “not”
- `return { error: … }`: leave the function now; nothing is saved
- `ERR.category`: the message: “Pick a category.”

The function has no database code and no request. It takes data and returns an answer. That makes it easy to test.

## The last safety net

`backend/src/app.js`

```js
console.error(err);
res.status(500).json({ error: 'Internal server error' });
```

- `console.error(err)`: the full error goes to the server’s log, where only we can read it
- `status(500)`: our mistake
- `{ error: '…' }`: a short text, with no details

## Three places that check

- **The app** checks first, to help the user quickly.
- **The server** checks everything, for safety.
- **The database** checks last, with NOT NULL, CHECK and REFERENCES.

## Related Notes

- [[4-3 Practice]]
- [[MOC]]
