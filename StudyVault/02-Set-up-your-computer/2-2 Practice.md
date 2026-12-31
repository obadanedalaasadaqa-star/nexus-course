---
module: set-up-your-computer
keywords: practice, chapter-2
---

# Your first server: practice

#practice #module-set-up-your-computer

## Related Concepts

- [[2-2 Your first server]]

## Question 1 [recall]

> What is req in a route?

> [!answer]- View answer
> **The request that came in** req is what came in; res is what goes out.

## Question 2 [recall]

> Why do app.js and server.js stay apart?

> [!answer]- View answer
> **Tests can use the app without opening the port** Tests import app.js. Only server.js starts the real server.

## Question 3 [recall]

> The terminal says the port is already in use. What happened?

> [!answer]- View answer
> **Another program, maybe your old server, is using that door** Only one program can use a port at a time. Stop the old one with Ctrl + C.

## Question 4 [analysis]

> Why did you choose Express?

> [!answer]- View answer
> It is small and well known, and it lets us split the routes into files. We only add the parts we need. Proof: `backend/src/app.js`

## Question 5 [analysis]

> What is /api/health for?

> [!answer]- View answer
> It answers quickly when the server is alive. A monitoring service calls it, and that also keeps our free server awake. Proof: `backend/src/app.js`

## Question 6 [analysis]

> How does the server know its port online?

> [!answer]- View answer
> The hosting service puts the port in an environment variable, and index.js reads it from process.env.PORT. Proof: `backend/src/index.js`
