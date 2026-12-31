---
module: put-it-online
keywords: practice, chapter-12
---

# Keep it healthy: practice

#practice #module-put-it-online

## Related Concepts

- [[12-3 Keep it healthy]]

## Question 1 [recall]

> What is the first thing to open when the app does not load?

> [!answer]- View answer
> **/api/health** In five seconds you know whether the server is awake.

## Question 2 [recall]

> What does 429 mean?

> [!answer]- View answer
> **Too many requests** Wait a little, then try again.

## Question 3 [recall]

> How do you talk about limits in the discussion?

> [!answer]- View answer
> **Say them, and say the next step** It shows that you understand your own system.

## Question 4 [analysis]

> How do you notice that the server is down?

> [!answer]- View answer
> A small service opens our health page every five minutes. That also keeps the free server awake. Proof: `backend/src/app.js`

## Question 5 [analysis]

> Can someone guess a password by trying?

> [!answer]- View answer
> After ten wrong logins in 15 minutes, the server makes them wait. And users can turn on a second step with a code by email. Proof: `backend/src/lib/rateLimit.js`

## Question 6 [analysis]

> What is your plan if the internet fails during the demo?

> [!answer]- View answer
> Prepare this before the day, so that you can say it: the backend runs on our laptop as well, and we have a short video of the whole demo. Proof: `README.md`
