---
module: architecture
keywords: practice, chapter-3
---

# One sale, step by step: practice

#practice #module-architecture

## Related Concepts

- [[3-2 One sale, step by step]]

## Question 1 [recall]

> In a sequence diagram, what goes down the page?

> [!answer]- View answer
> **Time** You read it from top to bottom, in the order things happen.

## Question 2 [recall]

> What does the opt frame mean?

> [!answer]- View answer
> **These steps happen only if a condition is true** Here the condition is: the customer’s QR code was scanned.

## Question 3 [recall]

> Why does the server work out the price again?

> [!answer]- View answer
> **It must not trust a price that arrives from outside** Someone could change the numbers on the way. Our database has the real prices.

## Question 4 [analysis]

> What if the phone is offline at that moment?

> [!answer]- View answer
> The sale is still saved, because saving does not need the phone. The app loads new receipts when it connects again. Proof: `flutter_app/lib/core/realtime_service.dart`

## Question 5 [analysis]

> What if the database fails in the middle?

> [!answer]- View answer
> All the changes are in one SQL statement. PostgreSQL runs a statement completely or not at all, so there is never half a sale. Proof: `backend/src/lib/billQueries.js`

## Question 6 [analysis]

> Where is the price worked out?

> [!answer]- View answer
> In priceBill, a function without any database code. That makes it easy to test with many examples. Proof: `backend/src/lib/posBill.js`
