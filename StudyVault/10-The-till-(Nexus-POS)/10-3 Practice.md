---
module: the-till-nexus-pos-
keywords: practice, chapter-10
---

# Stock, rewards and refunds: practice

#practice #module-the-till-nexus-pos-

## Related Concepts

- [[10-3 Stock, rewards and refunds]]

## Question 1 [recall]

> What does “all or nothing” mean here?

> [!answer]- View answer
> **Bill, stock, receipt and points are saved together, or none of them** So there is never half a sale.

## Question 2 [recall]

> Who decides that points are used?

> [!answer]- View answer
> **The customer, on the phone** The request waits for five minutes.

## Question 3 [recall]

> What happens to a bill after a full refund?

> [!answer]- View answer
> **It stays, marked as refunded** The history must stay true.

## Question 4 [analysis]

> Can the stock be negative?

> [!answer]- View answer
> Yes, and that is on purpose. If the customer has the item in the hand, the count in the computer is wrong. We do not stop the sale, and the owner can correct the count. Proof: `backend/src/lib/posStock.js`

## Question 5 [analysis]

> What if the customer has already spent the points, and then returns the item?

> [!answer]- View answer
> The refund looks at what this bill earned and spent, and puts it right by clear rules. There are separate tests for these cases. Proof: `backend/tests/pos-refund-loyalty.test.js`

## Question 6 [analysis]

> Can one shop see the data of another shop?

> [!answer]- View answer
> No. Every query contains the ID of the business from the session. We have a whole test file only for this. Proof: `backend/tests/pos-isolation.test.js`
