---
module: meet-nexus
keywords: practice, chapter-1
---

# The journey of one receipt: practice

#practice #module-meet-nexus

## Related Concepts

- [[1-3 The journey of one receipt]]

## Question 1 [recall]

> A cashier’s session has ended, and they press Pay. What does the backend reply?

> [!answer]- View answer
> **401** 401 means: I do not know who you are. Sign in again.

## Question 2 [recall]

> Why are the receipt and the points saved in one statement?

> [!answer]- View answer
> **So both are saved, or neither is** If the server stops halfway, you never get points without a receipt.

## Question 3 [recall]

> The phone is offline when the receipt arrives. What happens?

> [!answer]- View answer
> **It is already saved, so the app loads it when it reconnects** The backend saves first and pushes second.

## Question 4 [analysis]

> Could someone send a fake receipt to get points?

> [!answer]- View answer
> Not from the app. Only signed-in staff can send a bill, and our team must approve the business first. Receipts that users add themselves earn no points. Proof: `backend/src/middleware/posAuth.js`

## Question 5 [analysis]

> What if the live push fails?

> [!answer]- View answer
> Nothing is lost. The receipt is saved before the push, and the app reloads its lists when it reconnects. Proof: `backend/src/lib/receiptInsert.js`

## Question 6 [analysis]

> What if a shop already has its own till system?

> [!answer]- View answer
> It can keep it. The owner creates a store key in the POS settings, and the old system sends receipts to our API with that key. We save only a SHA-256 hash of the key. Proof: `docs/receipt-api.md`

## Question 7 [analysis]

> The cashier presses Pay twice. Is the shopper charged twice?

> [!answer]- View answer
> No second bill is made. Each bill has its own client ID, so the backend sees that it already has it and returns the saved one. Proof: `backend/src/routes/posBills.js`
