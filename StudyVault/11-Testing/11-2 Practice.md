---
module: testing
keywords: practice, chapter-11
---

# Testing a server with fakes: practice

#practice #module-testing

## Related Concepts

- [[11-2 Testing a server with fakes]]

## Question 1 [recall]

> Why is the mailer fake in tests?

> [!answer]- View answer
> **So no real email is sent, and the test can read the code** And the tests also run without internet.

## Question 2 [recall]

> Why is the database real in our tests?

> [!answer]- View answer
> **Many rules live in the database, such as UNIQUE** A fake would accept a second bill with the same ID.

## Question 3 [recall]

> Which database do the tests use?

> [!answer]- View answer
> **A separate one, only for tests** Tests create and delete a lot. Never do that with live data.

## Question 4 [analysis]

> Then how do you know that the real email works?

> [!answer]- View answer
> We tried it by hand with real accounts. Automatic tests check our side: the right code, to the right person, at the right time. Proof: `backend/tests/mailerMock.js`

## Question 5 [analysis]

> What is the most important test for you?

> [!answer]- View answer
> The isolation test. It tries to open the data of another shop through every route, and nothing may be readable or changed. Proof: `backend/tests/pos-isolation.test.js`

## Question 6 [analysis]

> How long do the tests take?

> [!answer]- View answer
> A few minutes for the backend, because they use a local database. With a database far away it would take much longer. Proof: `backend/tests/globalSetup.js`
