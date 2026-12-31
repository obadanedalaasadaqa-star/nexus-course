---
module: architecture
keywords: practice, chapter-3
---

# The parts, and who talks to whom: practice

#practice #module-architecture

## Related Concepts

- [[3-1 The parts, and who talks to whom]]

## Question 1 [recall]

> What does the dashed arrow from the server to the app mean?

> [!answer]- View answer
> **The server sends something without being asked** That is the live receipt, sent over Socket.IO.

## Question 2 [recall]

> Why do two routes share receiptInsert.js?

> [!answer]- View answer
> **So the rule for receipts and points exists once** If the rule were written twice, one copy could change and the other not.

## Question 3 [recall]

> Where would you add a new group of addresses?

> [!answer]- View answer
> **A new file in routes, connected in app.js** One file for each group, and one app.use line to connect it.

## Question 4 [analysis]

> Why did you not build microservices?

> [!answer]- View answer
> We are a small team with one product. One server is easier to test, deploy and understand. The code is still split into clear files, so a part could be moved out later. Proof: `backend/src/app.js`

## Question 5 [analysis]

> Where is the rule for points written?

> [!answer]- View answer
> In one file, receiptInsert.js. Our till and other shops’ tills both use it, so the points are always counted the same way. Proof: `backend/src/lib/receiptInsert.js`

## Question 6 [analysis]

> What does a route do, and what does lib do?

> [!answer]- View answer
> A route checks who is asking and what they sent, then answers. The shared work, such as SQL and email, is in lib, where other routes can use it too. Proof: `backend/src/routes/budgets.js`
