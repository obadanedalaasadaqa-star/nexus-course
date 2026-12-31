---
module: the-till-nexus-pos-
keywords: practice, chapter-10
---

# A till in the browser: practice

#practice #module-the-till-nexus-pos-

## Related Concepts

- [[10-1 A till in the browser]]

## Question 1 [recall]

> Why does the till run in the browser?

> [!answer]- View answer
> **The shop does not install anything, and always has the newest version** Open a page, sign in, sell.

## Question 2 [recall]

> What does the till show about a customer?

> [!answer]- View answer
> **First name and points** Only what the cashier needs.

## Question 3 [recall]

> In React, how do you change the screen?

> [!answer]- View answer
> **You change the state, and React draws again** It is the same idea as setState in Flutter.

## Question 4 [analysis]

> Does the till work without internet?

> [!answer]- View answer
> No, a sale needs the internet, because the server checks the price and saves the bill. The till shows a clear message when it is offline. An offline mode would be a good next step. Proof: `backend/pos/src/i18n/en.js`

## Question 5 [analysis]

> Why React here and Flutter for the app?

> [!answer]- View answer
> Each one is strong in its place. The till is a web page for a computer with a scanner. The app is for a phone in your pocket. Both talk to the same backend. Proof: `backend/pos/package.json`

## Question 6 [analysis]

> Is the owner check only in the screen?

> [!answer]- View answer
> No. The server checks the role on every request. If somebody sends the request by hand as a cashier, it is refused. Proof: `backend/src/routes/posBills.js`
