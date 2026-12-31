---
module: spending-and-budgets
path: backend/src/lib/budgets.js
keywords: nexus, chapter-8
---

# Budgets that warn you once

#module-spending-and-budgets

## The level

`backend/src/lib/budgets.js`

```js
function levelFor(spent, limit) {
  const sF = toFils(spent);
  const lF = toFils(limit);
  if (sF * 100 >= lF * 100) return 100;
  if (sF * 100 >= lF * 80) return 80;
  return 0;
}
```

- `toFils( )`: dinars × 1000, as a whole number
- `sF * 100 >= lF * 80`: the same as “spent is at least 80% of the limit”, but without a division, so it stays exact
- `100 first, then 80`: the order matters: at 120% we want 100, not 80

## Only one winner

`backend/src/lib/budgetAlerts.js`

```js
ON CONFLICT DO NOTHING
    RETURNING level
```

- `ON CONFLICT`: this user, category, month and level is already in the table
- `DO NOTHING`: then skip it, without an error
- `RETURNING level`: we get back only the rows that are really new

## A receipt from another month

`backend/src/lib/budgetAlerts.js`

```js
if (w.month !== monthWindow(new Date(), user.tzOffsetMinutes).month) return null;
```

- `w.month`: the month of the receipt
- `monthWindow(new Date(), …)`: the month now, in the time zone of the user
- `return null`: a receipt that you add later for an old month does not start an alert

## The shop does not wait

The check runs after the server has answered the till. If the check or the email fails, the sale is still saved.

## Related Notes

- [[8-3 Practice]]
- [[MOC]]
