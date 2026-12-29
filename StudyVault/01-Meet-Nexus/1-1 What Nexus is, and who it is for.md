---
module: meet-nexus
path: backend/src/lib/receiptInsert.js
keywords: nexus, chapter-1
---

# What Nexus is, and who it is for

#module-meet-nexus

## The idea in one line

Nexus turns a checkout into a digital receipt, and the customer never types a thing.

## Who uses it

- **Shoppers** use the mobile app. They see receipts, spending, budgets and points.
- **Shop staff** use the Nexus POS web app at the till.
- **The Nexus team** approves new businesses.

## Two kinds of points

- **Store points** belong to one shop. The owner sets how you earn them and what rewards they buy.
- **Lifetime points** count everything: 1 for every whole dinar. They can’t be spent.

The backend works out the lifetime points in one line:

`backend/src/lib/receiptInsert.js`

```js
const pointsEarned = Math.floor(totalAmount);
```

- `totalAmount`: the bill in dinars, such as 5.45
- `Math.floor( )`: cuts off everything after the dot, so 5.45 becomes 5
- `const pointsEarned`: gives the answer a name, so the next lines can use it

`Math.floor` always rounds down, so 45.50 JD gives 45 points.

## Related Notes

- [[1-1 Practice]]
- [[MOC]]
