---
module: ai-that-does-not-guess
keywords: practice, chapter-9
---

# Check it, protect it, limit it: practice

#practice #module-ai-that-does-not-guess

## Related Concepts

- [[9-3 Check it, protect it, limit it]]

## Question 1 [recall]

> Claude writes a number that is not in our results, twice. What does the user see?

> [!answer]- View answer
> **A polite error** No answer is better than a wrong answer.

## Question 2 [recall]

> What do we not add to the data for Claude?

> [!answer]- View answer
> **Your email and serial** It does not need them, so we do not send them.

## Question 3 [recall]

> Why is there a daily limit for each user?

> [!answer]- View answer
> **Because every call costs money** One person must not be able to spend our whole budget.

## Question 4 [analysis]

> What do you send to the AI company?

> [!answer]- View answer
> Totals, dates, and names of stores and items. We do not add the name, the email or the serial of the user. The question is sent as the user typed it, and a scanned receipt is sent as a photo. Proof: `backend/src/lib/insight.js`

## Question 5 [analysis]

> What does the AI cost?

> [!answer]- View answer
> We pay for the length of the texts. We use a small model, limits for each day, and we save the insight, so the same text is not written twice. We also count the tokens of each user. Proof: `backend/src/lib/aiUsage.js`

## Question 6 [analysis]

> What about the photo scan, can that be wrong?

> [!answer]- View answer
> Yes. That is why it is only a draft. The user checks it before it is saved, and scanned receipts give no loyalty points. Proof: `backend/src/lib/receiptScan.js`
