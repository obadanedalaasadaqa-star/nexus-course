---
module: the-backend
keywords: practice, chapter-4
---

# Never trust what comes in: practice

#practice #module-the-backend

## Related Concepts

- [[4-3 Never trust what comes in]]

## Question 1 [recall]

> The app already checks the form. Why does the server check again?

> [!answer]- View answer
> **Anyone can send a request without the app** The server is the only place that every request must pass.

## Question 2 [recall]

> Which message is best?

> [!answer]- View answer
> **Pick a category.** It tells the user what to do next.

## Question 3 [recall]

> The database is down. What does the user see?

> [!answer]- View answer
> **A short, general message** The details go to our log. They could help an attacker.

## Question 4 [analysis]

> Why do you check in the app and on the server?

> [!answer]- View answer
> In the app, it helps the user at once, without the internet. On the server, it is for safety, because a request can be sent without our app. Proof: `backend/src/lib/ownReceipt.js`

## Question 5 [analysis]

> What happens with broken JSON?

> [!answer]- View answer
> Express cannot read it, so our error handler answers 400 with “Invalid JSON body.” It is the sender’s mistake, so it is not a 500. Proof: `backend/src/app.js`

## Question 6 [analysis]

> Do Arabic users see English errors?

> [!answer]- View answer
> No. The server has an Arabic text for the errors that the app shows, and it uses the language of the user. Proof: `backend/src/lib/i18n/errorsAr.js`
