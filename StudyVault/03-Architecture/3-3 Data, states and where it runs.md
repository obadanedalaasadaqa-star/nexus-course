---
module: architecture
path: backend/src/lib/schema.js
keywords: nexus, chapter-3
---

# Data, states and where it runs

#module-architecture

## The customer’s tables


- **#** marks the primary key: the value that is different in every row.
- **→** marks a foreign key: a value that points to a row in another table.
- **1 — N**: one user, many receipts.
- **0..1**: a receipt may have no store in Nexus, because the shopper can add one by hand.

## The till’s tables


## The life of a bill


The same states are written in the database, so a wrong one is refused:

`backend/src/lib/schema.js`

```js
status             TEXT        NOT NULL CHECK (status IN ('open', 'paid', 'cancelled', 'refunded', 'partly_refunded')),
```

- `status`: the name of the column
- `TEXT`: it holds words
- `NOT NULL`: every bill must have a status
- `CHECK (status IN ( … ))`: only these five words can be saved

And this is how one table points to another:

`backend/src/lib/schema.js`

```js
"customerId"       TEXT        REFERENCES nexus_users(id) ON DELETE SET NULL,
```

- `"customerId"`: the customer of this bill
- `REFERENCES nexus_users(id)`: the value must be the id of a real user
- `ON DELETE SET NULL`: if the user deletes their account, the shop keeps the bill, but it no longer says who the customer was

## Where it runs


## Related Notes

- [[3-3 Practice]]
- [[MOC]]
