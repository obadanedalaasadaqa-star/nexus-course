---
module: live-receipts
keywords: practice, chapter-7
---

# How a shop proves who it is: practice

#practice #module-live-receipts

## Related Concepts

- [[7-1 How a shop proves who it is]]

## Question 1 [recall]

> What does the server save of a store key?

> [!answer]- View answer
> **Only its hash** Somebody who steals the database cannot send receipts with it.

## Question 2 [recall]

> Where does the shop name on a receipt come from?

> [!answer]- View answer
> **From our database** So nobody can pretend to be another shop.

## Question 3 [recall]

> What is in the QR code of the customer?

> [!answer]- View answer
> **A serial number** It is enough to give a receipt, and not enough to read anything.

## Question 4 [analysis]

> What if a shop loses its key?

> [!answer]- View answer
> The owner can make a new key. The old one stops working, because only the new hash is in the database. Proof: `backend/src/middleware/storeAuth.js`

## Question 5 [analysis]

> What if somebody takes a photo of my QR code?

> [!answer]- View answer
> They could only let a shop put their purchase on your account. They cannot sign in, and they cannot see your receipts. And a reward needs your approval in the app. Proof: `backend/src/lib/storeReceipt.js`

## Question 6 [analysis]

> Can a shop send thousands of receipts?

> [!answer]- View answer
> There is a limit: 60 in one minute for each shop. After that, the server answers 429. Proof: `backend/src/lib/rateLimit.js`
