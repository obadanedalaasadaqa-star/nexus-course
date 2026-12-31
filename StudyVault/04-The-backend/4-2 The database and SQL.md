---
module: the-backend
path: backend/src/lib/schema.js
keywords: nexus, chapter-4
---

# The database and SQL

#module-the-backend

## The receipts table

`backend/src/lib/schema.js`

```js
CREATE TABLE IF NOT EXISTS nexus_receipts (
  id             TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "userId"       TEXT        NOT NULL REFERENCES nexus_users(id) ON DELETE CASCADE,
  "storeName"    TEXT        NOT NULL,
```

- `CREATE TABLE IF NOT EXISTS`: make the table, but only if it is not there. So it is safe to run on every start
- `PRIMARY KEY`: the value that is different in every row
- `gen_random_uuid()`: the database makes a long random id
- `ON DELETE CASCADE`: when the user is deleted, their receipts are deleted too

## Four commands

- `SELECT` reads rows.
- `INSERT` adds a row.
- `UPDATE` changes rows. Never forget `WHERE`, or you change all of them.
- `DELETE` removes rows. The same warning.

## An index makes it fast

`backend/src/lib/schema.js`

```js
CREATE INDEX IF NOT EXISTS nexus_receipts_user_created_idx
  ON nexus_receipts ("userId", "createdAt" DESC);
```

- `INDEX`: like the index at the back of a book: the database finds the rows without reading them all
- `("userId", "createdAt" DESC)`: sorted by user, then the newest first. That is exactly how the app asks

## Values travel separately

`mini-nexus/server/src/routes/receipts.js`

```js
'INSERT INTO receipts (store_name, category, total_fils) VALUES ($1, $2, $3) RETURNING *',
[storeName.trim(), category, totalFils],
```

- `$1, $2, $3`: three empty places
- `[ … ]`: the three values, sent next to the SQL and not inside it
- `RETURNING *`: give me back the row you saved

> [!warning] In the real project we change tables only in `schema.js`. The file `backend/.env` points at the **live** database, so never practise there. Use your mini project.

## Related Notes

- [[4-2 Practice]]
- [[MOC]]
