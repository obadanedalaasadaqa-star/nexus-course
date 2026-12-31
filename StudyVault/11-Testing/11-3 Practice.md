---
module: testing
keywords: practice, chapter-11
---

# Testing the app, and a real bug: practice

#practice #module-testing

## Related Concepts

- [[11-3 Testing the app, and a real bug]]

## Question 1 [recall]

> Why did our till tests not find the white page?

> [!answer]- View answer
> **They check the rules, but never open the screen** A test sees only what you ask it.

## Question 2 [recall]

> What does a widget test need?

> [!answer]- View answer
> **Neither: it builds the screen in memory** That is why it is so fast.

## Question 3 [recall]

> What is a good answer to “do you have bugs?”

> [!answer]- View answer
> **We found and fixed some. Here is one, and what we learned** Honest and concrete wins.

## Question 4 [analysis]

> Did you add a screen test for the till after that?

> [!answer]- View answer
> Not yet, and we say it openly. The till has tests for its rules, and we check the screen in the browser. A test that opens the page would be a good next step. Proof: `backend/pos/tests/bill.test.mjs`

## Question 5 [analysis]

> Do you test the Arabic version?

> [!answer]- View answer
> Yes. There are tests that open the screens in Arabic, and one that finds texts that nobody translated. Proof: `flutter_app/test/arabic_screens_test.dart`

## Question 6 [analysis]

> What happens when a test is red?

> [!answer]- View answer
> We do not merge the change. We fix the code, or, if the rule itself has changed, we change the test and explain why. Proof: `flutter_app/test/trends_test.dart`
