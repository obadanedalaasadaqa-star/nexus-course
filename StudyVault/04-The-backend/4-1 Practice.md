---
module: the-backend
keywords: practice, chapter-4
---

# Routes: how the server answers: practice

#practice #module-the-backend

## Related Concepts

- [[4-1 Routes how the server answers]]

## Question 1 [recall]

> What does POST usually mean?

> [!answer]- View answer
> **Here is something new** For example, the till uses POST to send a new bill.

## Question 2 [recall]

> The server answers 400. Who has to fix something?

> [!answer]- View answer
> **The sender** Numbers that start with 4 mean that the request was wrong.

## Question 3 [recall]

> Why does /me use req.userId and not an id from the address?

> [!answer]- View answer
> **So a user can only load their own profile** The id comes from the checked token. Nobody can type another person’s id.

## Question 4 [analysis]

> What is REST?

> [!answer]- View answer
> It is a simple style for web services. Each address is a thing, such as receipts, and the verb says what to do with it: GET, POST, PATCH or DELETE. Proof: `backend/src/app.js`

## Question 5 [analysis]

> Why did you choose Express?

> [!answer]- View answer
> It is small and well known, and it lets us use one language, JavaScript, for the server and the till. Proof: `backend/package.json`

## Question 6 [analysis]

> What do async and await do?

> [!answer]- View answer
> The database needs time. With await, this request waits for its answer, and the server can work on other requests in the meantime. Proof: `backend/src/routes/user.js`
