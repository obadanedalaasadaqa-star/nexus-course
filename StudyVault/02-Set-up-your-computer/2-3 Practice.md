---
module: set-up-your-computer
keywords: practice, chapter-2
---

# Git, and keeping secrets: practice

#practice #module-set-up-your-computer

## Related Concepts

- [[2-3 Git, and keeping secrets]]

## Question 1 [recall]

> A teammate committed a real password and deleted it in the next commit. Is it safe now?

> [!answer]- View answer
> **No, it is still in the history, so the password must be replaced** Git keeps every old version. Treat that password as known to everyone.

## Question 2 [recall]

> Why do we commit .env.example?

> [!answer]- View answer
> **It shows which settings are needed, without values** A new teammate copies it to .env and fills in the values.

## Question 3 [recall]

> Where does the online server get its secrets?

> [!answer]- View answer
> **From the settings of the hosting service** We type them into the host’s settings page, so they never pass through the code.

## Question 4 [analysis]

> What does the startup check look for?

> [!answer]- View answer
> It looks at the secret that signs our logins. Online it must exist and have at least 32 characters. Otherwise the server stops with an error. Proof: `backend/src/lib/startupChecks.js`

## Question 5 [analysis]

> How does a new teammate know which settings to fill in?

> [!answer]- View answer
> We keep a file called .env.example with the names and short explanations, but without real values. Proof: `backend/.env.example`

## Question 6 [analysis]

> Why is node_modules not in your repository?

> [!answer]- View answer
> It is large and it can always be downloaded again with npm install, because package.json and package-lock.json say exactly which versions we use. Proof: `backend/package-lock.json`
