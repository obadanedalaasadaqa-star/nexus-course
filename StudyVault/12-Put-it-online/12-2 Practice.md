---
module: put-it-online
keywords: practice, chapter-12
---

# From your laptop to the world: practice

#practice #module-put-it-online

## Related Concepts

- [[12-2 From your laptop to the world]]

## Question 1 [recall]

> What starts a new deploy of Nexus?

> [!answer]- View answer
> **A push to the main branch** Render watches main on GitHub.

## Question 2 [recall]

> The new version does not start. What do users see?

> [!answer]- View answer
> **The old version, which keeps running** The old one is replaced only when the new one is healthy.

## Question 3 [recall]

> Where is DATABASE_URL for the online server?

> [!answer]- View answer
> **In the settings on Render** Secrets live outside of the code.

## Question 4 [analysis]

> What does it cost?

> [!answer]- View answer
> For the project we use free plans. For many real shops we would need a paid server and a paid database, mainly for more power and for backups. Proof: `README.md`

## Question 5 [analysis]

> What if Render is down?

> [!answer]- View answer
> Then nobody can sell with our till or load new data. The app still shows the last saved receipts. For a real product we would run the server in more than one place. Proof: `flutter_app/test/offline_test.dart`

## Question 6 [analysis]

> Why two companies, and not one?

> [!answer]- View answer
> Each is good and free for its part. And because we use normal PostgreSQL and normal Node.js, we can move either of them. Proof: `backend/src/lib/prisma.js`
