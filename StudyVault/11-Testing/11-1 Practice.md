---
module: testing
keywords: practice, chapter-11
---

# How do you know it works?: practice

#practice #module-testing

## Related Concepts

- [[11-1 How do you know it works]]

## Question 1 [recall]

> What are the three steps of a test?

> [!answer]- View answer
> **Prepare, do, compare** And if the comparison is wrong, the test fails.

## Question 2 [recall]

> Why do you break the code once on purpose?

> [!answer]- View answer
> **To see that the test can really fail** A test that is always green protects nothing.

## Question 3 [recall]

> Which test checks that two users stay apart?

> [!answer]- View answer
> **An API test with a database** The server and the database do this together.

## Question 4 [analysis]

> What is your test coverage?

> [!answer]- View answer
> We did not measure a percentage. We chose the tests by risk: money, privacy, sign-in and refunds have the most. Proof: `backend/tests/pos-refund.test.js`

## Question 5 [analysis]

> Can you show me one test?

> [!answer]- View answer
> Yes. This one checks that a budget alert starts at exactly 80%, even when the decimals of the computer are not exact. Proof: `backend/tests/unit/budgets.test.js`

## Question 6 [analysis]

> Do the tests prove that there are no bugs?

> [!answer]- View answer
> No. They prove that the cases we thought of work. New bugs get a new test. Proof: `backend/tests/pos-isolation.test.js`
