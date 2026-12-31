---
module: ai-that-does-not-guess
keywords: practice, chapter-9
---

# Tools: let it ask us: practice

#practice #module-ai-that-does-not-guess

## Related Concepts

- [[9-2 Tools let it ask us]]

## Question 1 [recall]

> What is a tool?

> [!answer]- View answer
> **A function of ours that the AI may ask for** The AI asks, but our server runs it.

## Question 2 [recall]

> Where does the user ID come from when a tool runs?

> [!answer]- View answer
> **Our session** So the AI can never open the data of someone else.

## Question 3 [recall]

> Why is there a limit of six calls?

> [!answer]- View answer
> **So a question cannot run and cost money forever** Every loop needs an end, above all when it costs money.

## Question 4 [analysis]

> Can someone trick the AI to show data of another user?

> [!answer]- View answer
> No, because the AI never chooses the user. The user ID comes from the session on our server, so every query is limited to that user. Proof: `backend/src/lib/aiTools.js`

## Question 5 [analysis]

> What is prompt injection?

> [!answer]- View answer
> A text that tries to give orders to the AI, for example inside a store name. We tell the model that tool results are only data. And because our tools can only read the data of this user, the possible damage is small. Proof: `backend/src/lib/aiChat.js`

## Question 6 [analysis]

> Does the AI write SQL?

> [!answer]- View answer
> No. It only picks a tool and fills in dates or names. The SQL is written by us. Proof: `backend/src/lib/spendingQueries.js`
