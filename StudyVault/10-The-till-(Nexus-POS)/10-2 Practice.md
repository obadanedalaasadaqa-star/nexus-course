---
module: the-till-nexus-pos-
keywords: practice, chapter-10
---

# Never trust the price, never sell twice: practice

#practice #module-the-till-nexus-pos-

## Related Concepts

- [[10-2 Never trust the price, never sell twice]]

## Question 1 [recall]

> The till sends a total of 0.100 JD for an 18 JD bill. What happens?

> [!answer]- View answer
> **The server refuses it with 409** The server adds up the bill with its own prices.

## Question 2 [recall]

> What makes a second “Pay” safe?

> [!answer]- View answer
> **The same bill ID, and a UNIQUE rule in the database** The second try gets the first bill back.

## Question 3 [recall]

> What does idempotent mean?

> [!answer]- View answer
> **Doing it twice has the same effect as doing it once** Like pressing the button of a lift twice.

## Question 4 [analysis]

> Can a cashier change a price in the browser?

> [!answer]- View answer
> They can change what their own screen shows, but not the sale. The server uses the price from the database, and it refuses a different total. Proof: `backend/src/lib/posBill.js`

## Question 5 [analysis]

> What if both tries arrive in the same moment?

> [!answer]- View answer
> The UNIQUE rule in the database decides. One is saved, and the other is answered with the saved bill. Proof: `backend/src/routes/posBills.js`

## Question 6 [analysis]

> Did you test this?

> [!answer]- View answer
> Yes, there are automatic tests for the same bill sent again, and for changed prices. Proof: `backend/tests/pos-bills.test.js`
