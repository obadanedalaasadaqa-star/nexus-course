---
module: your-feature-your-demo
keywords: practice, chapter-13
---

# Build a feature alone: practice

#practice #module-your-feature-your-demo

## Related Concepts

- [[13-1 Build a feature alone]]

## Question 1 [recall]

> What is the first step of a new feature?

> [!answer]- View answer
> **Ask what changes and what can go wrong** Ten minutes of thinking save hours.

## Question 2 [recall]

> How do you stop a second refund?

> [!answer]- View answer
> **An UPDATE that works only if it is not refunded yet** The database decides, even when both arrive at once.

## Question 3 [recall]

> Why is it good that the tests are red at first?

> [!answer]- View answer
> **You see that they really check something** And green then means: done.

## Question 4 [analysis]

> How is the refund in the real project different?

> [!answer]- View answer
> It can give back only some of the items, it shares discounts fairly between them, and only the owner may do it. The basic idea is the same. Proof: `backend/src/lib/posRefund.js`

## Question 5 [analysis]

> What was hard?

> [!answer]- View answer
> Use your own story here. For example: the test was red, because the points were not taken back. Say what you tried, and what you learned. Proof: `backend/tests/pos-refund.test.js`

## Question 6 [analysis]

> What would you build next?

> [!answer]- View answer
> Choose one idea and give a reason. For example, a shared account for families, or a warning when something at home will run out. Both are ideas for later, and they are not built. Proof: `README.md`
