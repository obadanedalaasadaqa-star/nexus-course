---
module: the-till-nexus-pos-
path: backend/src/lib/loyalty.js
keywords: nexus, chapter-10
---

# Stock, rewards and refunds

#module-the-till-nexus-pos-

## How many points?

`backend/src/lib/loyalty.js`

```js
const earnedPoints = (totalFils, rule) => Math.floor(totalFils / (rule.loyaltyEarnPerJd * 1000)) * rule.loyaltyEarnPoints;
```

- `loyaltyEarnPerJd`: the step: for each 1 JD, or for each 5 JD. The owner chooses
- `Math.floor`: only full steps count
- `loyaltyEarnPoints`: how many points for each step

## All or nothing in your mini till

Your `sell` function runs inside `db.transaction(…)`. Any error inside undoes everything. The real project puts all writes into **one** SQL statement. The result is the same, and it needs only one trip to the database.

## A small difference

Your mini till refuses a sale when the stock is too low. The real till sells anyway, and the stock can go below zero. Why? If the customer holds the item in their hand, then the number in the computer is wrong, not the customer. The owner sees it and corrects the count.

## More in the POS

- Restaurants: a menu item uses up ingredients (a recipe).
- Services, such as a barber: no stock at all.
- Discounts, with a limit for cashiers.
- Counting the cash at the end of the day.
- A dashboard with sales and tax, and “Ask” for the owner.

## Related Notes

- [[10-3 Practice]]
- [[MOC]]
