---
module: ai-that-does-not-guess
keywords: practice, chapter-9
---

# Who does the maths?: practice

#practice #module-ai-that-does-not-guess

## Related Concepts

- [[9-1 Who does the maths]]

## Question 1 [recall]

> Who adds up your spending in Nexus?

> [!answer]- View answer
> **The database** The AI only writes the words around the numbers.

## Question 2 [recall]

> Why can we not simply trust a number from an AI?

> [!answer]- View answer
> **It can invent a number and sound sure** It is made to write good sentences, not to look things up.

## Question 3 [recall]

> What happens in Nexus when the AI does not answer?

> [!answer]- View answer
> **Only the AI text is missing, the rest works** Nothing important depends on it.

## Question 4 [analysis]

> Did you train the model yourselves?

> [!answer]- View answer
> No. We use a ready model through an API. Our work is around it: the tools, the checks, the limits and the privacy. Proof: `backend/src/lib/ai.js`

## Question 5 [analysis]

> Where is the API key?

> [!answer]- View answer
> Only in the settings of the server. The app never sees it, because everything inside an app can be read by others. Proof: `backend/src/lib/ai.js`

## Question 6 [analysis]

> Do your tests call the real AI?

> [!answer]- View answer
> No. They use a fake AI. So they are free, fast and always the same. Proof: `backend/tests/fakeAi.js`
