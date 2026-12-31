---
module: spending-and-budgets
keywords: practice, chapter-8
---

# Let the database add it up: practice

#practice #module-spending-and-budgets

## Related Concepts

- [[8-1 Let the database add it up]]

## Question 1 [recall]

> What does GROUP BY category do?

> [!answer]- View answer
> **Makes one box for each category, so each can be added up** SUM then works on each box.

## Question 2 [recall]

> Why does the server add up the totals, and not the app?

> [!answer]- View answer
> **Less data is sent, and every screen shows the same number** One place for the sum means no differences.

## Question 3 [recall]

> Why total minus refunded?

> [!answer]- View answer
> **Money that came back is not spending** Otherwise a returned item would still count.

## Question 4 [analysis]

> Is it still fast with many receipts?

> [!answer]- View answer
> Yes. There is an index on the user and the date, so the database reads only the receipts of this user and this time. Proof: `backend/src/lib/schema.js`

## Question 5 [analysis]

> What are grouping sets?

> [!answer]- View answer
> A way to ask for several groupings in one query. We get the total, the categories and the stores with one trip to the database. Proof: `backend/src/lib/spendingQueries.js`

## Question 6 [analysis]

> What do you show for a month without receipts?

> [!answer]- View answer
> Zero. The server fills in the empty months, so the chart always has all its bars. Proof: `backend/src/lib/stats.js`
