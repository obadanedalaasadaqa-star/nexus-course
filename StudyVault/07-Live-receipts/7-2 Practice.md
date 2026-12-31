---
module: live-receipts
keywords: practice, chapter-7
---

# All or nothing: practice

#practice #module-live-receipts

## Related Concepts

- [[7-2 All or nothing]]

## Question 1 [recall]

> What does “all or nothing” mean?

> [!answer]- View answer
> **All changes are saved, or none** Another word for it is “atomic”.

## Question 2 [recall]

> The serial is wrong. Why is no receipt saved?

> [!answer]- View answer
> **Step r takes its row from u, and u is empty** No user, no row to insert.

## Question 3 [recall]

> Why do we write points = points + 5?

> [!answer]- View answer
> **So two sales at the same time are both counted** The database adds them one after the other.

## Question 4 [analysis]

> Why one statement and not a transaction with several?

> [!answer]- View answer
> Both are all or nothing. One statement needs only one trip to the database, and it does not keep rows locked while the server waits. Our database is far away, so this is faster. Proof: `backend/src/lib/billQueries.js`

## Question 5 [analysis]

> What is a CTE?

> [!answer]- View answer
> It is a named step inside one statement. It starts with the word WITH, and the next step can use its result. Proof: `backend/src/lib/receiptInsert.js`

## Question 6 [analysis]

> How are the points counted?

> [!answer]- View answer
> One Nexus point for each whole dinar. The server rounds down, so 5.45 JD gives 5 points. A shop with our POS can add its own points program. Proof: `backend/src/lib/receiptInsert.js`
