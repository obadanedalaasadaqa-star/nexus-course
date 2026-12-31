---
module: accounts-and-security
keywords: practice, chapter-5
---

# Limits, codes and attacks: practice

#practice #module-accounts-and-security

## Related Concepts

- [[5-3 Limits, codes and attacks]]

## Question 1 [recall]

> What does the server answer after too many wrong logins?

> [!answer]- View answer
> **429** 429 means: too many requests. Wait a little.

## Question 2 [recall]

> A code has six digits. Why can nobody guess it?

> [!answer]- View answer
> **Only five tries, and it dies after ten minutes** Five tries out of a million numbers is almost nothing.

## Question 3 [recall]

> Why does “forgot password” always give the same answer?

> [!answer]- View answer
> **So this page does not tell who has an account** A different answer would tell an attacker which emails are real accounts.

## Question 4 [analysis]

> What happens to the limits when the server restarts?

> [!answer]- View answer
> The simple counters are in memory, so they start again. We accept that with one server. The tries of a code and the daily AI limits are in the database, so they survive. Proof: `backend/src/lib/rateLimit.js`

## Question 5 [analysis]

> Can somebody still find out that an email has an account?

> [!answer]- View answer
> Yes, on the sign-up page. It says “Email already registered”, because a real user needs to know that. We limit it to 20 sign-ups an hour from one network. Proof: `backend/src/routes/auth.js`

## Question 6 [analysis]

> Is two-step sign-in on for everybody?

> [!answer]- View answer
> No, each user can turn it on in the settings. The code comes by email. Proof: `backend/src/lib/loginTwoFactor.js`

## Question 7 [analysis]

> Did you test these protections?

> [!answer]- View answer
> Yes. We have automatic tests for logins, codes, limits and old tokens, including several guesses at the same time. Proof: `backend/src/lib/verification.js`
