---
module: meet-nexus
keywords: practice, chapter-1
---

# The four pieces of Nexus: practice

#practice #module-meet-nexus

## Related Concepts

- [[1-2 The four pieces of Nexus]]

## Question 1 [recall]

> Which piece is allowed to talk to the database?

> [!answer]- View answer
> **Only the backend** One door means one place to check the rules.

## Question 2 [recall]

> What is the Nexus POS?

> [!answer]- View answer
> **A web app for shop staff** It is a React web app for the till, served by the backend at /pos.

## Question 3 [recall]

> What could go wrong if the app held the database password?

> [!answer]- View answer
> **Someone could take it out of the app and read everyone’s data** Anything inside an app can be taken out by the person who has the phone.

## Question 4 [analysis]

> Why did you not connect the app directly to Supabase?

> [!answer]- View answer
> Because a phone app can be changed by its owner. With one backend, every rule is checked in one place, and the secrets never leave the server. Proof: `backend/src/app.js`

## Question 5 [analysis]

> What happens if Claude is down?

> [!answer]- View answer
> Only the AI features stop working. Receipts, budgets and points do not need Claude, because the backend works out every number itself. Proof: `backend/src/lib/ai.js`

## Question 6 [analysis]

> Where is the POS hosted?

> [!answer]- View answer
> The backend serves it at /pos, so one deployment covers both. Proof: `backend/src/app.js`
