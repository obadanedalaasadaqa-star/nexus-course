---
module: set-up-your-computer
keywords: practice, chapter-2
---

# Your tools and the terminal: practice

#practice #module-set-up-your-computer

## Related Concepts

- [[2-1 Your tools and the terminal]]

## Question 1 [recall]

> What does Node.js do for Nexus?

> [!answer]- View answer
> **It runs our JavaScript server** The backend is a JavaScript program, and Node runs it.

## Question 2 [recall]

> You type npm install in the wrong folder. What is the first thing to check?

> [!answer]- View answer
> **Which folder you are in** The terminal always works in one folder. Type pwd to see which.

## Question 3 [recall]

> Where does npm put the libraries it downloads?

> [!answer]- View answer
> **node_modules** package.json only lists them. The code itself goes into node_modules.

## Question 4 [analysis]

> Which version of Node does the project need?

> [!answer]- View answer
> Node 22 or newer, but below 25. We wrote it under “engines” in package.json, so everyone uses the same range. Proof: `backend/package.json`

## Question 5 [analysis]

> What is the difference between dev and start?

> [!answer]- View answer
> dev uses nodemon, which restarts the server each time we save a file. start runs it once, and that is what the online server does. Proof: `backend/package.json`

## Question 6 [analysis]

> Why did you choose Node?

> [!answer]- View answer
> The backend mostly waits for the database and other services, and Node handles many waiting requests well. The till is JavaScript too, so both parts share one language. Proof: `backend/src/index.js`
