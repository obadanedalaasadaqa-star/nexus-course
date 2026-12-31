---
module: architecture
keywords: practice, chapter-3
---

# Data, states and where it runs: practice

#practice #module-architecture

## Related Concepts

- [[3-3 Data, states and where it runs]]

## Question 1 [recall]

> What does 1 — N between users and receipts mean?

> [!answer]- View answer
> **One user can have many receipts** Each receipt belongs to one user, and a user can own many.

## Question 2 [recall]

> Why are stock movements “append only”?

> [!answer]- View answer
> **So the history cannot be changed later** To correct a mistake, we add a new movement. The old one stays visible.

## Question 3 [recall]

> What starts a new version of our server online?

> [!answer]- View answer
> **A push to the main branch on GitHub** Render watches the main branch and deploys each push.

## Question 4 [analysis]

> Why did you use a relational database?

> [!answer]- View answer
> Our data is connected: users, receipts, bills and items point to each other. PostgreSQL checks these links, and it can save several changes together or not at all. Proof: `backend/src/lib/schema.js`

## Question 5 [analysis]

> What happens to the bills when a customer deletes their account?

> [!answer]- View answer
> The shop must keep its sales, so the bill stays, but the link to the customer becomes empty. Proof: `backend/src/lib/schema.js`

## Question 6 [analysis]

> What is the weak point of your deployment?

> [!answer]- View answer
> We run one server on a free plan. If it stops, the system stops until it restarts. A paid plan with a second copy would be the next step, and live messages would then need a shared channel between the copies. Proof: `backend/src/lib/realtime.js`
