---
module: accounts-and-security
keywords: practice, chapter-5
---

# Staying signed in: practice

#practice #module-accounts-and-security

## Related Concepts

- [[5-2 Staying signed in]]

## Question 1 [recall]

> What is inside our session token?

> [!answer]- View answer
> **The user id and a version number** Anyone who has the token can read it, so nothing private is inside.

## Question 2 [recall]

> You lose your phone. How do you sign it out?

> [!answer]- View answer
> **“Sign out everywhere” changes your version, and old tokens stop working** The old token still says the old version.

## Question 3 [recall]

> Somebody changes the user id in the token. What happens?

> [!answer]- View answer
> **The signature is wrong and the server answers 401** They do not have the secret, so they cannot sign it again.

## Question 4 [analysis]

> A JWT needs no database. Why do you still look in the database?

> [!answer]- View answer
> Without it, we could not end a session before the seven days are over. One quick read for each request gives us “sign out everywhere”. Proof: `backend/src/lib/session.js`

## Question 5 [analysis]

> Where does the phone keep the token?

> [!answer]- View answer
> In the secure storage of the system, which is the Keychain on an iPhone. With Face ID on, it is read only after your face matches. Proof: `flutter_app/lib/core/secure_store.dart`

## Question 6 [analysis]

> What if the database is down during the check?

> [!answer]- View answer
> Then we answer 503 and not 401. The app signs out on 401, and a short problem on our side should not sign out everybody. Proof: `backend/src/middleware/auth.js`
