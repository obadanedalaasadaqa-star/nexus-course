---
module: spending-and-budgets
keywords: practice, chapter-8
---

# Budgets that warn you once: practice

#practice #module-spending-and-budgets

## Related Concepts

- [[8-3 Budgets that warn you once]]

## Question 1 [recall]

> You are at 85% and buy again: 90%. What happens?

> [!answer]- View answer
> **Nothing** The 80% alert was already sent this month.

## Question 2 [recall]

> Why do we count in fils?

> [!answer]- View answer
> **Whole numbers are exact, and decimals are not** 0.1 + 0.2 is not exactly 0.3 in a computer.

## Question 3 [recall]

> What stops a second alert for the same level?

> [!answer]- View answer
> **The primary key of the alerts table** The same user, category, month and level can exist only once.

## Question 4 [analysis]

> What if two receipts arrive at the same moment?

> [!answer]- View answer
> Both try to write the same alert. The database accepts one and skips the other, so only one message is sent. With “before and after”, both could think they were the first, so a table is safer. Proof: `backend/src/lib/budgetAlerts.js`

## Question 5 [analysis]

> Does the check slow down the till?

> [!answer]- View answer
> No. The sale is saved and answered first. The check runs after that, and an error in it cannot damage the sale. Proof: `backend/src/lib/receiptInsert.js`

## Question 6 [analysis]

> Can a budget stop me from buying?

> [!answer]- View answer
> No, it only warns you. Nexus shows you your spending, but you decide. Proof: `backend/src/lib/budgets.js`
