---
module: accounts-and-security
keywords: practice, chapter-5
---

# Passwords we cannot read: practice

#practice #module-accounts-and-security

## Related Concepts

- [[5-1 Passwords we cannot read]]

## Question 1 [recall]

> What do we save when you register?

> [!answer]- View answer
> **A bcrypt hash of it** A hash cannot be turned back into the password.

## Question 2 [recall]

> Why is bcrypt slow on purpose?

> [!answer]- View answer
> **To make guessing millions of passwords take very long** You try once. A thief must try millions of times.

## Question 3 [recall]

> Why do we compare with a fake hash when the email does not exist?

> [!answer]- View answer
> **So the answer takes about the same time, and the login page does not tell who has an account** A quick answer would tell an attacker: this email is not registered.

## Question 4 [analysis]

> What is a salt?

> [!answer]- View answer
> Random text that bcrypt mixes with each password. Because of it, two people with the same password have different hashes, and ready-made lists of hashes are useless. Proof: `backend/src/routes/auth.js`

## Question 5 [analysis]

> What happens when I forget my password?

> [!answer]- View answer
> We cannot tell you the old one. We send a 6-digit code to your email, and with it you choose a new password. That also signs out your other devices. Proof: `backend/src/lib/passwordReset.js`

## Question 6 [analysis]

> What are the rules for a password?

> [!answer]- View answer
> At least 8 characters, with a capital letter, a small letter, a number and a special character. The app and the server both check them. Proof: `backend/src/lib/password.js`
