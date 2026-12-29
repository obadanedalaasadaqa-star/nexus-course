---
module: meet-nexus
path: backend/src/app.js
keywords: nexus, chapter-1
---

# A tour of the repository

#module-meet-nexus

## The three folders

- `backend/`: the server in `src/`, the till in `pos/`, and the tests.
- `flutter_app/`: the mobile app. Screens are in `lib/screens/`.
- `docs/`: how a store connects its own till.

## Three questions that find any file

- Is it what the user **sees**? Open `lib/screens/` or `pos/src/screens/`.
- Is it what is **allowed**? Open `backend/src/routes/`.
- Is it how data is **stored**? Open `backend/src/lib/schema.js`.

## Order matters

Express checks routes from top to bottom. In `app.js`, the longer path comes first:

`backend/src/app.js`

```js
app.use('/api/user/loyalty', loyaltyRoutes(limiters));
```

- `'/api/user/loyalty'`: the longer address, so it must be checked first
- `loyaltyRoutes( )`: the code that answers, from `routes/loyalty.js`

> [!warning] The database in the shared env file is the live one. Do not run scripts or tests against it. Chapter 2 shows you how to make your own.

## Related Notes

- [[1-4 Practice]]
- [[MOC]]
