---
module: meet-nexus
keywords: practice, chapter-1
---

# A tour of the repository: practice

#practice #module-meet-nexus

## Related Concepts

- [[1-4 A tour of the repository]]

## Question 1 [recall]

> Where is the code of the shop till?

> [!answer]- View answer
> **backend/pos** The POS web app lives inside the backend folder.

## Question 2 [recall]

> How do you get the env file?

> [!answer]- View answer
> **From Obada, in private** It holds secrets. The repository is public, so it can never be there.

## Question 3 [recall]

> Why does /api/user/loyalty come before /api/user in app.js?

> [!answer]- View answer
> **Express checks from top to bottom** The more exact path must get its chance first.

## Question 4 [analysis]

> Why is everything in one repository?

> [!answer]- View answer
> One change often touches the app, the backend and the POS. In one repository we can keep them together in the same history. Proof: `README.md`

## Question 5 [analysis]

> Where are your tests?

> [!answer]- View answer
> Backend tests are in backend/tests, till tests are in backend/pos/tests, and app tests are in flutter_app/test. Proof: `backend/package.json`

## Question 6 [analysis]

> Your repository is public. Where are the secrets?

> [!answer]- View answer
> In a local env file that Git ignores. The repository only has an example file with the names, not the values. Proof: `backend/.env.example`
